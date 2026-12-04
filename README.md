# Flashcards

A single-file Markdown + MathJax flashcard app that runs directly in the browser.

- `flashcards-mathjax.html` — the complete app, with MathJax, Markdown, sanitizing, ZIP, PDF and QR libraries embedded.
- `index.html` — an identical copy used by GitHub Pages.
- `flashcards-mathjax-guide.md` — feature tour and session formats.
- `flashcards-conversion-guide.md` — LaTeX-to-Markdown conversion guide.

Everything is embedded, so the app works offline from `file://` or from GitHub Pages without any network requests.

## Features

- Markdown source with a live rendered preview and a beginner-friendly formatting toolbar (headings, bold, italic, lists, quotes, code, links, math).
- MathJax 3.2 TeX → SVG rendering, including display math and common environments.
- Session library with search, sorting, rename, duplicate and delete.
- Import Markdown, text, session JSON, session ZIP, or a full backup ZIP from **Sessions → Import…**.
- Export a session as `.zip`, export the rendered document to PDF, or print it.
- **Backup all sessions** creates one ZIP containing a manifest, library index and one session ZIP per document. Restoring a backup merges the sessions into the current library without replacing anything.
- Hidden/revealed marks are preserved through autosave, import/export and backup restore.
- QR and experimental sound transfer for sending sessions to the Android app.

## Storage

Sessions are stored in the browser's `localStorage` for the file or origin that opened the app. Autosave is automatic. Use **Backup all sessions** regularly if the document library matters; clearing browser data will remove local sessions.

The app also reads legacy autosaves and baked `.html` files from older versions.

## Updating the published app

There is no build step. Edit `flashcards-mathjax.html`, then copy it over `index.html`:

```bash
cp flashcards-mathjax.html index.html
git add flashcards-mathjax.html index.html
git commit -m "Update flashcards app"
git push
```

GitHub Pages serves `index.html`.

## License

Copyright (C) 2026 Teodor Jovanovski.

This project is licensed under the GNU General Public License v3.0 only
(GPL-3.0-only). See [`LICENSE`](LICENSE).

The embedded libraries remain under their own licenses; see
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
