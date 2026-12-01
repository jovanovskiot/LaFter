const input = document.getElementById('source-input');
        const output = document.getElementById('output-pane');
        const preview = document.getElementById('preview');
        const selectionBox = document.getElementById('selection-box');
        const fileNameLabel = document.getElementById('file-name');
        const autosaveStatus = document.getElementById('autosave-status');
        const appStatus = document.getElementById('app-status');
        const renderStatus = document.getElementById('render-status');
        const docFileInput = document.getElementById('doc-file-input');
        const tocPane = document.getElementById('toc-pane');
        const tocNav = document.getElementById('toc');
        const btnToc = document.getElementById('btn-toc');
        const inputPane = document.getElementById('input-pane');
        const sourceTocPane = document.getElementById('source-toc-pane');
        const sourceTocNav = document.getElementById('source-toc');
        const btnSourceToc = document.getElementById('btn-source-toc');
        const btnToggleSource = document.getElementById('btn-toggle-source');
        const sourceMirror = document.getElementById('source-mirror');
        const btnSaveHtml = document.getElementById('btn-save-html');
        const btnExportPdf = document.getElementById('btn-export-pdf');
        const btnPrint = document.getElementById('btn-print');
        const chkSyncScroll = document.getElementById('chk-sync-scroll');
        const sourceFindMenu = document.getElementById('source-find-menu');
        const sourceFindLine = document.getElementById('source-find-line');
        const sessionDialog = document.getElementById('session-dialog');
        const sessionList = document.getElementById('session-list');
        const sessionSearch = document.getElementById('session-search');
        const sessionSort = document.getElementById('session-sort');
        const sessionEmpty = document.getElementById('session-empty');
        const sessionStorageLabel = document.getElementById('session-storage');

        const LIBRARY_KEY = 'flashcards-mathjax.library.v1';
        const DOC_KEY_PREFIX = 'flashcards-mathjax.doc.v1.';
        const LEGACY_AUTOSAVE_KEY = 'flashcards-mathjax.autosave.v1';
        const TOC_PREF_KEY = 'flashcards-mathjax.toc.v1';
        const SOURCE_TOC_PREF_KEY = 'flashcards-mathjax.source-toc.v1';
        const SOURCE_VISIBLE_KEY = 'flashcards-mathjax.source-visible.v1';
        const SYNC_SCROLL_KEY = 'flashcards-mathjax.sync-scroll.v1';
        const TOC_SELECTOR = 'h1,h2,h3,h4';
        const FFLATE_URL = 'vendor/fflate.umd.js';
        const JSPDF_URL = 'vendor/jspdf.umd.min.js';
        const QRCODE_URL = 'vendor/qrcode.js';
        const QR_CHUNK_CHARS = 300;
        const QR_MAX_FRAMES = 200;
        const SOUND_SAMPLE_RATE = 48000;
        const SOUND_SYMBOL_SAMPLES = 120;
        const SOUND_MAX_BYTES = 4096;
        const SOUND_SYNC = 0xABC;
        const SOUND_PREAMBLE = [3, 6, 1, 4, 7, 2, 5, 0, 4, 1, 6, 3, 0, 7, 2, 5, 1, 4, 7, 2, 5, 0, 3, 6];
        const SOUND_BANDS = {
            ultrasonic: {
                label: 'Near-ultrasonic (16.8–19.6 kHz)',
                tones: [16800, 17200, 17600, 18000, 18400, 18800, 19200, 19600]
            },
            audible: {
                label: 'Audible fallback (1.6–4.4 kHz)',
                tones: [1600, 2000, 2400, 2800, 3200, 3600, 4000, 4400]
            }
        };
        const BAKED_SESSION_ID = 'flashcards-baked-session';
        const LIBRARY_VERSION = 2;
        const TUTORIAL_NAME = 'Markdown Tutorial';
        const TUTORIAL_FILE = 'Markdown Tutorial.md';
        const TUTORIAL_MARKDOWN = "# Markdown Tutorial\n\nMarkdown is a lightweight markup language for formatting plain text. It's used everywhere: GitHub, Reddit, Discord, note-taking apps, and documentation sites. The syntax is simple enough to learn in one sitting.\n\nIn this tutorial, code blocks show the **syntax**; text below each block explains what it produces.\n\n---\n\n## 1. Headings\n\nUse `#` symbols at the start of a line. One `#` is the largest heading, six is the smallest.\n\n```markdown\n# Heading 1\n## Heading 2\n### Heading 3\n#### Heading 4\n##### Heading 5\n###### Heading 6\n```\n\nAlways put a space after the `#` symbols.\n\n---\n\n## 2. Paragraphs and Line Breaks\n\nSeparate paragraphs with a **blank line** between them.\n\n```markdown\nThis is the first paragraph.\n\nThis is the second paragraph.\n```\n\nTo force a line break *within* a paragraph, end a line with **two spaces** or a backslash `\\`.\n\n---\n\n## 3. Emphasis\n\n```markdown\n*italic*  or  _italic_\n**bold**  or  __bold__\n***bold italic***  or  ___bold italic___\n~~strikethrough~~\n```\n\nDon't put spaces just inside the asterisks — `* not italic *` won't render.\n\n---\n\n## 4. Lists\n\n### Unordered lists\n\nUse `-`, `*`, or `+` at the start of a line.\n\n```markdown\n- Apples\n- Bananas\n- Cherries\n```\n\n### Ordered lists\n\nUse numbers followed by a period. The actual numbers don't matter — Markdown renumbers automatically.\n\n```markdown\n1. First step\n2. Second step\n3. Third step\n```\n\n### Nested lists\n\nIndent child items by **two or four spaces**.\n\n```markdown\n- Fruit\n  - Apples\n  - Bananas\n- Vegetables\n  - Carrots\n```\n\n---\n\n## 5. Links\n\n```markdown\n[Link text](https://example.com)\n[Link with title](https://example.com \"Hover text\")\n```\n\nYou can also use angle brackets for bare URLs: `<https://example.com>`.\n\n---\n\n## 6. Images\n\nSame as links, but with a leading `!`.\n\n```markdown\n![Alt text](https://example.com/image.png)\n![Alt text](image.png \"Optional title\")\n```\n\nThe alt text describes the image for screen readers and shows if the image fails to load.\n\n---\n\n## 7. Code\n\n### Inline code\n\nWrap in single backticks.\n\n```markdown\nUse `git status` to check your repository.\n```\n\n### Code blocks\n\nWrap in **triple backticks**. Add a language name for syntax highlighting.\n\n````markdown\n```python\ndef hello():\n    print(\"Hello, world!\")\n```\n````\n\n(To display triple backticks *inside* a code block, wrap it in four backticks, as shown above.)\n\n---\n\n## 8. Blockquotes\n\nStart a line with `>`.\n\n```markdown\n> This is a quote.\n> It can span multiple lines.\n>\n> And it can have paragraphs.\n```\n\nBlockquotes can contain other formatting, including lists and code.\n\n---\n\n## 9. Horizontal Rules\n\nThree or more `-`, `*`, or `_` on their own line create a divider.\n\n```markdown\n---\n```\n\nPut a blank line before the rule so it isn't mistaken for a heading (which uses `---` underneath).\n\n---\n\n## 10. Tables\n\nUse pipes `|` to separate columns, and a row of dashes to separate the header.\n\n```markdown\n| Name    | Role     | Score |\n|---------|----------|-------|\n| Alice   | Engineer | 95    |\n| Bob     | Designer | 88    |\n```\n\nColons control alignment: `:---` left, `:---:` center, `---:` right.\n\n```markdown\n| Left | Center | Right |\n|:-----|:------:|------:|\n| a    | b      | c     |\n```\n\n---\n\n## 11. Escaping Special Characters\n\nTo display a character that would otherwise be interpreted as formatting, put a backslash before it.\n\n```markdown\n\\*not italic\\*\n\\# not a heading\n```\n\n---\n\n## 12. Extras (Common Extensions)\n\nMany apps support these, though they aren't part of original Markdown:\n\n**Task lists**\n\n```markdown\n- [x] Write tutorial\n- [ ] Proofread it\n- [ ] Publish it\n```\n\n**Footnotes**\n\n```markdown\nHere's a claim.[^1]\n\n[^1]: And here's the source.\n```\n\n---\n\n## Quick Cheat Sheet\n\n| Element | Syntax |\n|---|---|\n| Heading | `# Title` |\n| Bold | `**text**` |\n| Italic | `*text*` |\n| Link | `[text](url)` |\n| Image | `![alt](url)` |\n| Inline code | `` `code` `` |\n| Code block | ` ```lang ... ``` ` |\n| Quote | `> text` |\n| List item | `- item` |\n| Ordered item | `1. item` |\n| Table | `\\| a \\| b \\|` |\n| Rule | `---` |\n\n---\n\n## Practice\n\nThe fastest way to learn is to open any Markdown editor (GitHub's comment box, Obsidian, VS Code preview, or an online editor like [dillinger.io](https://dillinger.io)) and type this:\n\n```markdown\n# My Notes\n\nA **quick** example with a [link](https://example.com).\n\n- One thing\n- Another thing\n\n> A quote worth remembering.\n\n| Item | Qty |\n|------|-----|\n| Pens | 3   |\n```\n\nThen preview it. Once you can write that from memory, you know enough Markdown for 95% of daily use.";

        // Snapshot the untouched app markup while the parser is still inside this
        // script: deferred CDN scripts have not run, so the preview, outlines and
        // textarea are still empty. "Save as .html" clones this snapshot.
        let portableTemplatePromise = null;

        let tokens = [];
        let lastClickedToken = null;
        let currentFileName = TUTORIAL_FILE;
        let renderTimer = null;
        let hiddenRanges = [];
        let tokenText = '';
        let previewDirty = false;
        let syncScroll = !!window.FlashcardsAndroid;
        let blockSourceMap = null;
        let sourceFindTarget = null;
        let syncSourceFrame = 0;
        chkSyncScroll.checked = syncScroll;
        let autosaveReady = false;
        let autosaveAvailable = true;
        let autoSaveTimer = null;
        let renderSeq = 0;
        let docRevision = 0;
        let renderQueue = Promise.resolve();
        let tocHeadings = [];
        let tocLinks = [];
        let tocVisible = (() => {
            try {
                const saved = Store.getItem(TOC_PREF_KEY);
                if (saved === 'open' || saved === 'closed') return saved === 'open';
            } catch (err) {
                // localStorage unavailable; fall back to viewport width.
            }
            return window.innerWidth >= 1200;
        })();
        let tocPreferredOpen = tocVisible;
        let sourceTocHeadings = [];
        let sourceTocLinks = [];
        let sourceTocVisible = readStoredFlag(SOURCE_TOC_PREF_KEY, window.innerWidth >= 1000);
        let sourceVisible = readStoredFlag(SOURCE_VISIBLE_KEY, true);
        let lastFileName = currentFileName;
        let libraryId = null;
        let library = null;
        let activeSessionId = null;
        let menuQuery = '';
        let menuSort = 'recent';
        let switchingSession = false;
        let pdfExporting = false;
        let mathJaxUnavailable = false;
        const scriptPromises = new Map();

        Store.onStatus((kind, detail) => {
            if (kind === 'error') setAutoSaveStatus('Storage error');
            else if (kind === 'exported') showAppStatus('Saved to ' + detail);
        });
        const storeReady = Store.init().then(() => {
            bootstrapLibrary();
            document.title = baseName(currentFileName);
            initSyncScrollPreference();
        });

        // --- 1. Status and small utilities ---
        function readStoredFlag(key, fallback) {
            try {
                const saved = Store.getItem(key);
                if (saved === 'open' || saved === 'visible' || saved === 'on') return true;
                if (saved === 'closed' || saved === 'hidden' || saved === 'off') return false;
            } catch (err) {
                // localStorage unavailable; use the fallback.
            }
            return fallback;
        }

        function storeFlag(key, visible, openValue, closedValue) {
            try {
                Store.setItem(key, visible ? openValue : closedValue);
            } catch (err) {
                // localStorage unavailable; keep the in-memory preference.
            }
        }

        // --- Session library storage ---
        function readBakedPayload() {
            const node = document.getElementById(BAKED_SESSION_ID);
            if (!node) return null;
            try {
                const data = JSON.parse(node.textContent || '');
                return data && typeof data === 'object' ? data : null;
            } catch (err) {
                console.warn('Could not read baked session:', err);
                return null;
            }
        }

        function libraryStorageKey() {
            return LIBRARY_KEY + (libraryId ? '.' + libraryId : '');
        }

        function docStorageKey(id) {
            return DOC_KEY_PREFIX + id + (libraryId ? '.' + libraryId : '');
        }

        function loadStoredLibrary() {
            try {
                const raw = Store.getItem(libraryStorageKey());
                if (!raw) return null;
                const data = JSON.parse(raw);
                if (!data || !Array.isArray(data.sessions)) return null;
                return data;
            } catch (err) {
                console.warn('Could not read library index:', err);
                return null;
            }
        }

        function saveLibraryIndex() {
            if (!library) return;
            try {
                Store.setItem(libraryStorageKey(), JSON.stringify(library));
            } catch (err) {
                autosaveAvailable = false;
                setAutoSaveStatus('Storage full');
            }
        }

        function readSessionDoc(id) {
            try {
                const raw = Store.getItem(docStorageKey(id));
                if (!raw) return null;
                const data = JSON.parse(raw);
                if (!data || typeof data.text !== 'string') return null;
                return data;
            } catch (err) {
                console.warn('Could not read session document:', err);
                return null;
            }
        }

        function writeSessionDoc(id, text, ranges) {
            Store.setItem(docStorageKey(id), JSON.stringify({
                version: 1,
                text,
                hiddenRanges: ranges.map(range => ({ start: range.start, end: range.end })),
                savedAt: Date.now()
            }));
        }

        function deleteSessionDoc(id) {
            try {
                Store.removeItem(docStorageKey(id));
            } catch (err) {
                // ignore
            }
        }

        function sessionEntry(id) {
            if (!library) return null;
            return library.sessions.find(session => session.id === id) || null;
        }

        function mostRecentSession() {
            if (!library || !library.sessions.length) return null;
            return library.sessions.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
        }

        function newSessionId() {
            return 's-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
        }

        function sanitizeSessionName(value, fallback) {
            const cleaned = String(value == null ? '' : value)
                .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
                .replace(/\s+/g, ' ')
                .trim();
            return cleaned || fallback || 'Untitled.md';
        }

        function uniqueSessionName(name) {
            const proposed = sanitizeSessionName(name);
            if (!library || !library.sessions.some(session => session.name === proposed)) return proposed;
            const match = /^(.*?)(\.[^.]+)?$/.exec(proposed);
            const base = match[1] || proposed;
            const ext = match[2] || '';
            let counter = 2;
            let candidate = base + ' (' + counter + ')' + ext;
            while (library.sessions.some(session => session.name === candidate)) {
                counter++;
                candidate = base + ' (' + counter + ')' + ext;
            }
            return candidate;
        }

        function snippetOf(text) {
            return String(text || '')
                .replace(/```[\s\S]*?```/g, ' ')
                .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
                .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
                .replace(/[#>*_`~$]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
                .slice(0, 140);
        }

        function createSession(options) {
            const id = options.id || newSessionId();
            if (sessionEntry(id)) return id;
            const now = Date.now();
            const name = uniqueSessionName(options.name || 'Untitled.md');
            const text = String(options.text == null ? '' : options.text);
            library.sessions.push({
                id,
                name,
                createdAt: now,
                updatedAt: now,
                words: 0,
                maths: 0,
                hidden: 0,
                snippet: snippetOf(text)
            });
            try {
                writeSessionDoc(id, text, sanitizeRanges(options.hiddenRanges || []));
            } catch (err) {
                autosaveAvailable = false;
                setAutoSaveStatus('Storage full');
            }
            if (!library.activeId) library.activeId = id;
            saveLibraryIndex();
            refreshSessionButton();
            return id;
        }

        function updateActiveMeta() {
            const entry = sessionEntry(activeSessionId);
            if (!entry) return;
            entry.updatedAt = Date.now();
            entry.name = currentFileName;
            entry.words = tokens.length;
            entry.maths = tokens.filter(token => token.classList.contains('math-ph')).length;
            entry.hidden = tokens.filter(token => token.classList.contains('hidden')).length;
            entry.snippet = snippetOf(input.value);
            saveLibraryIndex();
        }

        function migrateLegacyAutoSaves(bakedV1) {
            let keys = [];
            try {
                for (let i = 0; i < Store.length; i++) keys.push(Store.key(i));
            } catch (err) {
                return;
            }
            keys.filter(key => key === LEGACY_AUTOSAVE_KEY || key.indexOf(LEGACY_AUTOSAVE_KEY + '.') === 0)
                .forEach(key => {
                    try {
                        const data = JSON.parse(Store.getItem(key) || '');
                        if (!data || typeof data.text !== 'string') return;
                        if (bakedV1 && data.storageId && data.storageId === bakedV1.storageId) return;
                        createSession({
                            id: typeof data.storageId === 'string' ? data.storageId : null,
                            name: data.file || 'Imported.md',
                            text: data.text,
                            hiddenRanges: data.hiddenRanges || []
                        });
                    } catch (err) {
                        console.warn('Skipped legacy autosave ' + key, err);
                    }
                });
        }

        function importBakedLibrary(payload) {
            const source = payload.library;
            const docs = source.docs || {};
            (source.sessions || []).forEach(session => {
                const doc = docs[session.id];
                if (!doc || typeof doc.text !== 'string') return;
                createSession({ id: session.id, name: session.name, text: doc.text, hiddenRanges: doc.hiddenRanges || [] });
                const entry = sessionEntry(session.id);
                if (entry) {
                    entry.createdAt = session.createdAt || entry.createdAt;
                    entry.updatedAt = session.updatedAt || entry.updatedAt;
                }
            });
            if (source.activeId && sessionEntry(source.activeId)) library.activeId = source.activeId;
            saveLibraryIndex();
        }

        function bootstrapLibrary() {
            const baked = readBakedPayload();
            if (baked && typeof baked.libraryId === 'string' && baked.libraryId) libraryId = baked.libraryId;

            const stored = loadStoredLibrary();
            const isNewLibrary = !stored;
            library = stored || { version: LIBRARY_VERSION, activeId: null, sessions: [], legacyMigrated: false };

            if (isNewLibrary) {
                const bakedV1 = baked && typeof baked.text === 'string' ? baked : null;
                if (baked && baked.library && Array.isArray(baked.library.sessions)) {
                    importBakedLibrary(baked);
                } else if (bakedV1) {
                    createSession({
                        id: typeof bakedV1.storageId === 'string' ? bakedV1.storageId : null,
                        name: bakedV1.file || 'Imported.md',
                        text: bakedV1.text,
                        hiddenRanges: bakedV1.hiddenRanges || []
                    });
                }
                if (!library.sessions.length) migrateLegacyAutoSaves(bakedV1);
                if (!library.sessions.length) {
                    createSession({ name: TUTORIAL_FILE, text: TUTORIAL_MARKDOWN, hiddenRanges: [] });
                }
                library.version = LIBRARY_VERSION;
                library.legacyMigrated = true;
                saveLibraryIndex();
            }

            let active = sessionEntry(library.activeId);
            if (!active) active = mostRecentSession();
            if (!active) {
                const id = createSession({ name: TUTORIAL_FILE, text: TUTORIAL_MARKDOWN, hiddenRanges: [] });
                active = sessionEntry(id);
            }

            activeSessionId = active.id;
            library.activeId = active.id;
            const doc = readSessionDoc(active.id) || { text: '', hiddenRanges: [] };
            input.value = doc.text;
            hiddenRanges = sanitizeRanges(doc.hiddenRanges);
            currentFileName = active.name;
            fileNameLabel.value = currentFileName;
            saveLibraryIndex();
            refreshSessionButton();
            setAutoSaveStatus('Autosave on');
        }

        async function openSession(id, options = {}) {
            if (switchingSession) return false;
            const entry = sessionEntry(id);
            if (!entry) return false;
            const doc = readSessionDoc(id);
            if (!doc) {
                showAppStatus('That session\'s text could not be loaded.');
                return false;
            }
            switchingSession = true;
            try {
                await persistActiveSession();

                activeSessionId = id;
                library.activeId = id;
                saveLibraryIndex();

                input.value = doc.text;
                resetHiddenState();
                hiddenRanges = sanitizeRanges(doc.hiddenRanges);
                tokenText = '';
                previewDirty = false;
                setFileName(entry.name, { persist: false });
                output.scrollTop = 0;
                output.scrollLeft = 0;
                showRenderStatus('');
                showAppStatus('');
                await queueRender();
                updateActiveMeta();
                refreshSessionButton();
                if (!options.silent) showAppStatus('Opened ' + entry.name + '.');
                return true;
            } finally {
                switchingSession = false;
            }
        }

        async function duplicateSession(id) {
            if (id === activeSessionId) await persistActiveSession();
            const entry = sessionEntry(id);
            const doc = readSessionDoc(id);
            if (!entry || !doc) return;
            const base = baseName(entry.name);
            createSession({
                name: uniqueSessionName(base + ' copy.md'),
                text: doc.text,
                hiddenRanges: doc.hiddenRanges || []
            });
            renderSessionList();
            showAppStatus('Duplicated ' + entry.name + '.');
        }

        async function deleteSession(id) {
            const entry = sessionEntry(id);
            if (!entry) return;
            if (!window.confirm('Delete "' + entry.name + '"? This cannot be undone.')) return;
            if (id === activeSessionId) await persistActiveSession();
            const wasActive = id === activeSessionId;
            library.sessions = library.sessions.filter(session => session.id !== id);
            deleteSessionDoc(id);
            if (library.activeId === id) library.activeId = null;

            if (wasActive) {
                const next = mostRecentSession();
                if (next) {
                    library.activeId = next.id;
                    saveLibraryIndex();
                    await openSession(next.id, { silent: true });
                } else {
                    const newId = createSession({ name: TUTORIAL_FILE, text: TUTORIAL_MARKDOWN, hiddenRanges: [] });
                    library.activeId = newId;
                    saveLibraryIndex();
                    await openSession(newId, { silent: true });
                }
            } else {
                saveLibraryIndex();
            }
            refreshSessionButton();
            renderSessionList();
            showAppStatus('Deleted ' + entry.name + '.');
        }

        function renameSession(id, name) {
            const entry = sessionEntry(id);
            if (!entry) return;
            const next = sanitizeSessionName(name, entry.name);
            entry.name = next;
            entry.updatedAt = Date.now();
            saveLibraryIndex();
            if (id === activeSessionId) {
                setFileName(next, { persist: false });
                scheduleAutoSave();
            }
            refreshSessionButton();
            renderSessionList();
        }

        function refreshSessionButton() {
            const button = document.getElementById('btn-sessions');
            if (!button) return;
            const count = library ? library.sessions.length : 0;
            button.textContent = 'Sessions (' + count + ')';
            button.title = 'Open the session library (Ctrl+K)';
        }

        function formatSavedTime(timestamp) {
            if (!timestamp) return '';
            try {
                return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            } catch (err) {
                return '';
            }
        }

        function setAutoSaveStatus(message) {
            autosaveStatus.textContent = message || '';
            autosaveStatus.title = message || '';
        }

        function showAppStatus(message) {
            appStatus.textContent = message || '';
            appStatus.title = message || '';
            appStatus.style.display = message ? 'inline-block' : 'none';
        }

        function showRenderStatus(message) {
            renderStatus.textContent = message || '';
            renderStatus.title = message || '';
            renderStatus.style.display = message ? 'inline-block' : 'none';
        }

        // --- Document name ---
        function sanitizeFileName(value) {
            const cleaned = String(value == null ? '' : value)
                .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
                .replace(/\s+/g, ' ')
                .trim();
            return cleaned || 'flashcards.md';
        }

        function setFileName(name, options = {}) {
            const next = sanitizeFileName(name);
            currentFileName = next;
            lastFileName = next;
            if (fileNameLabel.value !== next) fileNameLabel.value = next;
            document.title = baseName(next);
            if (window.__TAURI__ && window.__TAURI__.core) {
                window.__TAURI__.core.invoke('set_title', { title: baseName(next) }).catch(() => {});
            }
            if (options.persist !== false) {
                const entry = sessionEntry(activeSessionId);
                if (entry && entry.name !== next) {
                    entry.name = next;
                    entry.updatedAt = Date.now();
                    saveLibraryIndex();
                    refreshSessionButton();
                    const dialog = document.getElementById('session-dialog');
                    if (dialog && dialog.open) renderSessionList();
                }
                scheduleAutoSave();
            }
        }

        function escapeHtml(text) {
            return String(text)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function fallbackSanitize(html) {
            const div = document.createElement('div');
            div.innerHTML = html;
            div.querySelectorAll('script,style,iframe,object,embed,form,input,button,link,meta,base').forEach(node => node.remove());
            div.querySelectorAll('*').forEach(el => {
                Array.from(el.attributes).forEach(attr => {
                    if (/^on/i.test(attr.name) || attr.name.toLowerCase() === 'srcdoc') {
                        el.removeAttribute(attr.name);
                    }
                });
            });
            return div.innerHTML;
        }

        function loadScript(src) {
            if (!scriptPromises.has(src)) {
                scriptPromises.set(src, new Promise((resolve, reject) => {
                    const script = document.createElement('script');
                    script.src = src;
                    script.async = true;
                    script.onload = () => resolve();
                    script.onerror = () => {
                        scriptPromises.delete(src);
                        reject(new Error('Could not load ' + src));
                    };
                    document.head.appendChild(script);
                }));
            }
            return scriptPromises.get(src);
        }

        async function ensureFflate() {
            if (!window.fflate) await loadScript(FFLATE_URL);
            return window.fflate;
        }

        async function ensureMathJax() {
            if (mathJaxUnavailable) throw new Error('MathJax is unavailable');
            const started = Date.now();
            while (!(window.MathJax && window.MathJax.startup && window.MathJax.typesetPromise)) {
                if (window.__mathJaxFailed) {
                    mathJaxUnavailable = true;
                    throw new Error('MathJax did not load');
                }
                if (Date.now() - started > 10000) {
                    mathJaxUnavailable = true;
                    throw new Error('MathJax did not load');
                }
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (window.MathJax.startup.promise) {
                const startup = window.MathJax.startup.promise;
                await Promise.race([
                    startup,
                    new Promise((resolve, reject) => setTimeout(
                        () => reject(new Error('MathJax startup timed out')),
                        10000
                    ))
                ]);
            }
            if (!window.MathJax.typesetPromise) {
                mathJaxUnavailable = true;
                throw new Error('MathJax typesetting API is unavailable');
            }
            return window.MathJax;
        }

        // --- 2. Math extraction before Markdown ---
        // Markdown must never see raw $...$ math, or it can mangle TeX with
        // underscores, asterisks and backslashes. Protect math first, restore
        // it after Markdown parsing, then let MathJax typeset it.
        const MARKER_PREFIX = 'MJXMARK';
        const MARKER_SUFFIX = 'XEND';

        // Split a document into regions that must not be scanned for math
        // (fenced and inline code) and normal text.
        function splitCodeRegions(source) {
            const regions = [];
            let inFence = false;
            let fenceChar = '';
            let fenceLength = 0;
            let fenceStart = 0;
            let lineStart = 0;

            while (lineStart <= source.length) {
                let lineEnd = source.indexOf('\n', lineStart);
                if (lineEnd === -1) lineEnd = source.length;
                const line = source.slice(lineStart, lineEnd);

                if (!inFence) {
                    // An opening fence may carry an info string, for example
                    // "~~~markdown" or "```js".
                    const open = /^[ \t]*(`{3,}|~{3,})/.exec(line);
                    if (open) {
                        inFence = true;
                        fenceChar = open[1][0];
                        fenceLength = open[1].length;
                        fenceStart = lineStart;
                        lineStart = lineEnd + 1;
                        continue;
                    }

                    // Inline code run closed by the same-length run.
                    let k = lineStart;
                    while (k < lineEnd) {
                        if (source[k] !== '`') {
                            k++;
                            continue;
                        }
                        let run = 0;
                        while (source[k + run] === '`') run++;
                        const ticks = '`'.repeat(run);
                        let close = source.indexOf(ticks, k + run);
                        while (close !== -1 && close < lineEnd && source[close + run] === '`') {
                            close = source.indexOf(ticks, close + run + 1);
                        }
                        if (close !== -1 && close < lineEnd) {
                            regions.push({ start: k, end: close + run });
                            k = close + run;
                        } else {
                            k += run;
                        }
                    }
                    lineStart = lineEnd + 1;
                    continue;
                }

                // A closing fence must be alone on its line, use the same
                // character, and be at least as long as the opening fence.
                const close = /^[ \t]*(`{3,}|~{3,})[ \t]*$/.exec(line);
                if (close && close[1][0] === fenceChar && close[1].length >= fenceLength) {
                    regions.push({ start: fenceStart, end: Math.min(lineEnd + 1, source.length) });
                    inFence = false;
                }
                lineStart = lineEnd + 1;
            }

            // An unclosed fence runs to the end of the document.
            if (inFence) regions.push({ start: fenceStart, end: source.length });
            return regions;
        }

        function protectMath(source) {
            let markerPrefix = MARKER_PREFIX;
            while (source.includes(markerPrefix)) markerPrefix += 'Q';

            const codeAt = new Uint8Array(source.length);
            for (const region of splitCodeRegions(source)) {
                for (let k = region.start; k < region.end; k++) codeAt[k] = 1;
            }

            const emitted = [];
            let out = '';
            let i = 0;

            const addExpression = (raw, tex, display, literal = false) => {
                emitted.push({ raw, tex, display: !!display, literal: !!literal });
                return markerPrefix + (emitted.length - 1) + MARKER_SUFFIX;
            };

            while (i < source.length) {
                if (codeAt[i]) {
                    let j = i;
                    while (j < source.length && codeAt[j]) j++;
                    out += source.slice(i, j);
                    i = j;
                    continue;
                }

                const ch = source[i];

                if (ch === '\\') {
                    const next = source[i + 1];

                    // A literal dollar is protected from Markdown, then
                    // restored as a code span so MathJax leaves it alone.
                    if (next === '$') {
                        out += addExpression('$', '$', false, true);
                        i += 2;
                        continue;
                    }

                    if (next === '[') {
                        const close = source.indexOf('\\]', i + 2);
                        if (close !== -1) {
                            out += addExpression(source.slice(i, close + 2), source.slice(i + 2, close), true);
                            i = close + 2;
                            continue;
                        }
                    }

                    if (next === '(') {
                        const close = source.indexOf('\\)', i + 2);
                        if (close !== -1) {
                            out += addExpression(source.slice(i, close + 2), source.slice(i + 2, close), false);
                            i = close + 2;
                            continue;
                        }
                    }

                    if (source.startsWith('\\begin{', i)) {
                        const match = /^\\begin\{(equation\*?|align\*?|gather\*?|multline\*?|displaymath)\}/.exec(source.slice(i));
                        if (match) {
                            const env = match[1];
                            const endToken = '\\end{' + env + '}';
                            const close = source.indexOf(endToken, i + match[0].length);
                            if (close !== -1) {
                                const raw = source.slice(i, close + endToken.length);
                                out += addExpression(raw, raw, true);
                                i = close + endToken.length;
                                continue;
                            }
                        }
                    }

                    // Any other backslash command stays as literal prose.
                    out += ch + (next || '');
                    i += next ? 2 : 1;
                    continue;
                }

                if (ch === '$') {
                    if (source[i + 1] === '$') {
                        const close = source.indexOf('$$', i + 2);
                        if (close !== -1 && close > i + 2) {
                            out += addExpression(source.slice(i, close + 2), source.slice(i + 2, close), true);
                            i = close + 2;
                            continue;
                        }
                    } else {
                        // Inline math may not run across a blank line or into code.
                        let close = i + 1;
                        let found = false;
                        while (close < source.length) {
                            if (codeAt[close]) break;
                            if (source[close] === '\\') {
                                close += 2;
                                continue;
                            }
                            if (source[close] === '$') {
                                found = true;
                                break;
                            }
                            if (source[close] === '\n' && source[close + 1] === '\n') break;
                            close++;
                        }
                        if (found && close > i + 1) {
                            out += addExpression(source.slice(i, close + 1), source.slice(i + 1, close), false);
                            i = close + 1;
                            continue;
                        }
                    }
                }

                out += ch;
                i++;
            }

            // Placeholder indices are positions in `emitted`.
            return { text: out, expressions: emitted, markerPrefix };
        }

        function restoreMathHtml(html, expressions, markerPrefix) {
            const escapedPrefix = markerPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const pattern = new RegExp(escapedPrefix + '(\\d+)' + MARKER_SUFFIX, 'g');
            let out = html;
            // Markdown can split a placeholder across inline markup; put the
            // alphanumeric parts back together before replacing it.
            const suffixJoin = new RegExp('(' + escapedPrefix + '\\d+)(<[^>]+>)' + '(' + MARKER_SUFFIX + ')', 'g');
            const numberJoin = new RegExp('(' + escapedPrefix + ')(<[^>]+>)(\\d+' + MARKER_SUFFIX + ')', 'g');
            for (let guard = 0; guard < 20; guard++) {
                const previous = out;
                out = out.replace(suffixJoin, '$1$3').replace(numberJoin, '$1$3');
                if (out === previous) break;
            }
            return out.replace(pattern, (match, index) => {
                const expression = expressions[Number(index)];
                if (!expression) return match;
                if (expression.literal) {
                    return '<code class="literal-dollar">$</code>';
                }
                const display = expression.display ? ' math-display' : '';
                return '<span class="math-ph' + display + '" data-math-index="' + index + '">\u200B</span>';
            });
        }

        function mathTokenText(expression) {
            const text = (expression.tex || '').trim();
            return text || expression.raw.trim();
        }

        // --- 3. Hidden-state ranges ---
        function mergeRanges(ranges) {
            const sorted = ranges
                .map(r => ({ start: Math.max(0, Math.floor(r.start)), end: Math.max(0, Math.floor(r.end)) }))
                .filter(r => r.end > r.start)
                .sort((a, b) => a.start - b.start || a.end - b.end);
            const merged = [];
            for (const range of sorted) {
                const last = merged[merged.length - 1];
                if (last && range.start <= last.end) {
                    last.end = Math.max(last.end, range.end);
                } else {
                    merged.push(range);
                }
            }
            return merged;
        }

        function sanitizeRanges(value) {
            if (!Array.isArray(value)) return [];
            const ranges = [];
            for (const item of value) {
                if (!item || typeof item !== 'object') continue;
                const start = Number(item.start);
                const end = Number(item.end);
                if (Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start) {
                    ranges.push({ start, end });
                }
            }
            return mergeRanges(ranges);
        }

        function tokenRange(token) {
            const start = Number(token.dataset.start);
            const end = Number(token.dataset.end);
            if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
            return { start, end };
        }

        function tokenTextValue(token) {
            return token.dataset.tokenText || token.textContent;
        }

        function rangesFromHiddenTokens() {
            const ranges = [];
            for (const token of tokens) {
                if (!token.classList.contains('hidden')) continue;
                const range = tokenRange(token);
                if (range) ranges.push(range);
            }
            return mergeRanges(ranges);
        }

        function layoutTokens(list) {
            let cursor = 0;
            const parts = [];
            for (const token of list) {
                const text = tokenTextValue(token);
                token.dataset.start = String(cursor);
                token.dataset.end = String(cursor + text.length);
                parts.push(text);
                cursor += text.length + 1;
            }
            return parts.join(' ');
        }

        function applyHiddenRanges(list) {
            let rangeIndex = 0;
            let lastStart = -1;
            for (const token of list) {
                const range = tokenRange(token);
                if (!range) {
                    token.classList.remove('hidden');
                    continue;
                }
                if (range.start < lastStart) rangeIndex = 0;
                lastStart = range.start;
                while (rangeIndex < hiddenRanges.length && hiddenRanges[rangeIndex].end <= range.start) {
                    rangeIndex++;
                }
                const current = hiddenRanges[rangeIndex];
                const hide = !!current && current.start < range.end && current.end > range.start;
                token.classList.toggle('hidden', hide);
            }
        }

        function remapRangesForTextChange(oldText, newText, ranges) {
            if (!ranges.length || oldText === newText) return ranges;

            const lengthDelta = newText.length - oldText.length;
            if (lengthDelta >= 0 && newText.startsWith(oldText)) {
                return ranges;
            }
            if (lengthDelta >= 0 && newText.endsWith(oldText)) {
                return mergeRanges(ranges.map(range => ({
                    start: range.start + lengthDelta,
                    end: range.end + lengthDelta
                })));
            }

            const max = Math.min(oldText.length, newText.length);
            let prefix = 0;
            while (prefix < max && oldText[prefix] === newText[prefix]) prefix++;
            let suffix = 0;
            while (suffix < max - prefix &&
                   oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]) {
                suffix++;
            }

            const oldMidStart = prefix;
            const oldMidEnd = oldText.length - suffix;
            const newMidStart = prefix;
            const newMidEnd = newText.length - suffix;
            const shift = (newMidEnd - newMidStart) - (oldMidEnd - oldMidStart);

            const next = [];
            for (const range of ranges) {
                if (range.end <= oldMidStart) {
                    next.push(range);
                } else if (range.start >= oldMidEnd) {
                    next.push({ start: range.start + shift, end: range.end + shift });
                } else {
                    const startsBefore = range.start < oldMidStart;
                    const endsAfter = range.end > oldMidEnd;
                    if (!startsBefore && !endsAfter) continue;
                    const start = startsBefore ? range.start : newMidStart;
                    const end = endsAfter ? range.end + shift : newMidEnd;
                    if (end > start) next.push({ start, end });
                }
            }

            return mergeRanges(next.map(range => ({
                start: Math.min(range.start, newText.length),
                end: Math.min(range.end, newText.length)
            })));
        }

        function setTokensHidden(list, hidden) {
            for (const token of list) token.classList.toggle('hidden', hidden);
            hiddenRanges = rangesFromHiddenTokens();
            scheduleAutoSave();
        }

        function getHiddenIndices() {
            return tokens.reduce((acc, token, i) => {
                if (token.classList.contains('hidden')) acc.push(i);
                return acc;
            }, []);
        }

        // --- 4. Rendering: Markdown -> MathJax -> tokens ---
        async function renderAndTokenize() {
            const source = input.value;
            const revision = ++docRevision;
            const seq = ++renderSeq;
            invalidateBlockSourceMap();

            if (!source.trim()) {
                preview.innerHTML = '';
                tokens = [];
                lastClickedToken = null;
                hiddenRanges = [];
                tokenText = '';
                buildSourceToc();
                buildToc();
                previewDirty = false;
                showRenderStatus('');
                scheduleAutoSave();
                return true;
            }

            let protectedDoc;
            try {
                protectedDoc = protectMath(source);
            } catch (err) {
                console.error('Math protection error:', err);
                showRenderStatus('Could not parse math delimiters: ' + (err && err.message ? err.message : err));
                return false;
            }

            let html;
            let markdownAvailable = true;
            if (!window.marked || typeof window.marked.parse !== 'function') {
                markdownAvailable = false;
                html = '<div class="render-error">Markdown renderer unavailable. Showing raw source.</div>'
                    + '<pre>' + escapeHtml(source) + '</pre>';
            } else {
                try {
                    html = window.marked.parse(protectedDoc.text, {
                        gfm: true,
                        breaks: true
                    });
                    if (html && typeof html.then === 'function') html = await html;
                } catch (err) {
                    console.error('Markdown render error:', err);
                    html = '<div class="render-error">Markdown error: ' + escapeHtml(err && err.message ? err.message : String(err)) + '</div>'
                        + '<pre>' + escapeHtml(source) + '</pre>';
                    markdownAvailable = false;
                }
            }

            if (markdownAvailable && html) {
                html = restoreMathHtml(html, protectedDoc.expressions, protectedDoc.markerPrefix);
            }

            try {
                if (window.DOMPurify && window.DOMPurify.sanitize) {
                    html = window.DOMPurify.sanitize(html, {
                        ADD_ATTR: ['data-math-index'],
                        FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'link', 'meta', 'base'],
                        FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur', 'srcdoc']
                    });
                } else {
                    html = fallbackSanitize(html);
                }
            } catch (err) {
                console.warn('Sanitizer failed; using fallback.', err);
                html = fallbackSanitize(html);
            }

            if (revision !== docRevision || seq !== renderSeq) return false;

            if (window.MathJax && typeof window.MathJax.typesetClear === 'function') {
                try { window.MathJax.typesetClear([preview]); } catch (err) { /* ignore */ }
            }

            const scrollTop = output.scrollTop;
            const scrollLeft = output.scrollLeft;
            preview.innerHTML = html;

            // Fill the placeholders as text, never as HTML, so TeX containing
            // <, > or & cannot break the document.
            preview.querySelectorAll('.math-ph').forEach(element => {
                const index = Number(element.dataset.mathIndex);
                const expression = protectedDoc.expressions[index];
                if (!expression) return;
                element.textContent = expression.raw;
                element.dataset.tokenText = mathTokenText(expression);
            });

            let mathFailed = false;
            try {
                const mathJax = await ensureMathJax();
                if (revision !== docRevision || seq !== renderSeq) return false;
                await Promise.race([
                    mathJax.typesetPromise([preview]),
                    new Promise((resolve, reject) => setTimeout(
                        () => reject(new Error('MathJax typesetting timed out')),
                        15000
                    ))
                ]);
            } catch (err) {
                console.warn('MathJax typeset failed:', err);
                mathFailed = true;
                showRenderStatus('MathJax unavailable; math is shown as TeX source.');
            }

            if (revision !== docRevision || seq !== renderSeq) return false;

            tokens = [];
            tokenizeDOM(preview, tokens);
            const newText = layoutTokens(tokens);
            hiddenRanges = remapRangesForTextChange(tokenText, newText, hiddenRanges);
            applyHiddenRanges(tokens);
            tokenText = newText;
            buildSourceToc();
            buildToc();

            previewDirty = false;
            if (!mathFailed) showRenderStatus('');
            output.scrollTop = scrollTop;
            output.scrollLeft = scrollLeft;
            updateTocActive();
            invalidateBlockSourceMap();
            if (syncScroll && sourceVisible) scheduleSourceSync();
            scheduleAutoSave();
            return true;
        }

        // MathJax typesetting is async and mutates the preview in place.
        // Serialize renders so an older typeset cannot act on a newer DOM.
        function queueRender() {
            const next = renderQueue.then(renderAndTokenize, renderAndTokenize);
            renderQueue = next.catch(() => {});
            return next;
        }

        // --- 5. Table of contents ---
        function tocLabel(heading) {
            const clone = heading.cloneNode(true);
            clone.querySelectorAll('.math-ph').forEach(element => {
                const text = element.dataset.tokenText || element.textContent || '';
                element.replaceWith(document.createTextNode(text));
            });
            return clone.textContent.replace(/\s+/g, ' ').trim();
        }

        function setActiveToc(index) {
            tocLinks.forEach((link, i) => {
                const active = i === index;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });

            const link = tocLinks[index];
            if (!link || tocPane.hidden || output.classList.contains('toc-collapsed')) return;
            const linkRect = link.getBoundingClientRect();
            const paneRect = tocPane.getBoundingClientRect();
            const pad = 6;
            if (linkRect.top < paneRect.top + pad) {
                tocPane.scrollTop -= paneRect.top + pad - linkRect.top;
            } else if (linkRect.bottom > paneRect.bottom - pad) {
                tocPane.scrollTop += linkRect.bottom - paneRect.bottom + pad;
            }
        }

        function updateTocActive() {
            if (!tocHeadings.length) return;
            const outputTop = output.getBoundingClientRect().top;
            let active = 0;
            for (let i = 0; i < tocHeadings.length; i++) {
                const top = tocHeadings[i].getBoundingClientRect().top - outputTop;
                if (top <= 24) active = i;
                else break;
            }
            if (output.scrollHeight > output.clientHeight + 2 &&
                output.scrollTop + output.clientHeight >= output.scrollHeight - 2) {
                active = tocHeadings.length - 1;
            }
            setActiveToc(active);
        }

        function scheduleTocActive() {
            updateTocActive();
        }

        function scrollToHeading(heading) {
            const index = tocHeadings.indexOf(heading);
            if (index !== -1) setActiveToc(index);
            const delta = heading.getBoundingClientRect().top - output.getBoundingClientRect().top;
            output.scrollTo({
                top: Math.max(0, output.scrollTop + delta - 16),
                behavior: 'smooth'
            });
        }

        // Showing or hiding a side pane changes the rendered column's width, so
        // every line re-wraps. scrollTop is measured in pixels and would leave
        // the reader looking at different text. Remember the character under
        // the top edge of the pane and put that same character back there.
        let outputAnchorMemory = null;

        function captureOutputAnchor() {
            if (output.scrollTop <= 0) {
                outputAnchorMemory = null;
                return null;
            }
            const paneRect = output.getBoundingClientRect();

            // A burst of toggles should keep pinning the same character; reading
            // the point again would land on a different column of the re-wrapped
            // line and drift a little with every toggle. The remembered point is
            // only reused while it still sits where the last toggle left it, so
            // scrolling by hand starts a fresh anchor.
            if (outputAnchorMemory && preview.contains(outputAnchorMemory.range.startContainer)) {
                const rect = outputAnchorMemory.range.getBoundingClientRect();
                if (rect && rect.height > 0 &&
                    Math.abs(rect.top - paneRect.top - outputAnchorMemory.offset) <= 2) {
                    return outputAnchorMemory;
                }
            }

            const previewRect = preview.getBoundingClientRect();
            const probeX = previewRect.left + 28;
            const probeY = paneRect.top + 2;
            const range = rangeAtPoint(probeX, probeY);
            if (range && preview.contains(range.startContainer)) {
                const rect = range.getBoundingClientRect();
                if (rect && rect.height > 0) {
                    outputAnchorMemory = { range, offset: rect.top - paneRect.top };
                    return outputAnchorMemory;
                }
            }
            return captureBlockAnchor(paneRect);
        }

        // Chromium/WebKit expose caretRangeFromPoint; Firefox exposes
        // caretPositionFromPoint. Both are turned into a Range so the same
        // character can be found again after the re-wrap.
        function rangeAtPoint(x, y) {
            try {
                if (typeof document.caretRangeFromPoint === 'function') {
                    const range = document.caretRangeFromPoint(x, y);
                    if (range) return range;
                }
                if (typeof document.caretPositionFromPoint === 'function') {
                    const position = document.caretPositionFromPoint(x, y);
                    if (position && position.offsetNode) {
                        const range = document.createRange();
                        range.setStart(position.offsetNode, position.offset);
                        range.setEnd(position.offsetNode, position.offset);
                        return range;
                    }
                }
            } catch (err) {
                // Fall through; the caller has a block-based fallback.
            }
            return null;
        }

        function captureBlockAnchor(paneRect) {
            const blocks = preview.children;
            for (let i = 0; i < blocks.length; i++) {
                const rect = blocks[i].getBoundingClientRect();
                if (rect.bottom <= paneRect.top) continue;
                if (rect.top > paneRect.top) {
                    return { block: blocks[i], mode: 'gap', gap: rect.top - paneRect.top };
                }
                const ratio = rect.height > 0
                    ? Math.min(1, Math.max(0, (paneRect.top - rect.top) / rect.height))
                    : 0;
                return { block: blocks[i], mode: 'within', ratio };
            }
            return null;
        }

        function restoreOutputAnchor(anchor) {
            if (!anchor) return;
            const paneTop = output.getBoundingClientRect().top;
            let delta;
            if (anchor.range) {
                if (!preview.contains(anchor.range.startContainer)) return;
                const rect = anchor.range.getBoundingClientRect();
                if (!rect || !(rect.height > 0)) return;
                delta = rect.top - (paneTop + anchor.offset);
            } else {
                if (!anchor.block.isConnected) return;
                const rect = anchor.block.getBoundingClientRect();
                const targetTop = anchor.mode === 'within'
                    ? paneTop - anchor.ratio * rect.height
                    : paneTop + anchor.gap;
                delta = rect.top - targetTop;
            }
            if (isFinite(delta) && Math.abs(delta) >= 0.5) {
                const max = Math.max(0, output.scrollHeight - output.clientHeight);
                output.scrollTop = Math.min(max, Math.max(0, output.scrollTop + delta));
            }
        }

        function applyTocVisibility(visible, persist = true) {
            if (!tocHeadings.length) {
                tocVisible = false;
                output.classList.add('toc-collapsed');
                btnToc.setAttribute('aria-expanded', 'false');
                tocPane.hidden = true;
                return;
            }

            // Persisted calls are user toggles; renders pass false and restore
            // their own scroll position, so they must not be re-anchored.
            const anchor = persist ? captureOutputAnchor() : null;

            tocVisible = visible;
            if (persist) {
                tocPreferredOpen = visible;
                try {
                    Store.setItem(TOC_PREF_KEY, visible ? 'open' : 'closed');
                } catch (err) {
                    // localStorage unavailable; keep the in-memory preference.
                }
            }
            output.classList.toggle('toc-collapsed', !tocVisible);
            tocPane.hidden = false;
            btnToc.setAttribute('aria-expanded', String(tocVisible));

            // Reading the anchor's new position forces the reflow to settle,
            // so the correction happens before the frame is painted.
            if (anchor) restoreOutputAnchor(anchor);
            if (tocVisible) updateTocActive();
        }

        function buildToc() {
            tocHeadings = [];
            tocLinks = [];
            tocNav.replaceChildren();

            const headings = Array.from(preview.querySelectorAll(TOC_SELECTOR));
            let index = 0;
            for (const heading of headings) {
                const label = tocLabel(heading);
                if (!label) continue;

                let id = 'toc-heading-' + index;
                let existing = document.getElementById(id);
                while (existing && existing !== heading) {
                    id += 'x';
                    existing = document.getElementById(id);
                }
                heading.id = id;

                const level = Number(heading.tagName[1]);
                const link = document.createElement('a');
                link.className = 'toc-link toc-level-' + level;
                link.href = '#' + id;
                link.textContent = label;
                link.title = label;
                link.addEventListener('click', event => {
                    event.preventDefault();
                    scrollToHeading(heading);
                });

                tocNav.appendChild(link);
                tocHeadings.push(heading);
                tocLinks.push(link);
                index++;
            }

            const empty = tocHeadings.length === 0;
            tocPane.classList.toggle('is-empty', empty);
            btnToc.disabled = empty;

            if (empty) {
                tocVisible = false;
                tocPane.hidden = true;
                output.classList.add('toc-collapsed');
                btnToc.setAttribute('aria-expanded', 'false');
            } else {
                tocPane.hidden = false;
                applyTocVisibility(tocPreferredOpen, false);
            }
            updateTocActive();
        }

        // --- 5b. Source outline and pane controls ---
        function markdownHeadingLabel(text) {
            return String(text || '')
                .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
                .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
                .replace(/`([^`]*)`/g, '$1')
                .replace(/(\*\*|__)(.*?)\1/g, '$2')
                .replace(/(\*|_)(.*?)\1/g, '$2')
                .replace(/~~(.*?)~~/g, '$1')
                .replace(/\\([\\`*_{}[\]()#+\-.!|])/g, '$1')
                .replace(/\s+/g, ' ')
                .trim();
        }

        // Headings in the Markdown source, ignoring fenced/inline code.
        function scanSourceHeadings(text) {
            const regions = splitCodeRegions(text);
            const lines = [];
            let start = 0;
            while (start <= text.length) {
                let end = text.indexOf('\n', start);
                if (end === -1) end = text.length;
                lines.push({ start, end, text: text.slice(start, end) });
                start = end + 1;
            }

            let regionIndex = 0;
            const inCode = offset => {
                while (regionIndex < regions.length && regions[regionIndex].end <= offset) regionIndex++;
                const region = regions[regionIndex];
                return !!region && region.start <= offset && offset < region.end;
            };

            const headings = [];
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                if (inCode(line.start)) continue;

                const atx = /^ {0,3}(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/.exec(line.text);
                if (atx) {
                    headings.push({ offset: line.start, level: atx[1].length, text: atx[2] });
                    continue;
                }

                const next = lines[i + 1];
                if (next && !inCode(next.start) && line.text.trim() &&
                    !/^ {0,3}([-*+]|\d+[.)])[ \t]/.test(line.text) &&
                    /^ {0,3}(=+|-{2,})[ \t]*$/.test(next.text)) {
                    const level = next.text.trim()[0] === '=' ? 1 : 2;
                    headings.push({ offset: line.start, level, text: line.text.trim() });
                    i++;
                }
            }

            return headings.slice(0, 500);
        }

        function measureSourceItemOffsets(text, items) {
            if (!items.length) return;

            const style = getComputedStyle(input);
            const padLeft = parseFloat(style.paddingLeft) || 0;
            const padRight = parseFloat(style.paddingRight) || 0;
            const padTop = parseFloat(style.paddingTop) || 0;
            const borders = (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.borderRightWidth) || 0);

            sourceMirror.style.width = Math.max(1, input.clientWidth + borders) + 'px';
            sourceMirror.style.fontFamily = style.fontFamily;
            sourceMirror.style.fontSize = style.fontSize;
            sourceMirror.style.lineHeight = style.lineHeight;
            sourceMirror.style.letterSpacing = style.letterSpacing;
            sourceMirror.style.paddingTop = padTop + 'px';
            sourceMirror.style.paddingBottom = style.paddingBottom;
            sourceMirror.style.paddingLeft = padLeft + 'px';
            sourceMirror.style.paddingRight = padRight + 'px';

            const fragment = document.createDocumentFragment();
            let cursor = 0;
            items.forEach(item => {
                item.offset = Math.max(0, Math.min(text.length, Number(item.offset) || 0));
                if (item.offset > cursor) {
                    fragment.appendChild(document.createTextNode(text.slice(cursor, item.offset)));
                }
                const marker = document.createElement('span');
                marker.textContent = text.slice(item.offset, item.offset + 1) || ' ';
                item.marker = marker;
                fragment.appendChild(marker);
                cursor = item.offset + marker.textContent.length;
            });
            fragment.appendChild(document.createTextNode(text.slice(cursor)));
            sourceMirror.replaceChildren(fragment);

            // Layout is now settled; read positions once.
            items.forEach(item => {
                const top = item.marker.offsetTop;
                item.y = Math.max(0, top - padTop);
            });
            sourceMirror.replaceChildren();
        }

        function measureSourceHeadingOffsets(text, headings) {
            measureSourceItemOffsets(text, headings);
        }

        // --- 5c. Rendered block -> Markdown source map ---
        const BLOCK_SOURCE_SELECTOR = 'h1,h2,h3,h4,h5,h6,p,li,pre,tr';

        function invalidateBlockSourceMap() {
            blockSourceMap = null;
        }

        function invalidateBlockSourceY() {
            if (!blockSourceMap) return;
            blockSourceMap.blocks.forEach(block => { block.__sourceY = null; });
        }

        function escapeRegExpText(value) {
            return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }

        function sourceLineStarts(source) {
            const starts = [0];
            for (let i = 0; i < source.length; i++) {
                if (source.charCodeAt(i) === 10) starts.push(i + 1);
            }
            return starts;
        }

        function sourceLineIndex(starts, offset) {
            let low = 0;
            let high = starts.length - 1;
            let answer = 0;
            while (low <= high) {
                const mid = (low + high) >> 1;
                if (starts[mid] <= offset) {
                    answer = mid;
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
            return answer;
        }

        function sourceLineStart(starts, offset) {
            return starts[sourceLineIndex(starts, offset)];
        }

        function sourceLineEnd(source, starts, offset) {
            const index = sourceLineIndex(starts, offset);
            return index + 1 < starts.length ? starts[index + 1] - 1 : source.length;
        }

        function sourceLineNumber(starts, offset) {
            return sourceLineIndex(starts, offset) + 1;
        }

        function getRenderedBlocks() {
            const all = Array.from(preview.querySelectorAll(BLOCK_SOURCE_SELECTOR));
            const blocks = [];
            for (const element of all) {
                if (element.closest('.render-error')) continue;
                if (element.closest('.mjx-assistive-mml')) continue;
                if (element.tagName === 'P' && element.closest('li')) continue;
                blocks.push(element);
            }
            return blocks;
        }

        function findBlockSourceStart(block, source, cursor, headings) {
            const tag = block.tagName;
            if (/^H[1-6]$/.test(tag) && headings.length) {
                const level = Number(tag[1]);
                const label = markdownHeadingLabel(tocLabel(block)).toLowerCase();
                const match = headings.find(heading =>
                    !heading.__usedForSource &&
                    heading.level === level &&
                    markdownHeadingLabel(heading.text).toLowerCase() === label
                );
                if (match) {
                    match.__usedForSource = true;
                    return Math.max(0, match.offset);
                }
            }

            const tokens = Array.from(block.querySelectorAll('.token'))
                .filter(token => !token.closest('.mjx-assistive-mml'));
            const needles = tokens
                .map(token => String(tokenTextValue(token) || '').trim())
                .filter(text => text.length > 0)
                .slice(0, 4)
                .map(text => text.slice(0, 200));

            if (needles.length) {
                const patternSource = needles.map(escapeRegExpText)
                    .join('[\\s\\S]{0,120}?');
                const pattern = new RegExp(patternSource, 'ig');
                pattern.lastIndex = cursor;
                const match = pattern.exec(source);
                if (match) return match.index;

                const first = source.indexOf(needles[0], cursor);
                if (first !== -1) return first;
            }

            const raw = String(block.textContent || '').replace(/\s+/g, ' ').trim();
            if (raw) {
                const direct = source.indexOf(raw.slice(0, 80), cursor);
                if (direct !== -1) return direct;
            }
            return cursor;
        }

        function buildBlockSourceMap() {
            const source = input.value;
            const blocks = getRenderedBlocks();
            const headings = sourceTocHeadings || [];
            headings.forEach(heading => { heading.__usedForSource = false; });
            const starts = sourceLineStarts(source);
            let cursor = 0;

            for (const block of blocks) {
                const offset = findBlockSourceStart(block, source, cursor, headings);
                const lineStart = sourceLineStart(starts, offset);
                block.__sourceOffset = offset;
                block.__sourceLineStart = lineStart;
                block.__sourceLineEnd = sourceLineEnd(source, starts, lineStart);
                block.__sourceLine = sourceLineNumber(starts, lineStart);
                block.__sourceY = null;
                block.__tokensMapped = false;
                cursor = Math.max(offset + 1, cursor + 1, lineStart + 1);
            }

            blockSourceMap = {
                revision: docRevision,
                source,
                blocks,
                lineStarts: starts
            };
            return blockSourceMap;
        }

        function ensureBlockSourceMap() {
            if (previewDirty) {
                return blockSourceMap && blockSourceMap.revision === docRevision ? blockSourceMap : null;
            }
            if (blockSourceMap &&
                blockSourceMap.revision === docRevision &&
                blockSourceMap.source === input.value) {
                return blockSourceMap;
            }
            return buildBlockSourceMap();
        }

        function mapBlockTokenOffsets(block, map) {
            if (!block || !map || block.__tokensMapped) return;
            const source = map.source;
            const blockIndex = map.blocks.indexOf(block);
            const next = blockIndex >= 0 && blockIndex + 1 < map.blocks.length
                ? map.blocks[blockIndex + 1]
                : null;
            const limit = next ? next.__sourceOffset : source.length;
            let cursor = block.__sourceOffset;
            const tokens = Array.from(block.querySelectorAll('.token'))
                .filter(token => !token.closest('.mjx-assistive-mml'));

            for (const token of tokens) {
                const text = String(tokenTextValue(token) || '');
                if (!text) continue;
                const found = source.indexOf(text, cursor);
                if (found === -1 || found >= limit) break;
                token.__sourceOffset = found;
                token.__sourceLineStart = sourceLineStart(map.lineStarts, found);
                token.__sourceLine = sourceLineNumber(map.lineStarts, found);
                cursor = found + text.length;
            }
            block.__tokensMapped = true;
        }

        function nearestRenderedBlock(clientY) {
            const map = ensureBlockSourceMap();
            if (!map || !map.blocks.length) return null;
            let best = null;
            let bestDistance = Infinity;
            let bestHeight = Infinity;
            for (const block of map.blocks) {
                const rect = block.getBoundingClientRect();
                if (!rect.width && !rect.height) continue;
                const distance = clientY < rect.top
                    ? rect.top - clientY
                    : clientY > rect.bottom
                        ? clientY - rect.bottom
                        : 0;
                if (distance < bestDistance - 0.5 ||
                    (Math.abs(distance - bestDistance) <= 0.5 && rect.height < bestHeight)) {
                    best = block;
                    bestDistance = distance;
                    bestHeight = rect.height;
                }
            }
            return best;
        }

        function nearestBlockToken(block, clientY, clientX, map) {
            if (!block || !map) return null;
            mapBlockTokenOffsets(block, map);
            let best = null;
            let bestDy = Infinity;
            let bestDx = Infinity;
            const tokens = Array.from(block.querySelectorAll('.token'))
                .filter(token => token.__sourceOffset != null && token.getClientRects().length);
            for (const token of tokens) {
                const rect = token.getBoundingClientRect();
                if (!rect.height) continue;
                const dy = Math.abs((rect.top + rect.bottom) / 2 - clientY);
                const dx = Math.abs((rect.left + rect.right) / 2 - clientX);
                if (dy < bestDy - 0.5 ||
                    (Math.abs(dy - bestDy) <= 0.5 && dx < bestDx)) {
                    best = token;
                    bestDy = dy;
                    bestDx = dx;
                }
            }
            return best;
        }

        function ensureBlockSourceY(map) {
            if (!map || !sourceVisible || input.clientWidth < 10) return false;
            if (map.blocks.every(block => block.__sourceY != null)) return true;
            const items = map.blocks.map(block => ({ offset: block.__sourceLineStart }));
            try {
                measureSourceItemOffsets(map.source, items);
            } catch (err) {
                console.warn('Source position measurement failed:', err);
                return false;
            }
            map.blocks.forEach((block, index) => {
                block.__sourceY = items[index] && Number.isFinite(items[index].y)
                    ? items[index].y
                    : null;
            });
            return true;
        }

        function topRenderedBlock(map) {
            const top = output.getBoundingClientRect().top + 6;
            let last = null;
            for (const block of map.blocks) {
                const rect = block.getBoundingClientRect();
                if (rect.bottom > top) return block;
                last = block;
            }
            return last;
        }

        function syncSourceFromPreview() {
            if (!syncScroll || !sourceVisible || previewDirty) return;
            const map = ensureBlockSourceMap();
            if (!map || !map.blocks.length || !ensureBlockSourceY(map)) return;
            const block = topRenderedBlock(map);
            if (!block || block.__sourceY == null) return;
            const target = Math.max(0, block.__sourceY - 6);
            if (Math.abs(input.scrollTop - target) > 2) input.scrollTop = target;
        }

        function syncPreviewFromSource() {
            if (!syncScroll || !sourceVisible || previewDirty) return;
            const map = ensureBlockSourceMap();
            if (!map || !map.blocks.length || !ensureBlockSourceY(map)) return;
            const scroll = input.scrollTop + 6;
            let block = map.blocks[0];
            for (const candidate of map.blocks) {
                if (candidate.__sourceY != null && candidate.__sourceY <= scroll) block = candidate;
                else break;
            }
            if (!block) return;
            const outputTop = output.getBoundingClientRect().top;
            const target = block.getBoundingClientRect().top - outputTop + output.scrollTop - 4;
            if (Math.abs(output.scrollTop - target) > 2) {
                output.scrollTop = Math.max(0, target);
            }
        }

        function scheduleSourceSync() {
            if (syncSourceFrame) return;
            syncSourceFrame = requestAnimationFrame(() => {
                syncSourceFrame = 0;
                syncSourceFromPreview();
            });
        }

        function updateSyncUI() {
            if (!chkSyncScroll) return;
            chkSyncScroll.checked = syncScroll;
            const syncItem = sourceFindMenu.querySelector('[data-action="sync"]');
            if (syncItem) syncItem.setAttribute('aria-checked', String(!!syncScroll));
            const sourceItem = sourceFindMenu.querySelector('[data-action="toggle-source"]');
            if (sourceItem) sourceItem.textContent = sourceVisible ? 'Hide source pane' : 'Show source pane';
        }

        function initSyncScrollPreference() {
            try {
                const saved = Store.getItem(SYNC_SCROLL_KEY);
                if (saved === 'on' || saved === 'off') syncScroll = saved === 'on';
            } catch (err) {
                // Keep the platform default.
            }
            updateSyncUI();
        }

        function setSyncScroll(enabled, persist = true) {
            syncScroll = !!enabled;
            chkSyncScroll.checked = syncScroll;
            if (persist) storeFlag(SYNC_SCROLL_KEY, syncScroll, 'on', 'off');
            updateSyncUI();
            if (syncScroll && sourceVisible) {
                const map = ensureBlockSourceMap();
                if (map && ensureBlockSourceY(map)) syncSourceFromPreview();
            }
        }

        function hideSourceFindMenu() {
            sourceFindTarget = null;
            sourceFindMenu.hidden = true;
        }

        function updateSourceFindMenu() {
            updateSyncUI();
        }

        function showSourceFindMenu(x, y, target) {
            sourceFindTarget = target;
            sourceFindLine.textContent = 'Line ' + target.lineNumber;
            sourceFindMenu.hidden = false;
            updateSourceFindMenu();
            const rect = sourceFindMenu.getBoundingClientRect();
            let left = x + 2;
            let top = y + 2;
            if (left + rect.width > window.innerWidth - 8) {
                left = Math.max(8, window.innerWidth - rect.width - 8);
            }
            if (top + rect.height > window.innerHeight - 8) {
                top = Math.max(8, window.innerHeight - rect.height - 8);
            }
            sourceFindMenu.style.left = left + 'px';
            sourceFindMenu.style.top = top + 'px';
        }

        async function copyLineToClipboard(text) {
            try {
                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    await navigator.clipboard.writeText(text);
                    return true;
                }
            } catch (err) {
                // Fall through to the legacy path.
            }
            try {
                const area = document.createElement('textarea');
                area.value = text;
                area.style.position = 'fixed';
                area.style.left = '-10000px';
                area.style.top = '0';
                area.setAttribute('aria-hidden', 'true');
                document.body.appendChild(area);
                area.focus();
                area.select();
                const copied = document.execCommand('copy');
                area.remove();
                return copied;
            } catch (err) {
                return false;
            }
        }

        async function findInSource(target) {
            if (!target) return;
            if (previewDirty) {
                try {
                    await queueRender();
                } catch (err) {
                    return;
                }
            }
            const lineStart = Math.max(0, Math.min(input.value.length, target.lineStart));
            if (document.body.classList.contains('source-collapsed')) {
                setSourceVisible(true, true);
            }
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            try {
                input.focus({ preventScroll: true });
            } catch (err) {
                input.focus();
            }
            input.setSelectionRange(lineStart, lineStart);
            input.scrollLeft = 0;
            const item = { offset: lineStart };
            try {
                measureSourceItemOffsets(input.value, [item]);
            } catch (err) {
                // Keep focus even if measurement fails.
            }
            if (typeof item.y === 'number' && Number.isFinite(item.y)) {
                input.scrollTop = Math.max(0, item.y - 8);
            }
            showAppStatus('Source line ' + target.lineNumber);
        }

        output.addEventListener('contextmenu', async event => {
            if (window.FlashcardsAndroid) return;
            hideSourceFindMenu();
            const target = event.target;
            if (!target || !target.closest) return;
            if (target.closest('#toc-pane, .token, .math-ph, mjx-container, a, img, input, textarea, select, button')) {
                return;
            }
            if (!preview.children.length) return;
            event.preventDefault();

            if (previewDirty) {
                try {
                    await queueRender();
                } catch (err) {
                    return;
                }
            }

            const map = ensureBlockSourceMap();
            if (!map || !map.blocks.length) return;
            const block = nearestRenderedBlock(event.clientY);
            if (!block) return;
            const token = nearestBlockToken(block, event.clientY, event.clientX, map);
            const lineStart = token && token.__sourceLineStart != null
                ? token.__sourceLineStart
                : block.__sourceLineStart;
            const lineEnd = sourceLineEnd(map.source, map.lineStarts, lineStart);
            const lineNumber = sourceLineNumber(map.lineStarts, lineStart);
            const lineText = map.source.slice(lineStart, lineEnd).replace(/\r$/, '');
            showSourceFindMenu(event.clientX, event.clientY, {
                lineStart,
                lineEnd,
                lineNumber,
                lineText
            });
        });

        sourceFindMenu.addEventListener('click', async event => {
            const button = event.target.closest('button[data-action]');
            if (!button) return;
            const action = button.dataset.action;
            const target = sourceFindTarget;

            if (action === 'sync') {
                setSyncScroll(!syncScroll, true);
                hideSourceFindMenu();
                return;
            }
            if (action === 'toggle-source') {
                setSourceVisible(!sourceVisible, true);
                hideSourceFindMenu();
                return;
            }
            if (!target) {
                hideSourceFindMenu();
                return;
            }
            hideSourceFindMenu();

            if (action === 'find') {
                await findInSource(target);
            } else if (action === 'copy') {
                const copied = await copyLineToClipboard(target.lineText);
                showAppStatus(copied
                    ? 'Copied source line ' + target.lineNumber
                    : 'Could not copy source line');
            }
        });

        document.addEventListener('pointerdown', event => {
            if (sourceFindMenu.hidden) return;
            if (sourceFindMenu.contains(event.target)) return;
            hideSourceFindMenu();
        }, true);

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !sourceFindMenu.hidden) {
                event.preventDefault();
                hideSourceFindMenu();
            }
        }, true);

        window.addEventListener('resize', hideSourceFindMenu);

        function setActiveSourceToc(index) {
            sourceTocLinks.forEach((link, i) => {
                const active = i === index;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });

            const link = sourceTocLinks[index];
            if (!link || sourceTocPane.hidden || inputPane.classList.contains('source-toc-collapsed')) return;
            const linkRect = link.getBoundingClientRect();
            const paneRect = sourceTocPane.getBoundingClientRect();
            const pad = 6;
            if (linkRect.top < paneRect.top + pad) {
                sourceTocPane.scrollTop -= paneRect.top + pad - linkRect.top;
            } else if (linkRect.bottom > paneRect.bottom - pad) {
                sourceTocPane.scrollTop += linkRect.bottom - paneRect.bottom + pad;
            }
        }

        function updateSourceTocActive() {
            if (!sourceTocHeadings.length) return;
            const scrollTop = input.scrollTop;
            let active = 0;
            for (let i = 0; i < sourceTocHeadings.length; i++) {
                if (sourceTocHeadings[i].y - 8 <= scrollTop) active = i;
                else break;
            }
            setActiveSourceToc(active);
        }

        function scheduleSourceTocActive() {
            updateSourceTocActive();
        }

        function scrollSourceToHeading(heading) {
            const index = sourceTocHeadings.indexOf(heading);
            if (index !== -1) setActiveSourceToc(index);
            input.scrollTop = Math.max(0, heading.y - 4);
        }

        function applySourceTocVisibility(visible, persist = true) {
            if (!sourceTocHeadings.length) {
                sourceTocVisible = false;
                sourceTocPane.hidden = true;
                sourceTocPane.classList.add('is-empty');
                inputPane.classList.add('source-toc-collapsed');
                btnSourceToc.setAttribute('aria-expanded', 'false');
                return;
            }

            sourceTocVisible = visible;
            if (persist) storeFlag(SOURCE_TOC_PREF_KEY, visible, 'open', 'closed');
            inputPane.classList.toggle('source-toc-collapsed', !visible);
            sourceTocPane.hidden = false;
            sourceTocPane.classList.remove('is-empty');
            btnSourceToc.setAttribute('aria-expanded', String(visible));
            if (visible) updateSourceTocActive();
        }

        function buildSourceToc() {
            const text = input.value;
            const headings = scanSourceHeadings(text);
            sourceTocHeadings = headings;
            sourceTocLinks = [];
            sourceTocNav.replaceChildren();

            const fragment = document.createDocumentFragment();
            headings.forEach(heading => {
                const label = markdownHeadingLabel(heading.text);
                if (!label) return;
                const level = Math.min(4, Math.max(1, heading.level));
                const link = document.createElement('a');
                link.className = 'source-toc-link source-toc-level-' + level;
                link.href = '#';
                link.textContent = label;
                link.title = label;
                link.addEventListener('click', event => {
                    event.preventDefault();
                    scrollSourceToHeading(heading);
                });
                fragment.appendChild(link);
                sourceTocLinks.push(link);
            });
            sourceTocNav.appendChild(fragment);

            try {
                measureSourceHeadingOffsets(text, headings);
            } catch (err) {
                console.warn('Source outline measurement failed:', err);
                headings.forEach(heading => { heading.y = 0; });
            }

            const empty = !sourceTocLinks.length;
            sourceTocPane.classList.toggle('is-empty', empty);
            btnSourceToc.disabled = empty;

            if (empty) {
                applySourceTocVisibility(false, false);
            } else {
                applySourceTocVisibility(sourceTocVisible, false);
            }
        }

        function setSourceVisible(visible, persist = true) {
            if (!visible && window.FlashcardsAndroid && syncScroll && sourceVisible) {
                try {
                    syncPreviewFromSource();
                } catch (err) {
                    // Keep the hide action working even if measurement fails.
                }
            }
            // Hiding the source widens the rendered pane, so the document
            // re-wraps; keep the block at the top of the pane in place.
            const anchor = persist ? captureOutputAnchor() : null;
            sourceVisible = visible;
            document.body.classList.toggle('source-collapsed', !visible);
            btnToggleSource.setAttribute('aria-expanded', String(visible));
            if (anchor) {
                restoreOutputAnchor(anchor);
                if (tocVisible) updateTocActive();
            }
            if (persist) storeFlag(SOURCE_VISIBLE_KEY, visible, 'visible', 'hidden');
            updateSyncUI();
            if (visible) {
                requestAnimationFrame(() => {
                    try {
                        measureSourceHeadingOffsets(input.value, sourceTocHeadings);
                    } catch (err) {
                        // ignore measurement failures
                    }
                    invalidateBlockSourceY();
                    if (syncScroll) {
                        const map = ensureBlockSourceMap();
                        if (map && ensureBlockSourceY(map)) syncSourceFromPreview();
                    }
                    updateSourceTocActive();
                });
            }
        }

        function tokenizeDOM(node, list) {
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.nodeValue;
                const words = text.split(/(\s+)/);
                const fragment = document.createDocumentFragment();

                words.forEach(word => {
                    if (word.trim().length > 0) {
                        const span = document.createElement('span');
                        span.className = 'token';
                        span.textContent = word;
                        fragment.appendChild(span);
                        list.push(span);
                    } else {
                        fragment.appendChild(document.createTextNode(word));
                    }
                });
                node.parentNode.replaceChild(fragment, node);

            } else if (node.nodeType === Node.ELEMENT_NODE) {
                const tag = node.tagName.toUpperCase();
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return;
                if (node.id === 'selection-box') return;

                if (node.classList && node.classList.contains('math-ph')) {
                    node.classList.add('token');
                    if (!node.dataset.tokenText) {
                        node.dataset.tokenText = node.textContent.trim();
                    }
                    list.push(node);
                    return;
                }

                // MathJax accessibility copy duplicates the visible equation.
                if (node.classList && node.classList.contains('mjx-assistive-mml')) return;

                Array.from(node.childNodes).forEach(child => tokenizeDOM(child, list));
            }
        }

        // --- 5. Selection and toolbar ---
        output.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            if (e.target.closest('#toc-pane')) return;
            if (previewDirty) {
                clearTimeout(renderTimer);
                renderTimer = null;
                queueRender();
                return;
            }
            const token = e.target.closest('.token');

            if (!token || e.altKey) {
                startBoxSelection(e);
                return;
            }

            e.preventDefault();

            if (e.ctrlKey || e.metaKey) {
                token.classList.toggle('selected');
                lastClickedToken = token;
            } else if (e.shiftKey && lastClickedToken) {
                clearSelection();
                let startIdx = tokens.indexOf(lastClickedToken);
                let endIdx = tokens.indexOf(token);
                if (startIdx > endIdx) [startIdx, endIdx] = [endIdx, startIdx];
                for (let i = startIdx; i <= endIdx; i++) {
                    tokens[i].classList.add('selected');
                }
            } else {
                clearSelection();
                setTokensHidden([token], !token.classList.contains('hidden'));
                lastClickedToken = token;
            }
        });

        preview.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link) e.preventDefault();
        });
        preview.addEventListener('dragstart', (e) => e.preventDefault());

        let isBoxSelecting = false;
        let startX, startY;

        function startBoxSelection(e) {
            e.preventDefault();
            isBoxSelecting = true;
            const rect = output.getBoundingClientRect();

            startX = e.clientX - rect.left + output.scrollLeft;
            startY = e.clientY - rect.top + output.scrollTop;

            selectionBox.style.left = startX + 'px';
            selectionBox.style.top = startY + 'px';
            selectionBox.style.width = '0px';
            selectionBox.style.height = '0px';
            selectionBox.style.display = 'block';

            if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                clearSelection();
            }
        }

        output.addEventListener('mousemove', (e) => {
            if (!isBoxSelecting) return;

            const rect = output.getBoundingClientRect();
            const currentX = e.clientX - rect.left + output.scrollLeft;
            const currentY = e.clientY - rect.top + output.scrollTop;

            const width = Math.abs(currentX - startX);
            const height = Math.abs(currentY - startY);
            const left = Math.min(currentX, startX);
            const top = Math.min(currentY, startY);

            selectionBox.style.width = width + 'px';
            selectionBox.style.height = height + 'px';
            selectionBox.style.left = left + 'px';
            selectionBox.style.top = top + 'px';

            const boxRect = selectionBox.getBoundingClientRect();
            tokens.forEach(token => {
                const tokenRect = token.getBoundingClientRect();
                const intersect = !(
                    tokenRect.right < boxRect.left ||
                    tokenRect.left > boxRect.right ||
                    tokenRect.bottom < boxRect.top ||
                    tokenRect.top > boxRect.bottom
                );

                if (intersect) {
                    token.classList.add('selected');
                } else if (!e.ctrlKey && !e.metaKey) {
                    token.classList.remove('selected');
                }
            });
        });

        window.addEventListener('mouseup', () => {
            if (isBoxSelecting) {
                isBoxSelecting = false;
                selectionBox.style.display = 'none';
            }
        });

        function clearSelection() {
            tokens.forEach(t => t.classList.remove('selected'));
        }

        function applyAction(action) {
            if (previewDirty) {
                clearTimeout(renderTimer);
                renderTimer = null;
                queueRender();
                return;
            }
            const selected = tokens.filter(token => token.classList.contains('selected'));
            setTokensHidden(selected, action === 'hide');
            clearSelection();
        }

        document.getElementById('btn-hide').addEventListener('click', () => applyAction('hide'));
        document.getElementById('btn-reveal').addEventListener('click', () => applyAction('reveal'));
        document.getElementById('btn-clear').addEventListener('click', clearSelection);
        btnToc.addEventListener('click', () => {
            if (!tocHeadings.length) return;
            applyTocVisibility(!tocVisible, true);
        });
        output.addEventListener('scroll', scheduleTocActive);
        output.addEventListener('scroll', () => {
            hideSourceFindMenu();
            if (syncScroll && sourceVisible && !previewDirty) scheduleSourceSync();
        });

        btnSourceToc.addEventListener('click', () => {
            if (!sourceTocHeadings.length) return;
            applySourceTocVisibility(!sourceTocVisible, true);
        });
        btnToggleSource.addEventListener('click', () => {
            setSourceVisible(!sourceVisible, true);
        });
        chkSyncScroll.addEventListener('change', () => {
            setSyncScroll(chkSyncScroll.checked, true);
        });
        input.addEventListener('scroll', () => {
            scheduleSourceTocActive();
            hideSourceFindMenu();
        });

        // Editable document name: commit on Enter/blur, revert on Escape.
        fileNameLabel.addEventListener('focus', () => {
            lastFileName = currentFileName;
            fileNameLabel.select();
        });
        fileNameLabel.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                setFileName(fileNameLabel.value);
                fileNameLabel.blur();
            } else if (event.key === 'Escape') {
                event.preventDefault();
                fileNameLabel.value = lastFileName;
                fileNameLabel.blur();
            }
        });
        fileNameLabel.addEventListener('blur', () => {
            setFileName(fileNameLabel.value);
        });

        let sourceResizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(sourceResizeTimer);
            sourceResizeTimer = setTimeout(() => {
                invalidateBlockSourceY();
                if (syncScroll && sourceVisible) scheduleSourceSync();
                if (!sourceTocHeadings.length) return;
                try {
                    measureSourceHeadingOffsets(input.value, sourceTocHeadings);
                } catch (err) {
                    // ignore measurement failures
                }
                updateSourceTocActive();
            }, 200);
        });

        // MathJax binds "h" while an expression is focused to its a11y help
        // dialog. Intercept the key in the capture phase and stop it there, so
        // the app's Hide shortcut wins and MathJax never opens the dialog.
        // stopImmediatePropagation (rather than stopPropagation) is needed
        // because MathJax also listens on window itself.
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
            if (e.key.toLowerCase() !== 'h') return;
            if (!e.target.closest || !e.target.closest('mjx-container')) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            applyAction('hide');
        }, true);

        window.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
            if (e.key.toLowerCase() === 'h') applyAction('hide');
            if (e.key.toLowerCase() === 'r') applyAction('reveal');
            if (e.key === 'Escape') clearSelection();
        });

        // --- 6. Auto-save ---
        function buildDocPayload() {
            return {
                version: 1,
                text: input.value,
                hiddenRanges: hiddenRanges.map(range => ({ start: range.start, end: range.end })),
                savedAt: Date.now()
            };
        }

        function writeAutoSave() {
            if (!autosaveReady || !autosaveAvailable) return;
            if (previewDirty) return;
            if (!activeSessionId || !sessionEntry(activeSessionId)) return;
            try {
                writeSessionDoc(activeSessionId, input.value, hiddenRanges);
                updateActiveMeta();
                setAutoSaveStatus('Saved ' + formatSavedTime(Date.now()));
            } catch (err) {
                console.warn('Could not write autosave:', err);
                autosaveAvailable = false;
                setAutoSaveStatus('Save failed');
            }
        }

        function scheduleAutoSave() {
            if (!autosaveReady || !autosaveAvailable) return;
            if (autoSaveTimer) clearTimeout(autoSaveTimer);
            setAutoSaveStatus('Saving…');
            autoSaveTimer = setTimeout(() => {
                autoSaveTimer = null;
                writeAutoSave();
            }, 500);
        }

        function flushAutoSave() {
            if (autoSaveTimer) {
                clearTimeout(autoSaveTimer);
                autoSaveTimer = null;
            }
            writeAutoSave();
        }

        // Render any pending edit, then persist the active session so a switch
        // can never drop the last keystrokes.
        async function persistActiveSession() {
            clearTimeout(renderTimer);
            renderTimer = null;
            if (previewDirty) {
                try {
                    await queueRender();
                } catch (err) {
                    console.warn('Render before save failed:', err);
                }
            }
            await renderQueue;
            flushAutoSave();
        }

        // --- 7. Files and sessions ---
        async function downloadFile(filename, content, mime) {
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
        }

        function baseName(name) {
            const base = (name || 'flashcards').replace(/\.[^.]+$/, '');
            return base || 'flashcards';
        }

        function promptFileName(defaultBase, extension) {
            const suggested = (defaultBase || 'flashcards') + extension;
            const answer = window.prompt('File name', suggested);
            if (answer === null) return null;

            let name = String(answer).trim();
            if (!name) name = suggested;
            name = name.replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_').replace(/\s+/g, ' ').trim();
            if (!name) name = suggested;
            name = name.replace(/\.(md|markdown|txt|text|zip|json)$/i, '');
            name += extension;
            return name;
        }

        function buildSessionPayload() {
            return {
                version: 1,
                app: 'mathjax',
                file: currentFileName,
                savedAt: Date.now(),
                text: input.value,
                hiddenRanges: hiddenRanges.map(range => ({ start: range.start, end: range.end }))
            };
        }

        function resetHiddenState() {
            hiddenRanges = [];
            tokenText = '';
            previewDirty = false;
            clearSelection();
            lastClickedToken = null;
        }

        async function addImportedSession(name, text, ranges, sourceLabel) {
            const id = createSession({
                name: uniqueSessionName(name || 'Imported.md'),
                text,
                hiddenRanges: ranges || []
            });
            const ok = await openSession(id, { silent: true });
            const restored = tokens.filter(token => token.classList.contains('hidden')).length;
            const expected = (ranges || []).length ? restored : 0;
            refreshSessionButton();
            if (sessionDialog && sessionDialog.open) renderSessionList();
            return { ok, restored, expected, source: sourceLabel, id };
        }

        async function importSessionObject(data, fileName, sourceLabel) {
            if (!data || typeof data.text !== 'string') {
                throw new Error('Not a valid session.');
            }
            if (data.app && data.app !== 'mathjax') {
                throw new Error('This session belongs to a different flashcard app.');
            }
            return addImportedSession(fileName, data.text, data.hiddenRanges, sourceLabel);
        }

        async function importTextFile(file) {
            const text = await file.text();
            const info = await addImportedSession(file.name, text, [], 'text');
            showAppStatus('Imported ' + file.name + (info.ok ? '.' : ' (renderer error; raw source shown).'));
        }

        async function importSessionJson(file) {
            const data = JSON.parse(await file.text());
            const info = await importSessionObject(data, file.name, 'json');
            showAppStatus('Imported ' + file.name + (info.expected > 0
                ? ' — restored ' + info.restored + ' of ' + info.expected + ' hidden mark(s)'
                : '') + '.');
            scheduleAutoSave();
        }

        async function importZipFile(file) {
            const fflate = await ensureFflate();
            const files = fflate.unzipSync(new Uint8Array(await file.arrayBuffer()));
            const names = Object.keys(files);

            let session = null;
            const sessionName = names.find(name => name.toLowerCase() === 'session.json');
            if (sessionName) {
                try {
                    session = JSON.parse(fflate.strFromU8(files[sessionName]));
                } catch (err) {
                    console.warn('Could not parse session.json from ZIP.', err);
                }
            }

            let documentName = names.find(name => /\.(md|markdown)$/i.test(name));
            if (!documentName) documentName = names.find(name => /\.(txt|text)$/i.test(name));

            let text = null;
            if (documentName) text = fflate.strFromU8(files[documentName]);
            else if (session && typeof session.text === 'string') text = session.text;

            if (text === null) {
                throw new Error('No Markdown/text document or session text found in the ZIP.');
            }

            const data = {
                text,
                hiddenRanges: session ? session.hiddenRanges : undefined
            };
            const info = await importSessionObject(data, file.name, 'zip');
            showAppStatus('Imported ' + file.name + (info.expected > 0
                ? ' — restored ' + info.restored + ' of ' + info.expected + ' hidden mark(s)'
                : '') + '.');
            scheduleAutoSave();
        }

        document.getElementById('btn-import').addEventListener('click', () => docFileInput.click());

        docFileInput.addEventListener('change', async () => {
            const file = docFileInput.files && docFileInput.files[0];
            docFileInput.value = '';
            if (!file) return;

            const lower = file.name.toLowerCase();
            showAppStatus('Importing ' + file.name + '…');
            try {
                if (lower.endsWith('.zip')) {
                    await importZipFile(file);
                } else if (lower.endsWith('.json')) {
                    await importSessionJson(file);
                } else {
                    await importTextFile(file);
                }
            } catch (err) {
                console.error('Import error:', err);
                showAppStatus('Import failed: ' + (err && err.message ? err.message : err));
            }
        });

        document.getElementById('btn-export').addEventListener('click', () => {
            const name = promptFileName(baseName(currentFileName), '.md');
            if (!name) return;
            downloadFile(name, input.value, 'text/markdown;charset=utf-8');
            showAppStatus('Exported .md.');
        });

        document.getElementById('btn-export-session').addEventListener('click', async () => {
            const name = promptFileName(baseName(currentFileName), '.zip');
            if (!name) return;

            showAppStatus('Preparing session ZIP…');
            try {
                await renderQueue;
                if (previewDirty) {
                    clearTimeout(renderTimer);
                    renderTimer = null;
                    await queueRender();
                }
                const fflate = await ensureFflate();
                const session = buildSessionPayload();
                const zipped = fflate.zipSync({
                    'document.md': fflate.strToU8(input.value),
                    'session.json': fflate.strToU8(JSON.stringify(session, null, 2))
                }, { level: 6 });
                downloadBlob(new Blob([zipped], { type: 'application/zip' }), name);
                showAppStatus('Exported session ZIP.');
                writeAutoSave();
            } catch (err) {
                console.error('Session ZIP export error:', err);
                showAppStatus('Session export failed: ' + (err && err.message ? err.message : err));
            }
        });

        // --- 8. Session menu ---
        function formatRelativeTime(timestamp) {
            if (!timestamp) return 'never';
            const minutes = Math.round((Date.now() - timestamp) / 60000);
            if (minutes < 1) return 'just now';
            if (minutes < 60) return minutes + ' min ago';
            const hours = Math.round(minutes / 60);
            if (hours < 24) return hours + ' h ago';
            const days = Math.round(hours / 24);
            if (days < 30) return days + ' d ago';
            try {
                return new Date(timestamp).toLocaleDateString();
            } catch (err) {
                return '';
            }
        }

        function storageUsageText() {
            let bytes = 0;
            try {
                for (let i = 0; i < Store.length; i++) {
                    const key = Store.key(i);
                    if (!key || key.indexOf('flashcards-mathjax.') !== 0) continue;
                    bytes += (key.length + (Store.getItem(key) || '').length) * 2;
                }
            } catch (err) {
                return 'Storage unavailable';
            }
            return Math.max(1, Math.round(bytes / 1024)) + ' KB stored';
        }

        function filteredSessions() {
            if (!library) return [];
            const query = menuQuery.trim().toLowerCase();
            let list = library.sessions.slice();
            if (query) {
                list = list.filter(session =>
                    session.name.toLowerCase().indexOf(query) !== -1 ||
                    (session.snippet || '').toLowerCase().indexOf(query) !== -1);
            }
            list.sort(menuSort === 'name'
                ? (a, b) => a.name.localeCompare(b.name)
                : (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
            return list;
        }

        function sessionActionButton(label, className, handler) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = label;
            if (className) button.className = className;
            button.addEventListener('click', event => {
                event.stopPropagation();
                handler();
            });
            return button;
        }

        function startRenameSession(row, session) {
            const openButton = row.querySelector('.session-open');
            if (!openButton) return;
            const renameInput = document.createElement('input');
            renameInput.className = 'session-rename-input';
            renameInput.value = session.name;
            renameInput.spellcheck = false;
            openButton.replaceWith(renameInput);
            renameInput.focus();
            renameInput.select();

            let finished = false;
            const finish = save => {
                if (finished) return;
                finished = true;
                if (save) renameSession(session.id, renameInput.value);
                else renderSessionList();
            };
            renameInput.addEventListener('keydown', event => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    finish(true);
                } else if (event.key === 'Escape') {
                    event.preventDefault();
                    finish(false);
                }
            });
            renameInput.addEventListener('blur', () => finish(true));
        }

        function renderSessionList() {
            if (!library) return;
            const list = filteredSessions();
            sessionList.replaceChildren();
            const count = document.getElementById('session-dialog-count');
            if (count) count.textContent = '(' + library.sessions.length + ')';
            sessionEmpty.hidden = list.length > 0;

            list.forEach(session => {
                const row = document.createElement('li');
                row.className = 'session-row' + (session.id === activeSessionId ? ' active' : '');
                row.dataset.sessionId = session.id;

                const open = document.createElement('button');
                open.type = 'button';
                open.className = 'session-open';
                open.title = 'Open ' + session.name;

                const name = document.createElement('span');
                name.className = 'session-name';
                name.textContent = session.name;

                const meta = document.createElement('span');
                meta.className = 'session-meta';
                meta.textContent = formatRelativeTime(session.updatedAt) + ' · ' +
                    (session.words || 0) + ' words · ' +
                    (session.maths || 0) + ' equations · ' +
                    (session.hidden || 0) + ' hidden';

                const snippet = document.createElement('span');
                snippet.className = 'session-snippet';
                snippet.textContent = session.snippet || 'Empty document';

                open.append(name, meta, snippet);
                open.addEventListener('click', async () => {
                    if (session.id === activeSessionId) {
                        closeSessionMenu();
                        return;
                    }
                    closeSessionMenu();
                    await openSession(session.id);
                    renderSessionList();
                });

                const actions = document.createElement('div');
                actions.className = 'session-actions';
                actions.append(
                    sessionActionButton('QR', '', () => openSessionQr(session.id)),
                    sessionActionButton('Sound', '', () => openSessionSound(session.id)),
                    sessionActionButton('Rename', '', () => startRenameSession(row, session)),
                    sessionActionButton('Duplicate', '', () => duplicateSession(session.id)),
                    sessionActionButton('Delete', 'danger', () => deleteSession(session.id))
                );

                row.append(open, actions);
                sessionList.appendChild(row);
            });

            if (sessionStorageLabel) sessionStorageLabel.textContent = storageUsageText();
            const activeRow = sessionList.querySelector('.session-row.active');
            if (activeRow) activeRow.scrollIntoView({ block: 'nearest' });
        }

        function openSessionMenu() {
            if (!sessionDialog || !library) return;
            sessionSearch.value = menuQuery;
            sessionSort.value = menuSort;
            renderSessionList();
            if (!sessionDialog.open) sessionDialog.showModal();
            sessionSearch.focus();
            sessionSearch.select();
        }

        function closeSessionMenu() {
            if (sessionDialog && sessionDialog.open) sessionDialog.close();
        }

        async function createAndOpenSession(name, text) {
            const id = createSession({ name: uniqueSessionName(name), text, hiddenRanges: [] });
            await openSession(id, { silent: true });
            closeSessionMenu();
            refreshSessionButton();
            if (sessionDialog && sessionDialog.open) renderSessionList();
            showAppStatus('Created ' + (sessionEntry(id) || { name }).name + '.');
        }

        document.getElementById('btn-sessions').addEventListener('click', openSessionMenu);
        document.getElementById('btn-close-sessions').addEventListener('click', closeSessionMenu);
        document.getElementById('btn-session-import').addEventListener('click', () => docFileInput.click());
        document.getElementById('btn-new-blank').addEventListener('click', () => createAndOpenSession('Untitled.md', ''));
        document.getElementById('btn-new-tutorial').addEventListener('click', () => createAndOpenSession(TUTORIAL_FILE, TUTORIAL_MARKDOWN));

        sessionSearch.addEventListener('input', () => {
            menuQuery = sessionSearch.value;
            renderSessionList();
        });
        sessionSort.addEventListener('change', () => {
            menuSort = sessionSort.value;
            renderSessionList();
        });
        sessionDialog.addEventListener('keydown', event => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
            const buttons = Array.from(sessionDialog.querySelectorAll('.session-open'));
            if (!buttons.length) return;
            event.preventDefault();
            const current = buttons.indexOf(document.activeElement);
            const next = event.key === 'ArrowDown'
                ? Math.min(buttons.length - 1, current + 1)
                : Math.max(0, current - 1);
            buttons[next].focus();
        });
        document.addEventListener('keydown', event => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                openSessionMenu();
            }
        });
        window.addEventListener('storage', event => {
            if (!event.key || (event.key.indexOf(LIBRARY_KEY) !== 0 && event.key.indexOf(DOC_KEY_PREFIX) !== 0)) return;
            if (switchingSession || previewDirty) return;
            const fresh = loadStoredLibrary();
            if (!fresh || !fresh.sessions.some(session => session.id === activeSessionId)) return;
            library = fresh;
            refreshSessionButton();
            if (sessionDialog && sessionDialog.open) renderSessionList();
        });

        // --- 8b. Session transfer QR ---
        let qrDialog = null;
        let qrFrames = [];
        let qrPayload = null;
        let qrFrameIndex = 0;
        let qrTimer = null;
        let qrPlaying = true;
        let qrDelay = 1200;

        async function ensureQrLib() {
            if (!window.qrcode) await loadScript(QRCODE_URL);
            if (typeof window.qrcode !== 'function') throw new Error('QR generator unavailable');
            return window.qrcode;
        }

        function crc32Value(bytes) {
            let crc = 0xFFFFFFFF;
            for (let i = 0; i < bytes.length; i++) {
                crc ^= bytes[i];
                for (let bit = 0; bit < 8; bit++) {
                    crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
                }
            }
            return (crc ^ 0xFFFFFFFF) >>> 0;
        }

        function crc32Hex(bytes) {
            return crc32Value(bytes).toString(16).toUpperCase().padStart(8, '0');
        }

        function bytesToBase64Url(bytes) {
            let binary = '';
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
            }
            return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }

        async function buildQrTransfer(name, text, ranges) {
            const fflate = await ensureFflate();
            await ensureQrLib();
            const payload = {
                version: 1,
                app: 'mathjax',
                file: name,
                savedAt: Date.now(),
                text,
                hiddenRanges: ranges.map(range => ({ start: range.start, end: range.end }))
            };
            const bytes = new TextEncoder().encode(JSON.stringify(payload));
            const packed = fflate.deflateSync(bytes);
            const encoded = bytesToBase64Url(packed);
            const checksum = crc32Hex(packed);
            const chunks = encoded.match(new RegExp('.{1,' + QR_CHUNK_CHARS + '}', 'g')) || [''];
            if (chunks.length > QR_MAX_FRAMES) {
                throw new Error('Session is too large for QR (' + chunks.length + ' frames). Use "Export session (.zip)".');
            }
            const transferId = (Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 6)).toUpperCase();
            const frames = chunks.map((chunk, index) =>
                'FCQR1|' + transferId + '|' + (index + 1) + '|' + chunks.length + '|' + checksum + '|' + chunk);
            return { frames, payload };
        }

        async function openSessionQr(sessionId) {
            try {
                const entry = sessionEntry(sessionId);
                if (!entry) {
                    showAppStatus('That session no longer exists.');
                    return;
                }
                let name = entry.name;
                let text;
                let ranges;
                if (sessionId === activeSessionId) {
                    await persistActiveSession();
                    text = input.value;
                    ranges = hiddenRanges;
                    name = currentFileName;
                } else {
                    const doc = readSessionDoc(sessionId);
                    if (!doc) {
                        showAppStatus('Could not read that session.');
                        return;
                    }
                    text = doc.text;
                    ranges = sanitizeRanges(doc.hiddenRanges || []);
                }
                showAppStatus('Preparing QR for ' + name + '…');
                const transfer = await buildQrTransfer(name, text, ranges);
                openQrDialog(transfer, name);
                showAppStatus('');
            } catch (err) {
                console.error('QR export failed:', err);
                showAppStatus('QR export failed: ' + (err && err.message ? err.message : err));
            }
        }

        function openActiveSessionQr() {
            if (!activeSessionId) {
                showAppStatus('Open a session first.');
                return;
            }
            openSessionQr(activeSessionId);
        }

        function ensureQrDialog() {
            if (qrDialog) return qrDialog;
            qrDialog = document.createElement('dialog');
            qrDialog.id = 'qr-dialog';
            qrDialog.setAttribute('aria-labelledby', 'qr-dialog-title');
            qrDialog.innerHTML =
                '<div class="qr-dialog-inner">' +
                    '<header class="qr-header">' +
                        '<h2 id="qr-dialog-title">Session QR</h2>' +
                        '<button type="button" id="qr-max" title="Enlarge the QR code">Bigger</button>' +
                        '<button type="button" id="qr-close" title="Close (Esc)">Close</button>' +
                    '</header>' +
                    '<div class="qr-body">' +
                        '<canvas id="qr-canvas" width="1024" height="1024" aria-label="QR code"></canvas>' +
                        '<div class="qr-meta">' +
                            '<div id="qr-title"></div>' +
                            '<div id="qr-status" role="status" aria-live="polite"></div>' +
                            '<div class="qr-controls">' +
                                '<button type="button" id="qr-prev">Prev</button>' +
                                '<button type="button" id="qr-toggle">Pause</button>' +
                                '<button type="button" id="qr-next">Next</button>' +
                                '<label>Speed <select id="qr-speed">' +
                                    '<option value="800">Fast</option>' +
                                    '<option value="1200" selected>Normal</option>' +
                                    '<option value="2000">Slow</option>' +
                                '</select></label>' +
                                '<button type="button" id="qr-save-json">Save JSON</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<p class="qr-hint">Scan with the Android app: Sessions → Scan QR. The code cycles through every frame; keep the phone steady.</p>' +
                '</div>';
            document.body.appendChild(qrDialog);
            document.getElementById('qr-close').addEventListener('click', () => qrDialog.close());
            document.getElementById('qr-max').addEventListener('click', () => {
                const maximized = qrDialog.classList.toggle('qr-maximized');
                document.getElementById('qr-max').textContent = maximized ? 'Normal' : 'Bigger';
            });
            document.getElementById('qr-prev').addEventListener('click', () => {
                qrPlaying = false;
                qrFrameIndex = (qrFrameIndex - 1 + qrFrames.length) % qrFrames.length;
                drawQrFrame();
                scheduleQrFrame();
            });
            document.getElementById('qr-next').addEventListener('click', () => {
                qrPlaying = false;
                qrFrameIndex = (qrFrameIndex + 1) % qrFrames.length;
                drawQrFrame();
                scheduleQrFrame();
            });
            document.getElementById('qr-toggle').addEventListener('click', () => {
                qrPlaying = !qrPlaying;
                drawQrFrame();
                scheduleQrFrame();
            });
            document.getElementById('qr-speed').addEventListener('change', event => {
                qrDelay = Number(event.target.value) || 1200;
                qrPlaying = true;
                drawQrFrame();
                scheduleQrFrame();
            });
            document.getElementById('qr-save-json').addEventListener('click', () => {
                if (!qrPayload) return;
                const base = baseName(qrPayload.file || 'session');
                downloadFile(base + '.session.json', JSON.stringify(qrPayload, null, 2), 'application/json');
            });
            qrDialog.addEventListener('close', () => {
                clearTimeout(qrTimer);
                qrTimer = null;
            });
            return qrDialog;
        }

        function drawQrFrame() {
            if (!qrDialog || !qrFrames.length) return;
            const canvas = document.getElementById('qr-canvas');
            const status = document.getElementById('qr-status');
            const frame = qrFrames[qrFrameIndex];
            try {
                const qr = window.qrcode(0, 'M');
                qr.addData(frame, 'Byte');
                qr.make();
                const modules = qr.getModuleCount();
                const quiet = 4;
                const size = 1024;
                const cell = Math.max(1, Math.floor(size / (modules + quiet * 2)));
                const drawn = cell * (modules + quiet * 2);
                const offset = Math.floor((size - drawn) / 2);
                canvas.width = size;
                canvas.height = size;
                const context = canvas.getContext('2d');
                context.fillStyle = '#fff';
                context.fillRect(0, 0, size, size);
                context.fillStyle = '#000';
                for (let row = 0; row < modules; row++) {
                    for (let col = 0; col < modules; col++) {
                        if (qr.isDark(row, col)) {
                            context.fillRect(offset + (col + quiet) * cell, offset + (row + quiet) * cell, cell, cell);
                        }
                    }
                }
                canvas.__frames = qrFrames;
                canvas.__frameIndex = qrFrameIndex;
                canvas.setAttribute('aria-label', 'QR frame ' + (qrFrameIndex + 1) + ' of ' + qrFrames.length);
                status.textContent = 'Frame ' + (qrFrameIndex + 1) + ' / ' + qrFrames.length +
                    ' · ' + (qrDelay / 1000).toFixed(1) + ' s each';
                const toggle = document.getElementById('qr-toggle');
                if (toggle) toggle.textContent = qrPlaying ? 'Pause' : 'Play';
            } catch (err) {
                console.error('QR render failed:', err);
                status.textContent = 'Could not render QR: ' + (err && err.message ? err.message : err);
            }
        }

        function scheduleQrFrame() {
            clearTimeout(qrTimer);
            qrTimer = null;
            if (!qrDialog || !qrDialog.open || !qrPlaying || qrFrames.length < 2) return;
            qrTimer = setTimeout(() => {
                qrFrameIndex = (qrFrameIndex + 1) % qrFrames.length;
                drawQrFrame();
                scheduleQrFrame();
            }, qrDelay);
        }

        function openQrDialog(transfer, sessionName) {
            const dialog = ensureQrDialog();
            qrFrames = transfer.frames || [];
            qrPayload = transfer.payload || null;
            qrFrameIndex = 0;
            qrPlaying = qrFrames.length > 1;
            dialog.classList.remove('qr-maximized');
            document.getElementById('qr-max').textContent = 'Bigger';
            document.getElementById('qr-title').textContent = sessionName || (qrPayload && qrPayload.file) || 'Session';
            const single = qrFrames.length <= 1;
            ['qr-prev', 'qr-next', 'qr-toggle'].forEach(id => {
                document.getElementById(id).hidden = single;
            });
            const speedLabel = document.getElementById('qr-speed').closest('label');
            if (speedLabel) speedLabel.hidden = single;
            document.getElementById('qr-save-json').hidden = !qrPayload;
            drawQrFrame();
            if (!dialog.open) dialog.showModal();
            scheduleQrFrame();
        }

        // --- 8c. Experimental near-ultrasonic transfer ---
        let soundDialog = null;
        let soundTransfer = null;
        let soundBand = 'ultrasonic';
        let soundContext = null;
        let soundSource = null;
        let soundTimer = null;
        let soundPlaying = false;

        function soundBitStream(bytes) {
            const bits = [];
            const push = (value, count) => {
                for (let i = count - 1; i >= 0; i--) bits.push((value >>> i) & 1);
            };
            push(SOUND_SYNC, 12);
            push(bytes.length, 16);
            for (let i = 0; i < bytes.length; i++) push(bytes[i], 8);
            push(crc32Value(bytes), 32);
            while (bits.length % 3 !== 0) bits.push(0);
            return bits;
        }

        function soundSymbolsFromBytes(bytes) {
            const bits = soundBitStream(bytes);
            const symbols = SOUND_PREAMBLE.slice();
            for (let i = 0; i < bits.length; i += 3) {
                symbols.push((bits[i] << 2) | (bits[i + 1] << 1) | bits[i + 2]);
            }
            return symbols;
        }

        async function buildSoundTransfer(name, text, ranges) {
            const fflate = await ensureFflate();
            const payload = {
                version: 1,
                app: 'mathjax',
                file: name,
                savedAt: Date.now(),
                text,
                hiddenRanges: ranges.map(range => ({ start: range.start, end: range.end }))
            };
            const compressed = fflate.deflateSync(new TextEncoder().encode(JSON.stringify(payload)));
            if (compressed.length > SOUND_MAX_BYTES) {
                throw new Error('Session is too large for sound (' + compressed.length +
                    ' > ' + SOUND_MAX_BYTES + ' compressed bytes). Use QR or Export session (.zip).');
            }
            return {
                payload,
                compressed,
                symbols: soundSymbolsFromBytes(compressed),
                bytes: compressed.length
            };
        }

        function buildSoundPcmAtRate(symbols, band, sampleRate) {
            const tones = (SOUND_BANDS[band] || SOUND_BANDS.ultrasonic).tones;
            const symbolSamples = Math.round(0.0025 * sampleRate);
            const lead = Math.round(0.03 * sampleRate);
            const tail = Math.round(0.06 * sampleRate);
            const pcm = new Float32Array(lead + symbols.length * symbolSamples + tail);
            const twoPi = Math.PI * 2;
            let phase = 0;
            for (let k = 0; k < symbols.length; k++) {
                const frequency = tones[symbols[k] & 7];
                const increment = twoPi * frequency / sampleRate;
                const offset = lead + k * symbolSamples;
                for (let i = 0; i < symbolSamples; i++) {
                    pcm[offset + i] = 0.35 * Math.sin(phase);
                    phase += increment;
                    if (phase >= twoPi) phase -= twoPi;
                }
            }
            const fade = Math.round(0.01 * sampleRate);
            for (let i = 0; i < fade; i++) {
                const gain = i / fade;
                pcm[lead + i] *= gain;
                pcm[lead + symbols.length * symbolSamples - 1 - i] *= gain;
            }
            return pcm;
        }

        function buildSoundPcm(symbols, band) {
            return buildSoundPcmAtRate(symbols, band, SOUND_SAMPLE_RATE);
        }

        function soundDurationSeconds(transfer, band) {
            const pcm = buildSoundPcm(transfer.symbols, band);
            return pcm.length / SOUND_SAMPLE_RATE;
        }

        async function openSessionSound(sessionId) {
            try {
                const entry = sessionEntry(sessionId);
                if (!entry) {
                    showAppStatus('That session no longer exists.');
                    return;
                }
                let name = entry.name;
                let text;
                let ranges;
                if (sessionId === activeSessionId) {
                    await persistActiveSession();
                    text = input.value;
                    ranges = hiddenRanges;
                    name = currentFileName;
                } else {
                    const doc = readSessionDoc(sessionId);
                    if (!doc) {
                        showAppStatus('Could not read that session.');
                        return;
                    }
                    text = doc.text;
                    ranges = sanitizeRanges(doc.hiddenRanges || []);
                }
                showAppStatus('Preparing sound transfer…');
                const transfer = await buildSoundTransfer(name, text, ranges);
                openSoundDialog(transfer, name);
                showAppStatus('');
            } catch (err) {
                console.error('Sound transfer failed:', err);
                showAppStatus('Sound transfer failed: ' + (err && err.message ? err.message : err));
            }
        }

        function setSoundStatus(kind, message) {
            if (!soundDialog) return;
            const status = document.getElementById('sound-status');
            if (!status) return;
            if (kind === 'playing') {
                status.innerHTML = '<span class="sound-pulse playing"></span>' + message;
            } else {
                status.textContent = message;
            }
        }

        function updateSoundButtons() {
            if (!soundDialog) return;
            const play = document.getElementById('sound-play');
            const stop = document.getElementById('sound-stop');
            if (play) play.disabled = soundPlaying;
            if (stop) stop.disabled = !soundPlaying;
        }

        function stopSoundPlayback() {
            soundPlaying = false;
            if (soundTimer) {
                clearTimeout(soundTimer);
                soundTimer = null;
            }
            if (soundSource) {
                try { soundSource.stop(); } catch (err) { /* already stopped */ }
                try { soundSource.disconnect(); } catch (err) { /* already disconnected */ }
                soundSource = null;
            }
            if (soundContext) {
                try { soundContext.close(); } catch (err) { /* already closed */ }
                soundContext = null;
            }
            updateSoundButtons();
        }

        async function startSoundPlayback() {
            if (!soundTransfer) return;
            stopSoundPlayback();
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) {
                setSoundStatus('error', 'Web Audio is not available in this browser.');
                return;
            }
            try {
                soundContext = new AudioContextClass({ sampleRate: SOUND_SAMPLE_RATE });
                if (soundContext.state === 'suspended') await soundContext.resume();
                // Generate at 48 kHz and let the source node resample for the
                // output device; this keeps every symbol exactly 2.5 ms long.
                const pcm = buildSoundPcm(soundTransfer.symbols, soundBand);
                let buffer;
                try {
                    buffer = new AudioBuffer({
                        numberOfChannels: 1,
                        length: pcm.length,
                        sampleRate: SOUND_SAMPLE_RATE
                    });
                    buffer.copyToChannel(pcm, 0);
                } catch (err) {
                    buffer = soundContext.createBuffer(1, pcm.length, soundContext.sampleRate);
                    buffer.copyToChannel(pcm, 0);
                }
                soundPlaying = true;
                updateSoundButtons();
                setSoundStatus('playing', 'Playing loop — press Stop when the phone confirms.');
                const playOnce = () => {
                    if (!soundPlaying || !soundContext) return;
                    const source = soundContext.createBufferSource();
                    source.buffer = buffer;
                    source.connect(soundContext.destination);
                    source.onended = () => {
                        if (!soundPlaying) return;
                        soundTimer = setTimeout(playOnce, 800);
                    };
                    soundSource = source;
                    source.start();
                };
                playOnce();
            } catch (err) {
                soundPlaying = false;
                updateSoundButtons();
                setSoundStatus('error', 'Could not play audio: ' + (err && err.message ? err.message : err));
            }
        }

        function ensureSoundDialog() {
            if (soundDialog) return soundDialog;
            soundDialog = document.createElement('dialog');
            soundDialog.id = 'sound-dialog';
            soundDialog.setAttribute('aria-labelledby', 'sound-dialog-title');
            soundDialog.innerHTML =
                '<div class="sound-dialog-inner">' +
                    '<header class="sound-header">' +
                        '<h2 id="sound-dialog-title">Sound transfer</h2>' +
                        '<button type="button" id="sound-close" title="Close (Esc)">Close</button>' +
                    '</header>' +
                    '<div class="sound-body">' +
                        '<div id="sound-title" class="sound-title"></div>' +
                        '<div id="sound-meta" class="sound-meta"></div>' +
                        '<div class="sound-band">' +
                            '<label for="sound-band">Frequency band</label>' +
                            '<select id="sound-band">' +
                                '<option value="ultrasonic">Near-ultrasonic (16.8–19.6 kHz)</option>' +
                                '<option value="audible">Audible fallback (1.6–4.4 kHz)</option>' +
                            '</select>' +
                        '</div>' +
                        '<div class="sound-controls">' +
                            '<button type="button" id="sound-play">Play loop</button>' +
                            '<button type="button" id="sound-stop" disabled>Stop</button>' +
                        '</div>' +
                        '<div id="sound-status" class="sound-status"></div>' +
                        '<p class="sound-note">Experimental: keep the receiving phone within about 20 cm and turn its volume up. The loop repeats until you stop it. Near-ultrasonic tones can be inaudible but are still sound; use the audible band if reception fails, and do not use this around pets if that matters.</p>' +
                    '</div>' +
                '</div>';
            document.body.appendChild(soundDialog);

            document.getElementById('sound-close').addEventListener('click', () => soundDialog.close());
            document.getElementById('sound-band').addEventListener('change', event => {
                stopSoundPlayback();
                soundBand = event.target.value;
                updateSoundMeta();
                setSoundStatus('idle', 'Band changed. Press Play loop and retry.');
            });
            document.getElementById('sound-play').addEventListener('click', () => {
                startSoundPlayback();
            });
            document.getElementById('sound-stop').addEventListener('click', () => {
                stopSoundPlayback();
                setSoundStatus('idle', 'Stopped.');
            });
            soundDialog.addEventListener('close', () => {
                stopSoundPlayback();
            });
            return soundDialog;
        }

        function updateSoundMeta() {
            if (!soundTransfer || !soundDialog) return;
            const seconds = soundDurationSeconds(soundTransfer, soundBand);
            document.getElementById('sound-meta').textContent =
                soundTransfer.bytes + ' compressed bytes · ' +
                soundTransfer.symbols.length + ' symbols · ~' +
                seconds.toFixed(1) + ' s per loop';
        }

        function openSoundDialog(transfer, sessionName) {
            const dialog = ensureSoundDialog();
            soundTransfer = transfer;
            soundBand = 'ultrasonic';
            document.getElementById('sound-band').value = soundBand;
            document.getElementById('sound-title').textContent = sessionName || (transfer.payload && transfer.payload.file) || 'Session';
            updateSoundMeta();
            updateSoundButtons();
            setSoundStatus('idle', 'Ready. Press Play loop, then start Listen on the Android app.');
            if (!dialog.open) dialog.showModal();
        }

        // --- 9. Standalone .html fork ---
        function buildForkId() {
            return 'fc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
        }

        async function readAppAsset(path) {
            if (typeof window.__flashcardsReadAsset === 'function') {
                return window.__flashcardsReadAsset(path);
            }
            const response = await fetch(path);
            if (!response.ok) throw new Error('Could not read ' + path + ' (' + response.status + ')');
            return response.text();
        }

        function inlineScriptText(source) {
            // A literal </script> inside an inline script would end the element.
            return String(source).replace(/<\/script/gi, '<\\/script');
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
                    let template = index.replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + css + '\n</style>');
                    template = template.replace('<script src="store.js"></script>', () => '<script>\n' + inlineScriptText(store) + '\n</script>');
                    template = template.replace('<script src="app.js"></script>', () => '<script>\n' + inlineScriptText(app) + '\n</script>');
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
                    // A file:// copy cannot fetch its own assets, so embed them
                    // in the exported page; a fork can then export again.
                    const assets = { 'index.html': index, 'styles.css': css, 'store.js': store, 'app.js': app };
                    const accessor = '<script>window.__flashcardsReadAsset=(function(){var assets=' +
                        JSON.stringify(assets).replace(/<\//g, '<\\/') +
                        ';return function(n){return assets[n];};})();</' + 'script>';
                    const bodyIndex = template.toLowerCase().indexOf('<body');
                    if (bodyIndex !== -1) {
                        const bodyEnd = template.indexOf('>', bodyIndex);
                        if (bodyEnd !== -1) {
                            template = template.slice(0, bodyEnd + 1) + '\n' + accessor + template.slice(bodyEnd + 1);
                        }
                    }
                    return template;
                })();
            }
            return portableTemplatePromise;
        }

        async function buildBakedHtml(payload) {
            let html = await loadPortableTemplate();
            // A fork re-captures its own markup, which already contains the
            // baked block it was opened from. Replace that block.
            const existing = new RegExp(
                '<script id="' + BAKED_SESSION_ID + '"[^>]*>[\\s\\S]*?<\\/script>[ \\t]*\\r?\\n?',
                'gi'
            );
            html = html.replace(existing, '');

            const json = JSON.stringify(payload).replace(/<\//g, '<\\/');
            const block = '<script id="' + BAKED_SESSION_ID + '" type="application/json">' +
                json + '</' + 'script>\n';

            // Insert right after <body> so the session exists before the app's
            // inline script runs and reads it.
            const bodyIndex = html.toLowerCase().indexOf('<body');
            if (bodyIndex !== -1) {
                const bodyEnd = html.indexOf('>', bodyIndex);
                if (bodyEnd !== -1) {
                    return html.slice(0, bodyEnd + 1) + '\n' + block + html.slice(bodyEnd + 1);
                }
            }
            const closeIndex = html.toLowerCase().lastIndexOf('</body>');
            if (closeIndex !== -1) {
                return html.slice(0, closeIndex) + block + html.slice(closeIndex);
            }
            return html + block;
        }

        btnSaveHtml.addEventListener('click', async () => {
            await persistActiveSession();
            const nextLibraryId = buildForkId();
            const docs = {};
            library.sessions.forEach(session => {
                const doc = readSessionDoc(session.id);
                if (doc) docs[session.id] = { text: doc.text, hiddenRanges: doc.hiddenRanges || [] };
            });
            const payload = {
                version: 2,
                app: 'mathjax',
                libraryId: nextLibraryId,
                file: currentFileName,
                savedAt: Date.now(),
                library: {
                    version: LIBRARY_VERSION,
                    activeId: activeSessionId,
                    sessions: library.sessions,
                    docs
                }
            };
            const name = baseName(currentFileName) + ' library.html';
            const html = await buildBakedHtml(payload);
            downloadFile(name, html, 'text/html;charset=utf-8');
            showAppStatus('Saved a portable copy (' + library.sessions.length + ' sessions · ' +
                Math.max(1, Math.round(html.length / 1024)) + ' KB): ' + name);
        });

        // --- 9. Direct PDF export ---
        const PDF_PAGE_WIDTH = 595.28;
        const PDF_PAGE_HEIGHT = 841.89;
        const PDF_MARGIN = 48;
        const PDF_BODY_SIZE = 10.5;
        const PDF_LINE_FACTOR = 1.45;
        const PDF_HEADING_SIZES = [0, 20, 16, 13.5, 12, 11, 10.5];

        async function ensurePdfLibraries() {
            if (!window.jspdf || !window.jspdf.jsPDF) await loadScript(JSPDF_URL);
            if (!window.jspdf || !window.jspdf.jsPDF) throw new Error('jsPDF did not load');
            return window.jspdf.jsPDF;
        }

        function pdfFontFor(run) {
            if (run.code) return { family: 'courier', style: 'normal' };
            if (run.bold && run.italic) return { family: 'times', style: 'bolditalic' };
            if (run.bold) return { family: 'times', style: 'bold' };
            if (run.italic) return { family: 'times', style: 'italic' };
            return { family: 'times', style: 'normal' };
        }

        // Flatten a DOM subtree into styled inline runs, keeping math SVGs.
        function collectInlineRuns(node, style, out) {
            style = style || { bold: false, italic: false, code: false, link: false };
            for (const child of Array.from(node.childNodes)) {
                if (child.nodeType === Node.TEXT_NODE) {
                    const text = child.nodeValue.replace(/\s+/g, ' ');
                    if (text) out.push({ text, bold: style.bold, italic: style.italic, code: style.code, link: style.link });
                    continue;
                }
                if (child.nodeType !== Node.ELEMENT_NODE) continue;

                const tag = child.tagName;
                if (child.classList && child.classList.contains('math-ph')) {
                    // MathJax can split an overflowing expression into several
                    // <svg> lines inside one container.
                    out.push({
                        mathSvgs: Array.from(child.querySelectorAll('svg')),
                        tex: child.getAttribute('data-token-text') || '',
                        display: child.classList.contains('math-display')
                    });
                    continue;
                }
                if (tag === 'BR') { out.push({ br: true }); continue; }
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'MJX-ASSISTIVE-MML') continue;

                const next = {
                    bold: style.bold || tag === 'STRONG' || tag === 'B',
                    italic: style.italic || tag === 'EM' || tag === 'I',
                    code: style.code || tag === 'CODE' || tag === 'KBD' || tag === 'SAMP',
                    link: style.link || tag === 'A'
                };
                collectInlineRuns(child, next, out);
            }
            return out;
        }

        // MathJax's SVG viewBox uses ~918 units per em. Sizes below are
        // expressed in em so they can be scaled to any PDF font size.
        const MATHJAX_UNITS_PER_EM = 918.2;

        function mathSize(svg) {
            if (!svg) return { width: 0, height: 0, ascent: 0 };
            const viewBox = svg.getAttribute('viewBox');
            if (viewBox) {
                const parts = viewBox.split(/[\s,]+/).map(Number);
                if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                    return {
                        width: parts[2] / MATHJAX_UNITS_PER_EM,
                        height: parts[3] / MATHJAX_UNITS_PER_EM,
                        ascent: -parts[1] / MATHJAX_UNITS_PER_EM
                    };
                }
            }
            const rect = svg.getBoundingClientRect();
            const em = 20;
            return {
                width: (rect.width || 10) / em,
                height: (rect.height || 10) / em,
                ascent: ((rect.height || 10) / em) * 0.8
            };
        }

        function collectPdfBlocks(node, blocks, quoteDepth) {
            for (const child of Array.from(node.children)) {
                const tag = child.tagName;
                if (child.classList && child.classList.contains('render-error')) continue;
                if (child.classList && child.classList.contains('token')) {
                    // Loose inline tokens at block level (rare) -> paragraph.
                    blocks.push({ type: 'para', runs: collectInlineRuns(child, null, []) });
                    continue;
                }
                if (child.classList && child.classList.contains('math-ph')) {
                    blocks.push({
                        type: 'math',
                        svgs: Array.from(child.querySelectorAll('svg')),
                        tex: child.getAttribute('data-token-text') || '',
                        display: child.classList.contains('math-display')
                    });
                    continue;
                }
                if (/^H[1-6]$/.test(tag)) {
                    blocks.push({ type: 'heading', level: Number(tag[1]), runs: collectInlineRuns(child, null, []) });
                } else if (tag === 'P') {
                    const runs = collectInlineRuns(child, null, []);
                    if (runs.some(run => run.display && run.mathSvgs && run.mathSvgs.length)) {
                        // Display math can sit inside a paragraph; give it its
                        // own block so it is sized and spaced like one.
                        let buffer = [];
                        const flush = () => {
                            const meaningful = buffer.some(run => run.mathSvg || (run.text && run.text.trim()));
                            if (meaningful) blocks.push({ type: 'para', runs: buffer });
                            buffer = [];
                        };
                        for (const run of runs) {
                            if (run.display && run.mathSvgs && run.mathSvgs.length) {
                                flush();
                                blocks.push({ type: 'math', svgs: run.mathSvgs, tex: run.tex, display: true });
                            } else {
                                buffer.push(run);
                            }
                        }
                        flush();
                    } else {
                        blocks.push({ type: 'para', runs });
                    }
                } else if (tag === 'UL' || tag === 'OL') {
                    blocks.push({ type: 'list', ordered: tag === 'OL', node: child });
                } else if (tag === 'BLOCKQUOTE') {
                    blocks.push({ type: 'quote', node: child });
                } else if (tag === 'PRE') {
                    blocks.push({ type: 'code', text: child.textContent.replace(/\s+$/, '') });
                } else if (tag === 'TABLE') {
                    blocks.push({ type: 'table', node: child });
                } else if (tag === 'HR') {
                    blocks.push({ type: 'rule' });
                } else if (tag === 'IMG') {
                    blocks.push({ type: 'image', node: child });
                } else if (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE' || tag === 'FIGURE') {
                    collectPdfBlocks(child, blocks, quoteDepth || 0);
                } else {
                    const runs = collectInlineRuns(child, null, []);
                    if (runs.length) blocks.push({ type: 'para', runs });
                }
            }
            return blocks;
        }

        async function buildPdfDocument() {
            const JsPDF = window.jspdf.jsPDF;
            const doc = new JsPDF({ unit: 'pt', format: 'a4', compress: true });

            const contentWidth = PDF_PAGE_WIDTH - PDF_MARGIN * 2;
            const bottom = PDF_PAGE_HEIGHT - PDF_MARGIN;
            const top = PDF_MARGIN;
            let y = top;
            const widthCache = new Map();

            doc.setLineHeightFactor(1.2);

            function measure(text, font, size) {
                const key = font.family + '|' + font.style + '|' + size + '|' + text;
                if (widthCache.has(key)) return widthCache.get(key);
                doc.setFont(font.family, font.style);
                doc.setFontSize(size);
                const width = doc.getTextWidth(text);
                widthCache.set(key, width);
                return width;
            }

            function newPage() {
                doc.addPage();
                y = top;
            }

            function ensure(space) {
                if (y + space > bottom) newPage();
            }

            function setTextColor(gray) {
                doc.setTextColor(gray, gray, gray);
            }

            // Build atom list for a set of inline runs at a given font size.
            function buildAtoms(runs, size) {
                const atoms = [];
                for (const run of runs || []) {
                    if (run.br) { atoms.push({ breakLine: true }); continue; }
                    if (run.mathSvgs && run.mathSvgs.length) {
                        for (const svg of run.mathSvgs) {
                            const dims = mathSize(svg);
                            atoms.push({
                                math: run,
                                svg,
                                width: Math.max(3, dims.width * size),
                                height: Math.max(2, dims.height * size),
                                ascent: dims.ascent * size,
                                font: null
                            });
                        }
                        continue;
                    }
                    const font = pdfFontFor(run);
                    const parts = String(run.text).split(/(\s+)/).filter(Boolean);
                    for (const part of parts) {
                        const space = /^\s+$/.test(part);
                        atoms.push({
                            text: space ? ' ' : part,
                            space,
                            font,
                            width: measure(space ? ' ' : part, font, size) * (space ? 1 : 1),
                            underline: !!run.link
                        });
                    }
                }
                return atoms;
            }

            // MathJax writes width/height in `ex` units, which svg2pdf cannot
            // resolve. Draw a detached copy whose size is expressed in the
            // viewBox's own units, then let the caller scale the viewport.
            function prepareSvgForPdf(svg) {
                const clone = svg.cloneNode(true);
                const viewBox = (clone.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
                if (viewBox.length === 4 && viewBox[2] > 0 && viewBox[3] > 0) {
                    clone.setAttribute('width', String(viewBox[2]));
                    clone.setAttribute('height', String(viewBox[3]));
                } else {
                    const rect = svg.getBoundingClientRect();
                    clone.setAttribute('width', String(Math.max(1, rect.width)));
                    clone.setAttribute('height', String(Math.max(1, rect.height)));
                }
                clone.removeAttribute('style');
                if (!clone.getAttribute('xmlns')) {
                    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                }
                return clone;
            }

            const mathImageCache = new WeakMap();

            async function rasterizeMath(svg, width, height) {
                const pxWidth = Math.max(4, Math.ceil(width * 4));
                const pxHeight = Math.max(4, Math.ceil(height * 4));
                const key = pxWidth + 'x' + pxHeight;
                const cached = mathImageCache.get(svg);
                if (cached && cached.key === key) return cached.url;

                const clone = prepareSvgForPdf(svg);
                const serialized = new XMLSerializer().serializeToString(clone);
                const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(serialized);

                const image = new Image();
                await new Promise((resolve, reject) => {
                    image.onload = resolve;
                    image.onerror = () => reject(new Error('Could not rasterize equation'));
                    image.src = dataUrl;
                });

                const canvas = document.createElement('canvas');
                canvas.width = pxWidth;
                canvas.height = pxHeight;
                const context = canvas.getContext('2d');
                context.fillStyle = '#ffffff';
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(image, 0, 0, canvas.width, canvas.height);

                const url = canvas.toDataURL('image/png');
                mathImageCache.set(svg, { key, url });
                return url;
            }

            async function drawMath(svg, x, yTop, width, height) {
                if (!svg) return false;
                try {
                    const url = await rasterizeMath(svg, width, height);
                    doc.addImage(url, 'PNG', x, yTop, width, height);
                    return true;
                } catch (err) {
                    console.warn('Equation raster failed, falling back to TeX text:', err);
                }
                return false;
            }

            // Lay out inline runs with wrapping. Returns the height consumed.
            async function drawInline(runs, options) {
                const size = options.size || PDF_BODY_SIZE;
                const indent = options.indent || 0;
                const lineHeight = options.lineHeight || size * PDF_LINE_FACTOR;
                const maxWidth = contentWidth - indent - (options.rightIndent || 0);
                const atoms = buildAtoms(runs, size);
                const lines = [];
                let line = [];
                let lineWidth = 0;

                const pushLine = () => {
                    while (line.length && line[line.length - 1].space) {
                        lineWidth -= line.pop().width;
                    }
                    lines.push({ atoms: line, width: lineWidth });
                    line = [];
                    lineWidth = 0;
                };

                for (const atom of atoms) {
                    if (atom.breakLine) { pushLine(); continue; }
                    if (atom.space && line.length === 0) continue;
                    if (lineWidth + atom.width > maxWidth && line.length) {
                        pushLine();
                        if (atom.space) continue;
                    }
                    line.push(atom);
                    lineWidth += atom.width;
                }
                pushLine();

                const startX = PDF_MARGIN + indent;
                for (const entry of lines) {
                    ensure(lineHeight);
                    const baseline = y + size * 0.82;
                    let x = startX;
                    if (options.align === 'center' && !indent) x = PDF_MARGIN + (contentWidth - entry.width) / 2;
                    for (const atom of entry.atoms) {
                        if (atom.math) {
                            const topY = baseline - atom.ascent;
                            if (!(await drawMath(atom.svg, x, topY, atom.width, atom.height))) {
                                doc.setFont('times', 'italic');
                                doc.setFontSize(size);
                                doc.setTextColor(20, 20, 20);
                                doc.text(atom.math.tex || '[math]', x, baseline, { maxWidth: maxWidth });
                            }
                        } else {
                            doc.setFont(atom.font.family, atom.font.style);
                            doc.setFontSize(size);
                            doc.setTextColor(24, 24, 24);
                            doc.text(atom.text, x, baseline);
                            if (atom.underline) {
                                doc.setDrawColor(40, 40, 40);
                                doc.setLineWidth(0.4);
                                doc.line(x, baseline + size * 0.15, x + atom.width, baseline + size * 0.15);
                            }
                        }
                        x += atom.width;
                    }
                    y += lineHeight;
                }
                return lines.length * lineHeight;
            }

            async function drawDisplayMath(block) {
                const svgs = (block.svgs || (block.svg ? [block.svg] : [])).filter(Boolean);
                if (!svgs.length) {
                    await drawInline([{ text: block.tex || '', italic: true }], { size: PDF_BODY_SIZE, align: 'center' });
                    return;
                }
                const displaySize = PDF_BODY_SIZE * 1.08;
                const items = [];
                let maxWidth = 0;
                let totalHeight = 0;
                for (const svg of svgs) {
                    const dims = mathSize(svg);
                    const width = dims.width * displaySize;
                    const height = dims.height * displaySize;
                    if (!(width > 0) || !(height > 0)) continue;
                    items.push({ svg, width, height });
                    maxWidth = Math.max(maxWidth, width);
                    totalHeight += height;
                }
                if (!items.length) {
                    await drawInline([{ text: block.tex || '', italic: true }], { size: PDF_BODY_SIZE, align: 'center' });
                    return;
                }
                totalHeight += (items.length - 1) * 2;

                let scale = 1;
                if (maxWidth > contentWidth) scale = contentWidth / maxWidth;
                const available = bottom - top - 20;
                if (totalHeight * scale > available) scale *= available / (totalHeight * scale);

                ensure(totalHeight * scale + 12);
                let cursorY = y + 6;
                for (const item of items) {
                    const width = item.width * scale;
                    const height = item.height * scale;
                    const x = PDF_MARGIN + (contentWidth - width) / 2;
                    if (!(await drawMath(item.svg, x, cursorY, width, height))) {
                        await drawInline([{ text: block.tex || '', italic: true }], { size: PDF_BODY_SIZE, align: 'center' });
                        return;
                    }
                    cursorY += height + 2;
                }
                y = cursorY + 12;
            }

            async function drawList(node, ordered, depth) {
                const indent = (depth || 0) * 16;
                let index = 1;
                for (const li of Array.from(node.children)) {
                    if (li.tagName !== 'LI') continue;
                    const runs = collectInlineRuns(li, null, []).filter(run => !run.mathSvg || true);
                    const marker = ordered ? (index + '.') : '•';
                    index++;
                    const markerWidth = measure(marker, { family: 'times', style: 'normal' }, PDF_BODY_SIZE) + 6;
                    const before = y;
                    ensure(PDF_BODY_SIZE * PDF_LINE_FACTOR * 2);
                    doc.setFont('times', 'normal');
                    doc.setFontSize(PDF_BODY_SIZE);
                    doc.setTextColor(24, 24, 24);
                    doc.text(marker, PDF_MARGIN + indent + 2, y + PDF_BODY_SIZE * 0.82);
                    await drawInline(runs, { indent: indent + markerWidth, size: PDF_BODY_SIZE });
                    if (y === before) y += PDF_BODY_SIZE * PDF_LINE_FACTOR;
                    for (const nested of Array.from(li.children)) {
                        if (nested.tagName === 'UL' || nested.tagName === 'OL') {
                            await drawList(nested, nested.tagName === 'OL', (depth || 0) + 1);
                        }
                    }
                }
            }

            async function drawTable(node) {
                const rows = [];
                node.querySelectorAll('tr').forEach(tr => {
                    const cells = [];
                    Array.from(tr.children).forEach(cell => {
                        cells.push({
                            runs: collectInlineRuns(cell, null, []),
                            header: cell.tagName === 'TH'
                        });
                    });
                    if (cells.length) rows.push(cells);
                });
                if (!rows.length) return;

                const columns = Math.max.apply(null, rows.map(row => row.length));
                const padding = 4;
                const natural = new Array(columns).fill(24);
                rows.forEach(row => {
                    row.forEach((cell, index) => {
                        const width = buildAtoms(cell.runs, 9).reduce((sum, atom) => sum + (atom.width || 0), 0);
                        natural[index] = Math.max(natural[index], Math.min(contentWidth / 2, width + padding * 2));
                    });
                });
                let total = natural.reduce((a, b) => a + b, 0);
                if (total > contentWidth) {
                    const scale = contentWidth / total;
                    for (let i = 0; i < natural.length; i++) natural[i] *= scale;
                    total = contentWidth;
                }

                const colWidths = natural;
                for (const row of rows) {
                    // Measure wrapped cell heights first.
                    const cellLines = row.map((cell, index) => {
                        const width = (colWidths[index] || 60) - padding * 2;
                        return wrapAtoms(buildAtoms(cell.runs, 9), width);
                    });
                    const rowHeight = Math.max.apply(null, cellLines.map(lines => Math.max(1, lines.length))) *
                        (9 * 1.35) + padding * 2;
                    ensure(rowHeight);
                    let x = PDF_MARGIN;
                    for (let index = 0; index < columns; index++) {
                        const width = colWidths[index] || 60;
                        const lines = cellLines[index] || [];
                        if (row[index] && row[index].header) {
                            doc.setFillColor(242, 242, 242);
                            doc.rect(x, y, width, rowHeight, 'F');
                        }
                        doc.setDrawColor(170, 170, 170);
                        doc.setLineWidth(0.5);
                        doc.rect(x, y, width, rowHeight);
                        let lineY = y + padding + 9 * 0.82;
                        for (const line of lines) {
                            let lineX = x + padding;
                            for (const atom of line.atoms) {
                                if (atom.math) {
                                    const topY = lineY - atom.ascent;
                                    if (!(await drawMath(atom.svg, lineX, topY, atom.width, atom.height))) {
                                        doc.setFont('times', 'italic');
                                        doc.setFontSize(9);
                                        doc.text(atom.math.tex || '[math]', lineX, lineY, { maxWidth: width });
                                    }
                                } else {
                                    doc.setFont(atom.font.family, atom.font.style);
                                    doc.setFontSize(9);
                                    doc.setTextColor(24, 24, 24);
                                    doc.text(atom.text, lineX, lineY);
                                }
                                lineX += atom.width;
                            }
                            lineY += 9 * 1.35;
                        }
                        x += width;
                    }
                    y += rowHeight;
                }
                y += 8;
            }

            function wrapAtoms(atoms, maxWidth) {
                const lines = [];
                let line = [];
                let width = 0;
                for (const atom of atoms) {
                    if (atom.breakLine) {
                        lines.push({ atoms: line });
                        line = [];
                        width = 0;
                        continue;
                    }
                    if (atom.space && line.length === 0) continue;
                    if (width + atom.width > maxWidth && line.length) {
                        lines.push({ atoms: line });
                        line = [];
                        width = 0;
                        if (atom.space) continue;
                    }
                    line.push(atom);
                    width += atom.width;
                }
                if (line.length) lines.push({ atoms: line });
                return lines;
            }

            const blocks = collectPdfBlocks(preview, [], 0);

            for (const block of blocks) {
                if (block.type === 'heading') {
                    const size = PDF_HEADING_SIZES[Math.min(6, block.level)];
                    ensure(size * 2.4);
                    y += block.level === 1 ? 6 : 12;
                    await drawInline(block.runs, { size, lineHeight: size * 1.25 });
                    y += size * 0.35;
                } else if (block.type === 'para') {
                    ensure(PDF_BODY_SIZE * PDF_LINE_FACTOR);
                    y += 2;
                    await drawInline(block.runs, { size: PDF_BODY_SIZE });
                    y += 6;
                } else if (block.type === 'math') {
                    if (block.display) {
                        y += 6;
                        await drawDisplayMath(block);
                    } else {
                        await drawInline([{ mathSvgs: block.svgs, tex: block.tex }], { size: PDF_BODY_SIZE });
                        y += 6;
                    }
                } else if (block.type === 'list') {
                    await drawList(block.node, block.ordered, 0);
                    y += 4;
                } else if (block.type === 'quote') {
                    const startY = y;
                    doc.setDrawColor(180, 180, 180);
                    doc.setLineWidth(2);
                    const quoteBlocks = collectPdfBlocks(block.node, [], 1);
                    y += 4;
                    doc.line(PDF_MARGIN + 4, startY + 2, PDF_MARGIN + 4, y + 10);
                    for (const inner of quoteBlocks) {
                        if (inner.type === 'para' || inner.type === 'heading') {
                            await drawInline(inner.runs, { size: PDF_BODY_SIZE, indent: 16, lineHeight: PDF_BODY_SIZE * PDF_LINE_FACTOR });
                        }
                    }
                    y += 8;
                } else if (block.type === 'code') {
                    const lines = block.text.split('\n');
                    const lineHeight = 8.5 * 1.4;
                    const height = lines.length * lineHeight + 12;
                    ensure(Math.min(height, bottom - top));
                    if (height > bottom - top) {
                        // Long code block: split across pages.
                        for (const codeLine of lines) {
                            ensure(lineHeight + 6);
                            doc.setFont('courier', 'normal');
                            doc.setFontSize(8.5);
                            doc.setTextColor(30, 30, 30);
                            doc.text(codeLine, PDF_MARGIN + 6, y + 8.5 * 0.82, { maxWidth: contentWidth - 12 });
                            y += lineHeight;
                        }
                        y += 6;
                    } else {
                        doc.setFillColor(247, 247, 247);
                        doc.rect(PDF_MARGIN, y, contentWidth, height, 'F');
                        let lineY = y + 9;
                        for (const codeLine of lines) {
                            doc.setFont('courier', 'normal');
                            doc.setFontSize(8.5);
                            doc.setTextColor(30, 30, 30);
                            doc.text(codeLine, PDF_MARGIN + 6, lineY, { maxWidth: contentWidth - 12 });
                            lineY += lineHeight;
                        }
                        y += height + 8;
                    }
                } else if (block.type === 'table') {
                    await drawTable(block.node);
                } else if (block.type === 'rule') {
                    ensure(12);
                    doc.setDrawColor(200, 200, 200);
                    doc.setLineWidth(0.8);
                    doc.line(PDF_MARGIN, y + 6, PDF_MARGIN + contentWidth, y + 6);
                    y += 14;
                } else if (block.type === 'image') {
                    const img = block.node;
                    ensure(60);
                    const naturalWidth = img.naturalWidth || img.width || 0;
                    const naturalHeight = img.naturalHeight || img.height || 0;
                    if (naturalWidth && naturalHeight) {
                        let width = contentWidth;
                        let height = width * (naturalHeight / naturalWidth);
                        const maxHeight = bottom - top - 20;
                        if (height > maxHeight) {
                            height = maxHeight;
                            width = height * (naturalWidth / naturalHeight);
                        }
                        ensure(height + 8);
                        try {
                            const canvas = document.createElement('canvas');
                            canvas.width = Math.min(1600, naturalWidth);
                            canvas.height = Math.round(canvas.width * (naturalHeight / naturalWidth));
                            const context = canvas.getContext('2d');
                            context.drawImage(img, 0, 0, canvas.width, canvas.height);
                            doc.addImage(canvas.toDataURL('image/jpeg', 0.82), 'JPEG',
                                PDF_MARGIN + (contentWidth - width) / 2, y, width, height);
                            y += height + 10;
                        } catch (err) {
                            await drawInline([{ text: '[image: ' + (img.alt || '') + ']', italic: true }], { size: PDF_BODY_SIZE });
                        }
                    }
                }
            }

            // Header and footer after layout, so the total page count is known.
            const pages = doc.internal.getNumberOfPages();
            for (let page = 1; page <= pages; page++) {
                doc.setPage(page);
                doc.setFont('times', 'normal');
                doc.setFontSize(8.5);
                doc.setTextColor(130, 130, 130);
                doc.text(baseName(currentFileName), PDF_MARGIN, PDF_PAGE_HEIGHT - 26);
                doc.text('Page ' + page + ' of ' + pages,
                    PDF_PAGE_WIDTH - PDF_MARGIN, PDF_PAGE_HEIGHT - 26, { align: 'right' });
            }
            return doc;
        }

        async function exportPdfDocument() {
            if (pdfExporting) return;
            pdfExporting = true;
            btnExportPdf.disabled = true;
            try {
                if (previewDirty) {
                    clearTimeout(renderTimer);
                    renderTimer = null;
                    await queueRender();
                }
                showAppStatus('Preparing PDF…');
                await ensurePdfLibraries();
                const doc = await buildPdfDocument();
                const blob = doc.output('blob');
                downloadBlob(blob, baseName(currentFileName) + '.pdf');
                showAppStatus('PDF exported · ' + doc.internal.getNumberOfPages() + ' pages · ' +
                    Math.max(1, Math.round(blob.size / 1024)) + ' KB');
            } catch (err) {
                console.error('PDF export failed:', err);
                showAppStatus('PDF export failed: ' + (err && err.message ? err.message : err));
            } finally {
                pdfExporting = false;
                btnExportPdf.disabled = false;
            }
        }

        btnExportPdf.addEventListener('click', exportPdfDocument);

        // --- 10. Print / save as PDF ---
        btnPrint.addEventListener('click', async () => {
            // Make sure the preview matches the source before printing.
            if (previewDirty) {
                clearTimeout(renderTimer);
                renderTimer = null;
                try {
                    await queueRender();
                } catch (err) {
                    console.error('Render before print failed:', err);
                }
            }

            // The print dialog uses the document title as the PDF file name.
            const previousTitle = document.title;
            document.title = baseName(currentFileName);
            const restoreTitle = () => {
                document.title = previousTitle;
                window.removeEventListener('afterprint', restoreTitle);
            };
            window.addEventListener('afterprint', restoreTitle);
            window.print();
            // Browsers that do not fire afterprint still get the title back.
            setTimeout(restoreTitle, 0);
        });

        // --- 11. Initialize ---
        input.addEventListener('input', () => {
            docRevision++;
            previewDirty = true;
            invalidateBlockSourceMap();
            hideSourceFindMenu();
            clearTimeout(renderTimer);
            renderTimer = setTimeout(queueRender, 250);
        });

        window.addEventListener('load', async () => {
            await storeReady;
            setSourceVisible(sourceVisible, false);
            try {
                await queueRender();
            } catch (err) {
                console.error('Startup render error:', err);
                showRenderStatus('Startup render failed: ' + (err && err.message ? err.message : err));
            }
            autosaveReady = true;
            writeAutoSave();
        });

        window.addEventListener('pagehide', flushAutoSave);
        window.addEventListener('beforeunload', flushAutoSave);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') flushAutoSave();
        });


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
