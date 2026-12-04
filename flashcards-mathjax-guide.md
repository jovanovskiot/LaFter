# MathJax Flashcards Guide

`flashcards-mathjax.html` is a sibling of the LaTeX flashcard app. It uses **Markdown for prose** and **MathJax 3.2 for mathematics**. It does not use latex.js or KaTeX.

## Why this is a separate app

MathJax is a mathematics typesetter, not a LaTeX document compiler. It renders TeX math, but it does not understand document commands such as `\section`, `\begin{itemize}`, `\begin{table}`, `siunitx`, or custom preamble macros. The existing [flashcards.html](<flashcards.html>) app keeps latex.js for document structure and remains the right tool for `.tex` documents.

This app intentionally accepts a simpler authoring format:

- **Markdown** for headings, paragraphs, lists, emphasis, links, code, and tables.
- **TeX math** for equations, delimited with `$...$`, `$$...$$`, `\(...\)`, or `\[...\]`.

## Formatting toolbar

The source pane has a toolbar for people who do not know Markdown yet. It inserts ordinary Markdown at the cursor or around the selection:

- **Title / H2 / H3** add heading markers.
- **B / I / S** wrap the selection in `**`, `*` or `~~`.
- **List / 1. List / Quote** prefix every selected line.
- **Code** wraps inline code; **Code block** inserts a fenced block.
- **Link** asks for a URL and inserts `[text](url)`.
- **$x$ / $$x$$** insert inline or display math.

Pressing the same button again removes the markers. `Ctrl/Cmd+B` and `Ctrl/Cmd+I` work as shortcuts. The rendered preview on the right updates automatically.

## Writing math

Inline math:

```markdown
The energy is $E = mc^2$ and the momentum is $p = mv$.
```

Display math:

```markdown
$$
\alpha = \alpha_0 + \left(\frac{\partial \alpha}{\partial Q}\right)_0 Q
$$
```

Escaped dollars are left alone:

```markdown
The price is \$5, not a math expression.
```

Math inside fenced code blocks and inline code is not typeset:

````markdown
```text
$x$ is not rendered here
```
````

The app also protects common display environments:

```markdown
\begin{align}
a &= b + c \\
d &= e + f
\end{align}
```

## How hiding works

- Every prose word is a separate clickable token.
- **Every equation is one clickable token.** Clicking any part of an equation hides or reveals the whole equation. This is deliberate: MathJax's CommonHTML output does not expose reliable per-symbol text for character-range tracking.
- `H` hides the selected tokens, `R` reveals them, and `Esc` clears the selection.
- `Ctrl/Cmd+Click` toggles individual selection, `Shift+Click` selects a range, and dragging in empty space draws a selection box.
- Hidden marks are stored as character ranges over the token sequence, so inserting a heading or paragraph above existing content keeps the marks attached to their original words and equations.
- On a mouse, hovering a hidden word shows a faint peek. On touch screens there is no hover: tap toggles the word, and hidden words stay fully invisible between taps.
- If you **rewrite** a word or equation, the mark for the rewritten region is dropped rather than moved to unrelated text.

## Editing from the rendered view

In the browser build, right-click **empty space** in the rendered pane (not a word, equation, link, or image). The app menu shows `Line N` plus:

- **Find in source** — opens the Markdown pane and puts the caret on the closest source line.
- **Copy source line** — copies that Markdown line.
- **Hide/Show source pane** — toggles the editor.
- **Sync scroll** — same setting as the file-bar checkbox.

The native browser menu still appears when you right-click a word or equation.

**Sync scroll** keeps the Markdown source scrolled to the rendered position while you scroll the preview. It is one-way (render drives source), so typing in the source never moves the preview. On Android it is enabled by default: opening the Source overlay jumps to the current render position, and closing it moves the render to the source position once. The Android app has no custom right-click menu; long-press behavior is unchanged.

| Key | Contents |
|---|---|
| `flashcards-mathjax.sync-scroll.v1` | `on`/`off` for the Sync scroll checkbox |

## Sessions

The app is a session library, not a single document.

- **Sessions (Ctrl+K)** opens the library: search by name or snippet, sort by Recent or Name, then open, rename, duplicate, or delete a session.
- **New blank** starts an empty document; **New tutorial** seeds the Markdown tutorial (which is also what a first visit opens).
- Each session autosaves its own text and hidden marks.
- The editable name field in the file bar is the active session's name; exports use it.
- **Sessions → Import…** adds `.md`, `.txt`, `.json`, or `.zip` as a new session instead of replacing the current one. It also restores full backup ZIPs.
- **Backup all sessions** in the file bar creates one ZIP with a manifest, a library index and one session ZIP per document. Restoring a backup merges its sessions into the current library; existing sessions are never replaced, and name collisions get a `(2)` suffix.
- The backup button shows **No backup yet today** until a backup has been saved that day, then shows the time and session count. It stays clickable for another backup.

Storage keys:

| Key | Contents |
|---|---|
| `flashcards-mathjax.library.v1[.<libraryId>]` | active session id plus per-session metadata |
| `flashcards-mathjax.doc.v1.<id>[.<libraryId>]` | one document and its hidden marks |

On first run the app imports the old single-document autosave (`flashcards-mathjax.autosave.v1`), any older per-fork autosaves, and old baked `.html` copies into the library. Old keys are left untouched.

Session export format:

```json
{
  "version": 1,
  "app": "mathjax",
  "file": "flashcards.md",
  "text": "# Title\n\n...",
  "hiddenRanges": [{ "start": 12, "end": 18 }]
}
```

Sessions from the LaTeX, plain-text, or DOCX apps use different token spaces and are not interchangeable. Importing one as a MathJax session will not reproduce its marks.

## Transferring a session by QR

The session library has a **QR** button on every row. It opens a dialog with a QR code (or an animated sequence of QR frames) that the Android app can scan with **Sessions → Scan QR**.

- The session text and hidden marks are compressed, base64-encoded, and split across frames of 300 characters with error-correction level M. That keeps each QR at **version 13 (69 modules)** instead of the old 109-module codes, which is much easier for phone cameras. Larger sessions use more frames.
- Small sessions fit in one QR. Larger sessions cycle several frames; use **Prev/Pause/Next** or change the speed if the scanner misses frames. **Bigger** enlarges the QR to nearly fill the window; the Android scanner also has a **2×** zoom button.
- A single QR can hold at most 2,953 bytes at error-correction L (2,331 at M). Because Markdown compresses roughly 2–3× and base64 adds 33%, that is usually about 4–7 KB of prose. The measured 18.5 KB session becomes 7.9 KB of base64 and 27 low-density frames; the Markdown tutorial becomes 10.
- The scanner shows `Scanned k / N`; it keeps collecting frames until the checksum matches. If a scan fails, rescan the frames or use **Export session (.zip)** instead.
- The dialog also has **Save JSON**, which writes the same payload as a normal session JSON file.

QR transfer works in the browser app and Android. The Android scanner needs the camera permission; everything else stays local.

## Transferring a session with sound (experimental)

Every session row also has a **Sound** action. It plays the session as an 8-FSK audio packet that the Android app can receive without internet or a network:

- Open **Sound** on the sending device, press **Play loop**, then on the receiving phone tap **Listen**.
- Keep the phones within about 20 cm and the sender's volume up. The signal loops until you stop it.
- **Near-ultrasonic** uses 16.8–19.6 kHz; the **Audible fallback** uses 1.6–4.4 kHz for devices whose speakers or microphones roll off the high band.
- The receiver records up to 60 seconds, then decodes and imports the session. Press **Stop & decode** after at least one full loop.
- The link is about 1.2 kbps (2.5 ms symbols). A small session takes a few seconds per loop; the compressed payload is capped at 4 KB, so larger sessions (including the 18.5 KB example) must use QR or a file.
- This is experimental: speaker/microphone response at 19 kHz varies a lot, room noise matters, and the near-ultrasonic band is still audible to children and pets. It is a fun fallback, not a replacement for QR or file transfer.

The audio protocol is implemented in the browser app, and the Android receiver is native (`SoundModem.kt` + `SoundReceiveActivity.kt`). There is no microphone receiver in the browser build yet; it can send only.

## Migrating a `.tex` deck

MathJax can keep the math; the surrounding document markup needs to become Markdown.

| LaTeX | Markdown |
|---|---|
| `\section{Title}` | `# Title` |
| `\subsection{Title}` | `## Title` |
| `\subsubsection{Title}` | `### Title` |
| `\textbf{text}` | `**text**` |
| `\textit{text}` / `\emph{text}` | `*text*` |
| `\begin{itemize}` + `\item` | `- item` |
| `\begin{enumerate}` + `\item` | `1. item` |
| `\\` in prose | a newline |
| `$...$`, `$$...$$`, `\(...\)`, `\[...\]` | keep as-is |
| `\begin{equation}` / `align` / `gather` / `multline` | keep as-is |
| `\begin{table}`, `tabular`, figures, `siunitx`, TikZ | rewrite manually as Markdown/math |

Recommended migration steps:

1. Remove the preamble, `\documentclass`, `\usepackage`, and `\begin{document}` / `\end{document}`.
2. Convert sectioning commands to `#` headings.
3. Convert lists and emphasis.
4. Keep the math delimiters and math environments.
5. Replace tables and figures with Markdown tables or plain prose.
6. Replace `siunitx` commands with ordinary math, for example `\SI{5}{\meter}` becomes `$5\ \mathrm{m}$`.
7. Paste the result into `flashcards-mathjax.html` and check the rendered equations.

The detailed [flashcards-conversion-guide.md](<flashcards-conversion-guide.md>) remains the guide for converting LaTeX for the latex.js app. It is not required for this app, because this app never hands prose to latex.js.

## Limitations

- The single-file browser app embeds MathJax, Markdown, the sanitizer, ZIP, PDF and QR libraries, so it works completely offline.
- Single-dollar math is enabled for convenience. A literal dollar amount must be escaped as `\$`.
- Equations are hidden as whole units; symbol-level hiding inside a formula is not supported.
- No LaTeX document commands, tables, figures, bibliographies, or preamble macros.
- TeX errors are shown by MathJax in the preview; they do not break the rest of the document.
- Hidden marks survive insertion and ordinary editing, but rewriting a marked region intentionally drops that region's marks.
- The Android build starts each session at tap-to-toggle; drag-box multi-selection is a desktop/pointer feature. Use the session library's **Scan QR** to import a transferred session.

