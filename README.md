# Flashcards

Markdown + MathJax flashcards. Two builds share one frontend:

- **Desktop** — a Tauri 2 application whose Rust side owns the window, native
  menus, storage, atomic writes, backups and save dialogs.
- **Browser** — a single self-contained `flashcards-mathjax.html` that works
  offline from the local filesystem.

## Layout

```
flashcards-desktop/       Tauri app
  dist/                   frontend (plain HTML/CSS/JS, no bundler)
    vendor/               MathJax, marked, DOMPurify, fflate, jsPDF, qrcode
  src-tauri/              Rust: storage, commands, menus, lifecycle
  tools/                  frontend extraction + standalone generator
flashcards-mathjax.html   generated browser build (all libraries inlined)
index.html                identical copy for GitHub Pages
flashcards-mathjax-guide.md
flashcards-conversion-guide.md
```

## Using the browser build

Open `flashcards-mathjax.html` directly. Everything — including MathJax's SVG
fonts — is embedded, so it runs without a network connection. Data is kept in
the browser's local storage for that file.

**Save as .html** produces a portable copy with the current library baked in.
Those copies contain the app shell plus their session data; their vendor
libraries still load from jsDelivr, so opening one needs a network connection.
A copy can itself export again.

## Building the desktop app

Prerequisites: Node, Rust, and the Tauri Linux dependencies (`webkit2gtk-4.1`,
`libgtk-3-dev`, `librsvg2-dev`, `libayatana-appindicator3-dev`, `patchelf`).

```
cd flashcards-desktop
npm install
npm run dev        # development
npm run build      # release binary in src-tauri/target/release
```

Data lives in `~/.local/share/com.teodor.flashcards/` on Linux and
`%APPDATA%\com.teodor.flashcards\` on Windows: `entries.json` plus rotating
backups. A corrupt file is quarantined rather than discarding the library.

## Regenerating the browser build

`dist/` is the source of truth for the interface. After changing it:

```
cd flashcards-desktop
npm run standalone
```

That writes `../flashcards-mathjax.html` with the stylesheet, app, storage
bridge and every vendor library inlined, and embeds the asset accessor that
lets the browser build's **Save as .html** work from `file://`. It writes the
same bytes to `../index.html`, which is the file GitHub Pages serves.

## Features

Math is protected before Markdown parsing and typeset with MathJax 3.2 (TeX →
SVG). Sessions are stored as a library with search, sorting, `.md`/`.zip`/`.json`
import, session export, Markdown/PDF/print export, QR transfer and an
experimental ultrasonic transfer to the Android build. The source and rendered
panes each have a Contents list that keeps the reading position when a pane is
shown or hidden.

See `flashcards-mathjax-guide.md` for the full feature tour and the session
transfer formats.
