# Flashcards (Rust desktop)

A Tauri 2 port of `flashcards-mathjax.html`. The interface stays HTML/CSS/JS
because MathJax and jsPDF are JavaScript engines; **Rust owns the application**:
window, native menus, storage, atomic writes, backups, save dialogs, and
lifecycle.

## Data

```
%APPDATA%/com.teodor.flashcards/
  entries.json            all flashcards-mathjax.* storage entries
  backups/entries-*.json  last 10 snapshots
```

A corrupt `entries.json` is moved aside as `entries.corrupt-<ts>.json` and the
app starts with an empty library instead of crashing.

## Development

```
npm install
npm run dev
```

Offline: MathJax 3.2 (self-contained SVG fonts), marked, DOMPurify, fflate,
qrcode-generator and jsPDF are vendored in `dist/vendor`. MathJax 4 is not used
because its dynamic font chunks are fetched from a CDN at typeset time.

## Building

```
npm run build
```

Produces `src-tauri/target/release/flashcards-desktop.exe` and, once bundling is
enabled, an NSIS/MSI installer.

## Moving from the browser version

The desktop app cannot read a browser's `localStorage`. Use the web app's
**Save as .html** to write a portable copy, then import that file here; session
`.zip`, `.json`, and `.md` files import directly.

## Layout

- `dist/` – static frontend (no bundler). `store.js` bridges storage to Rust or
  falls back to `localStorage` in a plain browser, which keeps the portable
  `.html` export and the headless tests working.
- `src-tauri/src/storage.rs` – atomic persistence, backup rotation, corruption
  quarantine (unit tested).
- `src-tauri/src/commands.rs` – Tauri commands: load/save entries, save binary
  through a native dialog, window title, open data folder.
- `src-tauri/src/lib.rs` – app setup, native menu, single instance.

The session library also has a **QR** button per session and File → **Export
Session as QR…**. The dialog displays one QR or an animated multi-frame
sequence that the Android build can scan (Sessions → **Scan QR**). Sessions also
have an experimental **Sound** action that plays the session as a near-ultrasonic
8-FSK signal for the Android **Listen** receiver; it is slow and capped at 4 KB
compressed. See `../flashcards-mathjax-guide.md` for both transfer formats.

Right-clicking empty space in the rendered pane opens **Find in source** plus
**Copy source line**, **Show/Hide source pane**, and **Sync scroll**. The
file-bar Sync scroll checkbox keeps the source pane at the rendered position.
Both are shared with the browser build; Android gets the sync behavior without
the custom context menu.

## Limits

- MathJax and the PDF layout engine stay JavaScript; Rust writes the resulting
  bytes.
- Windows/WebView2 is the primary target; the project is cross-platform-capable.

## Troubleshooting

- **Nothing happens when launching the exe.** Run it from a normal folder (Desktop,
  `%LOCALAPPDATA%`), not from a directory with restrictive ACLs; one silent failure
  mode is WebView2 refusing to start (`0x800700AA`). Version 0.1.1+ writes
  `%APPDATA%\com.teodor.flashcards\crash.log` and shows a message box instead of
  exiting silently.
- **SmartScreen** blocks unsigned builds: choose *More info → Run anyway*, or use
  the installed copy.
- Antivirus/Windows Defender may quarantine freshly built unsigned executables.