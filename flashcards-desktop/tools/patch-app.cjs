const fs = require("fs");
const path = require("path");
const file = path.join(process.argv[2], "dist", "app.js");
let src = fs.readFileSync(file, "utf8");
const before = src;

function replaceOnce(find, repl, label) {
  if (!src.includes(find)) throw new Error("missing: " + label);
  src = src.replace(find, repl);
}

// 1. Storage facade
src = src.split("localStorage.").join("Store.");

// 2. Vendor URLs
src = src.replace("const FFLATE_URL = 'https://cdn.jsdelivr.net/npm/fflate@0.8.3/umd/index.js';", "const FFLATE_URL = 'vendor/fflate.umd.js';");
src = src.replace("const JSPDF_URL = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js';", "const JSPDF_URL = 'vendor/jspdf.umd.min.js';");
src = src.replace("const QRCODE_URL = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';", "const QRCODE_URL = 'vendor/qrcode.js';");

// 3. Pristine capture -> lazy portable template
replaceOnce("        const PRISTINE_HTML = '<!DOCTYPE html>\\n' + document.documentElement.outerHTML;", "        let portableTemplatePromise = null;", "pristine");

// 4. Async storage boot
replaceOnce(`        bootstrapLibrary();
        document.title = baseName(currentFileName);
        initSyncScrollPreference();`, `        Store.onStatus((kind, detail) => {
            if (kind === 'error') setAutoSaveStatus('Storage error');
            else if (kind === 'exported') showAppStatus('Saved to ' + detail);
        });
        const storeReady = Store.init().then(() => {
            bootstrapLibrary();
            document.title = baseName(currentFileName);
            initSyncScrollPreference();
        });`, "bootstrap");

// 5. Wait for storage before the first render
replaceOnce(`        window.addEventListener('load', async () => {
            setSourceVisible(sourceVisible, false);`, `        window.addEventListener('load', async () => {
            await storeReady;
            setSourceVisible(sourceVisible, false);`, "load");

// 6. Native title
replaceOnce(`            document.title = baseName(next);
            if (options.persist !== false) {`, `            document.title = baseName(next);
            if (window.__TAURI__ && window.__TAURI__.core) {
                window.__TAURI__.core.invoke('set_title', { title: baseName(next) }).catch(() => {});
            }
            if (options.persist !== false) {`, "title");

// 7. Saving through Rust
replaceOnce(`        function downloadFile(filename, content, mime) {
            const blob = new Blob([content], { type: mime });
            downloadBlob(blob, filename);
        }

        function downloadBlob(blob, filename) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }`, `        async function downloadFile(filename, content, mime) {
            return downloadBlob(new Blob([content], { type: mime }), filename);
        }

        async function downloadBlob(blob, filename) {
            try {
                const saved = await Store.saveFile(filename, blob);
                if (saved) showAppStatus('Saved to ' + saved);
                return saved;
            } catch (err) {
                console.error('Save failed:', err);
                showAppStatus('Save failed: ' + (err && err.message ? err.message : err));
                return null;
            }
        }`, "download");

// 8. Portable standalone builder from split assets
replaceOnce(`        function buildBakedHtml(payload) {
            let html = PRISTINE_HTML;`, `        async function readAppAsset(path) {
            if (typeof window.__flashcardsReadAsset === 'function') {
                return window.__flashcardsReadAsset(path);
            }
            const response = await fetch(path);
            if (!response.ok) throw new Error('Could not read ' + path + ' (' + response.status + ')');
            return response.text();
        }

        function loadPortableTemplate() {
            if (!portableTemplatePromise) {
                portableTemplatePromise = (async () => {
                    const [index, css, store, app] = await Promise.all([
                        readAppAsset('index.html'),
                        readAppAsset('styles.css'),
                        readAppAsset('store.js'),
                        readAppAsset('app.js')
                    ]);
                    let template = index.replace('<link rel="stylesheet" href="styles.css">', '<style>\\n' + css + '\\n</style>');
                    template = template.replace('<script src="store.js"></script>', '<script>\\n' + store + '\\n</script>');
                    template = template.replace('<script src="app.js"></script>', '<script>\\n' + app + '\\n</script>');
                    const cdn = {
                        'vendor/tex-svg.js': 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js',
                        'vendor/marked.min.js': 'https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js',
                        'vendor/purify.min.js': 'https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js',
                        'vendor/fflate.umd.js': 'https://cdn.jsdelivr.net/npm/fflate@0.8.3/umd/index.js',
                        'vendor/jspdf.umd.min.js': 'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js',
                        'vendor/qrcode.js': 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'
                    };
                    Object.keys(cdn).forEach(local => {
                        template = template.split(local).join(cdn[local]);
                    });
                    return template;
                })();
            }
            return portableTemplatePromise;
        }

        async function buildBakedHtml(payload) {
            let html = await loadPortableTemplate();`, "portable");

replaceOnce(`            const name = baseName(currentFileName) + ' library.html';
            const html = buildBakedHtml(payload);`, `            const name = baseName(currentFileName) + ' library.html';
            const html = await buildBakedHtml(payload);`, "portable-await");

// 9. Desktop menu / close handling
src += `

        // --- 12. Desktop shell integration ---
        if (window.__TAURI__ && window.__TAURI__.event && window.__TAURI__.core) {
            const listen = window.__TAURI__.event.listen;
            const invoke = window.__TAURI__.core.invoke;

            listen('menu', event => {
                const action = event.payload;
                try {
                    if (action === 'new-session') openSessionMenu();
                    else if (action === 'import') docFileInput.click();
                    else if (action === 'export-md') document.getElementById('btn-export').click();
                    else if (action === 'export-zip') document.getElementById('btn-export-session').click();
                    else if (action === 'export-pdf') exportPdfDocument();
                    else if (action === 'export-qr') openActiveSessionQr();
                    else if (action === 'portable-copy') btnSaveHtml.click();
                    else if (action === 'toggle-source') setSourceVisible(!sourceVisible, true);
                    else if (action === 'toggle-contents') { if (tocHeadings.length) applyTocVisibility(!tocVisible, true); }
                    else if (action === 'open-data') invoke('open_data_folder');
                    else if (action === 'print') window.print();
                    else if (action === 'flush') Store.flush();
                } catch (err) {
                    console.error('Menu action failed:', action, err);
                }
            });

            try {
                const currentWindow = window.__TAURI__.window.getCurrentWindow();
                let allowClose = false;
                currentWindow.onCloseRequested(async event => {
                    if (allowClose) return;
                    event.preventDefault();
                    try {
                        await Promise.race([
                            Store.flush(),
                            new Promise(resolve => setTimeout(resolve, 1500))
                        ]);
                    } catch (err) {
                        console.warn('Flush before close failed:', err);
                    }
                    allowClose = true;
                    try {
                        await currentWindow.close();
                    } catch (err) {
                        try { await currentWindow.destroy(); } catch (inner) {
                            console.warn('Close failed:', inner);
                        }
                    }
                });
            } catch (err) {
                console.warn('Close handler unavailable:', err);
            }
        }
`;

fs.writeFileSync(file, src);
console.log(JSON.stringify({ before: before.length, after: src.length }));