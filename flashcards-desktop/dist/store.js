/*
 * Storage bridge.
 *
 * Inside Tauri all flashcards-mathjax.* keys live in one JSON file managed by
 * the Rust backend. Inside the Android shell the same map is managed by
 * EntriesStore.kt. In a plain browser (the portable single-file export, or the
 * headless test harness) the same API falls back to localStorage.
 */
(function () {
    const tauri = window.__TAURI__;
    const invoke = tauri && tauri.core && typeof tauri.core.invoke === "function"
        ? tauri.core.invoke
        : null;
    const android = window.FlashcardsAndroid;
    const androidMode = !invoke && !!(android &&
        typeof android.loadEntries === "function" &&
        typeof android.saveEntries === "function");
    const localMode = !invoke && !androidMode;

    const memory = new Map();
    let dirty = false;
    let saveTimer = null;
    let writing = Promise.resolve();
    let statusHandler = null;

    function status(kind, detail) {
        if (statusHandler) {
            try { statusHandler(kind, detail); } catch (err) { /* ignore */ }
        }
    }

    function persist() {
        if (localMode) return Promise.resolve();
        writing = writing.then(async () => {
            if (!dirty) return;
            dirty = false;
            const entries = {};
            memory.forEach((value, key) => { entries[key] = value; });
            try {
                if (androidMode) {
                    if (!android.saveEntries(JSON.stringify(entries))) {
                        throw new Error("native storage write failed");
                    }
                } else {
                    await invoke("save_entries", { entries });
                }
                status("saved");
            } catch (err) {
                dirty = true;
                status("error", String(err));
            }
        }).catch(() => {});
        return writing;
    }

    function schedule() {
        dirty = true;
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            saveTimer = null;
            persist();
        }, 250);
    }

    function mimeFor(name, fallback) {
        const ext = String(name || "").toLowerCase().split(".").pop();
        const types = {
            md: "text/markdown",
            markdown: "text/markdown",
            txt: "text/plain",
            text: "text/plain",
            zip: "application/zip",
            json: "application/json",
            html: "text/html",
            htm: "text/html",
            pdf: "application/pdf"
        };
        return types[ext] || fallback || "application/octet-stream";
    }

    async function blobToBase64(blob) {
        const buffer = new Uint8Array(await blob.arrayBuffer());
        let binary = "";
        const chunk = 0x8000;
        for (let i = 0; i < buffer.length; i += chunk) {
            binary += String.fromCharCode.apply(null, buffer.subarray(i, i + chunk));
        }
        return btoa(binary);
    }

    const androidSaves = new Map();
    let androidSaveSeq = 0;

    // Called by MainActivity after the system document picker finishes.
    window.__flashcardsAndroidSaveResult = function (id, ok, path, cancelled) {
        const key = String(id);
        const pending = androidSaves.get(key);
        if (!pending) return;
        androidSaves.delete(key);
        clearTimeout(pending.timer);
        if (ok) pending.resolve(path || "selected location");
        else if (cancelled) pending.resolve(null);
        else pending.reject(new Error(path || "Save failed"));
    };

    const Store = {
        localMode,

        async init() {
            if (localMode) {
                try {
                    for (let i = 0; i < window.localStorage.length; i++) {
                        const key = window.localStorage.key(i);
                        if (key && key.indexOf("flashcards-mathjax.") === 0) {
                            memory.set(key, window.localStorage.getItem(key));
                        }
                    }
                } catch (err) {
                    status("error", String(err));
                }
                return;
            }
            if (androidMode) {
                try {
                    const raw = android.loadEntries();
                    const entries = raw ? JSON.parse(raw) : {};
                    Object.keys(entries || {}).forEach(key => memory.set(key, entries[key]));
                    status("loaded");
                } catch (err) {
                    status("error", String(err));
                }
                return;
            }
            try {
                const entries = await invoke("load_entries");
                Object.keys(entries || {}).forEach(key => memory.set(key, entries[key]));
                status("loaded");
            } catch (err) {
                status("error", String(err));
            }
        },

        get length() { return memory.size; },

        key(index) {
            const keys = Array.from(memory.keys());
            return index >= 0 && index < keys.length ? keys[index] : null;
        },

        getItem(key) {
            const name = String(key);
            return memory.has(name) ? memory.get(name) : null;
        },

        setItem(key, value) {
            const name = String(key);
            memory.set(name, String(value));
            if (localMode) {
                try { window.localStorage.setItem(name, String(value)); } catch (err) { status("error", String(err)); }
                return;
            }
            schedule();
        },

        removeItem(key) {
            const name = String(key);
            memory.delete(name);
            if (localMode) {
                try { window.localStorage.removeItem(name); } catch (err) { status("error", String(err)); }
                return;
            }
            schedule();
        },

        async flush() {
            if (saveTimer) {
                clearTimeout(saveTimer);
                saveTimer = null;
            }
            await persist();
        },

        onStatus(handler) { statusHandler = handler; },

        async saveFile(suggested, blob) {
            const mime = mimeFor(suggested, blob && blob.type ? String(blob.type).split(";")[0] : "");
            if (androidMode && typeof android.saveFile === "function") {
                const data = await blobToBase64(blob);
                return new Promise((resolve, reject) => {
                    const id = String(++androidSaveSeq);
                    const timer = setTimeout(() => {
                        androidSaves.delete(id);
                        reject(new Error("Timed out waiting for the save dialog"));
                    }, 5 * 60 * 1000);
                    androidSaves.set(id, { resolve, reject, timer });
                    try {
                        android.saveFile(id, suggested, mime, data);
                    } catch (err) {
                        clearTimeout(timer);
                        androidSaves.delete(id);
                        reject(err);
                    }
                });
            }
            if (!localMode) {
                const base64 = await blobToBase64(blob);
                const savedPath = await invoke("save_binary", { suggested, data: base64 });
                if (savedPath) status("exported", savedPath);
                return savedPath || null;
            }
            // Browser fallback: normal download.
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = suggested;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            return suggested;
        }
    };

    window.Store = Store;
})();
