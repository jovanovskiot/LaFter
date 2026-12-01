# flashcards.html LaTeX Conversion Guide

**Audience:** an LLM converting a LaTeX source file into a body-only fragment that renders correctly in `flashcards.html`.
**Goal:** preserve the author's content and math while rewriting only the constructs the renderer cannot handle.

---

## 0. Copy-paste prompt for the LLM

Use this at the start of the conversion task:

> You are converting a LaTeX document for `flashcards.html`. Read this entire guide first.
>
> Input: a `.tex` file or fragment.
>
> Output:
> 1. A **body-only LaTeX fragment** that can be pasted into `flashcards.html`. It must contain no preamble, no `\documentclass`, no `\usepackage`, and no `\begin{document}` / `\end{document}`.
> 2. A short **change report** after the LaTeX, listing: converted constructs, removed content, placeholders, unresolved commands, and assumptions.
>
> Rules:
> - Preserve every piece of content and the exact mathematical meaning.
> - Never invent text, numbers, or references.
> - When a construct cannot be converted safely, preserve its argument text and flag it instead of deleting it silently.
> - Prefer minimal edits. Do not reflow or reword prose.
> - Run the validation checklist in section 9 before answering.

---

## 1. Target renderer profile

`flashcards.html` is **not** a full LaTeX compiler. It uses:

- **latex.js 0.12.6** for document structure and text.
- **KaTeX 0.13** for math.
- The `article` document class, body-only.
- No preamble, no `.sty` package loading, no shell escape, no external files.

The app automatically normalizes these before rendering:

| Input | App converts to |
|---|---|
| `\(...\)` | `$...$` |
| `\[...\]` | `$$...$$` |
| `\begin{equation}...\end{equation}` | `$$...$$` |
| `\begin{equation*}...\end{equation*}` | `$$...$$` |
| `\begin{displaymath}...\end{displaymath}` | `$$...$$` |
| `\begin{align}...\end{align}` | `$$\begin{aligned}...\end{aligned}$$` |
| `\begin{align*}...\end{align*}` | `$$\begin{aligned}...\end{aligned}$$` |
| `\begin{gather}...\end{gather}`, `gather*`, `multline`, `multline*` | `$$\begin{aligned}...\end{aligned}$$` |

Inside those converted environments it also removes `\label{...}`, `\nonumber`, and `\notag`.

Consequences:

- You may leave those forms as-is. Do **not** rewrite them into a conflicting form.
- Any unsupported command that reaches latex.js can make the **entire render fail** and show raw source. The conversion must remove or rewrite all unsupported constructs.
- The app tokenizes text and math for the hide/reveal feature. Output must be valid LaTeX, not HTML.

---

## 2. Output contract

The LLM must produce:

1. **Body-only LaTeX.**
   - Remove `\documentclass`, `\usepackage`, `\begin{document}`, `\end{document}`, and all preamble commands.
   - If the source has no document environment, treat the whole input as the body.

2. **Preserved content.**
   - Keep all sections, prose, lists, tables, figures-as-text, citations-as-text, and math.
   - Keep Unicode characters (e.g. č, š, ž, α, β, Ω, µ, °).

3. **Only supported constructs or their converted equivalents.**
   - Use the capability matrix in section 3.

4. **Correct math context.**
   - New math uses `$...$` or `$$...$$`.
   - Inside existing math, do **not** add extra `$`.
   - Never put `$` inside `\[...\]`, `$$...$$`, `align*`, or `array` cells.

5. **A change report** in this form:

```text
=== CONVERSION REPORT ===
Converted: ...
Removed: ...
Placeholders: ...
Unresolved: ...
Assumptions: ...
Validation: PASS/FAIL — ...
```

---

## 3. Capability matrix

### 3.1 Supported as-is

| Category | Constructs |
|---|---|
| Sectioning | `\section`, `\subsection`, `\subsubsection`, `\paragraph`, `\subparagraph`, and their starred forms |
| Lists | `itemize`, `enumerate`, `description`, `\item` |
| Blocks | `quote`, `quotation`, `verse`, `center`, `flushleft`, `flushright`, `abstract` |
| Text formatting | `\textbf`, `\textit`, `\emph`, `\underline`, `\texttt`, `\textsc`, `\textrm`, `\textsf` |
| Simple commands | `\noindent`, `\%`, `\&`, `\_`, `\#`, `\\`, `~`, `\dots`, `\ldots`, `\verb|...|` |
| References | `\label`, `\ref` |
| Math | Standard KaTeX math, `$...$`, `$$...$$`, `\(...\)`, `\[...\]`, `equation`, `align`, `gather`, `multline`, `aligned`, `cases`, `matrix`, `array`, `split` |
| Math commands | `\frac`, `\sqrt`, `\sum`, `\int`, `\left...\right`, `\text`, `\mathrm`, `\mathbf`, `\bm`, `\mathbb`, `\mathcal`, `\operatorname`, `\vec`, `\langle`, `\rangle`, `\xrightarrow`, `\overset`, `\tag`, `\displaystyle`, `\dots`, `\ldots`, `\cdots`, Greek letters, operators, relations |

If a math command is not in KaTeX's supported set, see section 5.10.

### 3.2 Auto-normalized by the app

Leave these alone:

- `\(...\)`, `\[...\]`
- `equation`, `equation*`, `displaymath`
- `align`, `align*`, `gather`, `gather*`, `multline`, `multline*`

### 3.3 Must be converted by the LLM

| Construct | Action |
|---|---|
| `siunitx` (`\SI`, `\qty`, `\si`, `\unit`, `\num`, `\SIrange`, `\qtyrange`, `\SIlist`, `\qtylist`, `\numlist`, `\qtyproduct`, `\numproduct`, `\ang`) | Convert to math + `\mathrm` (section 5.4) |
| `\begin{framed}...\end{framed}` | `\begin{quote}...\end{quote}` (section 5.5) |
| `amsthm`/`\newtheorem` environments | `quote` + bold title (section 5.5) |
| `tabular`, `tabular*`, `tabularx`, `longtable` | KaTeX `array` or bullet list (section 5.6) |
| `table`, `figure`, `wrapfigure` floats | Unwrap; caption to italic text (section 5.6/5.7) |
| `booktabs` (`\toprule`, `\midrule`, `\bottomrule`, `\cmidrule`) | `\hline` inside `array` |
| `\multirow`, `\multicolumn` | Flatten (section 5.6) |
| `\caption` | `\textit{...}` text |
| `\href{url}{text}`, `\url{url}` | Convert to plain text + `\texttt{url}` (section 5.8) |
| `\includegraphics{...}` | Placeholder `\textit{[image: path]}` (section 5.7) |
| `\begin{multicols}{n}...\end{multicols}` | Flatten to normal flow; report (section 5.5) |
| `\textcolor{...}{...}`, `\color{...}` | Keep the text, drop the colour commands (section 5.8) |
| `\arccot` and custom math operators | `\operatorname{...}` (section 5.10) |
| `\cancel{...}` | Keep (supported); fallback: strip to its content |
| `\enquote{...}`, `\blockquote{...}`, `\textquote{...}` (csquotes) | Quoted text or `quote` block |
| `\input{...}`, `\include{...}` | Inline if content is provided; otherwise placeholder (section 5.7) |
| `\cite`, `\citep`, `\citet`, bibliography commands | `[citation]` or remove (section 5.8) |
| `\footnote{...}`, `\thanks{...}` | Parenthetical text or superscript marker (section 5.8) |
| `\minipage` | `\parbox` or flatten (section 5.5) |
| `lstlisting`, `verbatim` | Quoted `\texttt{...}` block or plain text; report (section 5.5) |
| `\eqref{...}` | `(\ref{...})` |
| `\newcommand`, `\renewcommand`, `\def`, `\DeclareMathOperator`, `\DeclareSIUnit`, `\newenvironment` | Harvest and expand (section 5.2) |

### 3.4 Must be removed

| Construct | Action |
|---|---|
| Preamble | Delete entirely |
| `\clearpage`, `\newpage`, `\pagebreak`, `\nopagebreak` | Delete |
| `\pagestyle`, `\thispagestyle`, `\fancyhead`, `\fancyfoot`, `\fancyhf`, `\headrulewidth`, `\footrulewidth` | Delete |
| `\geometry`, `\hypersetup`, `\graphicspath`, `\setlength{\headheight}` | Delete |
| `\tableofcontents` | Delete or replace with a manual list; report |
| `\maketitle`, `\title`, `\author`, `\date` | Replace `\maketitle` with a centered title block (section 5.9) |
| `\vfill`, `\hfill` | Delete or replace with a space; report |
| `\index{...}` | Delete; report |
| `\bibliography`, `\bibliographystyle`, `\printbibliography`, `thebibliography` | Delete; report |

---

## 4. Conversion algorithm

Work in this order. Do not skip the definition-harvesting step.

1. **Isolate the body.**
   - If `\begin{document}` and `\end{document}` exist, take only the text between them.
   - Otherwise treat the whole input as the body.
   - Delete the preamble and document environments from the output.

2. **Harvest definitions from the preamble.**
   - `\newcommand`, `\renewcommand`, `\providecommand`, `\def`, `\let`.
   - `\DeclareMathOperator`.
   - `\DeclareSIUnit`.
   - `\newtheorem`, `\newenvironment`.
   - `\title`, `\author`, `\date`.
   - Record them in dictionaries before deleting the preamble.

3. **Expand user macros in the body.**
   - Zero-argument macros: textual substitution.
   - Macros with arguments: substitute arguments into the body.
   - Optional arguments: handle simple cases; if too complex, preserve the argument text and report.
   - Operators: convert to `\operatorname`.
   - Units: add to the unit dictionary.

4. **Convert unsupported environments.**
   - `framed` → `quote`.
   - theorem-like → `quote` + bold title.
   - unknown → `quote` or flatten; report.

5. **Convert floats, tables, and figures.**
   - Unwrap `table`, `figure`, `wrapfigure`.
   - Convert simple `tabular` to `array`; complex tables to bullet lists.
   - Convert captions to italic text.
   - Convert local images to placeholders.

6. **Convert siunitx.**
   - Use the number/unit grammar in section 5.4.
   - Wrap in `$...$` only when outside math.

7. **Remove page/layout noise.**
   - `\clearpage`, `\newpage`, headers/footers, `\tableofcontents`, document metadata.
   - Replace `\maketitle` with a centered title block.

8. **Fix math.**
   - `\bm` is supported; keep it (fallback `\boldsymbol` only if needed).
   - custom operators → `\operatorname`.
   - strip `\label` inside math (except where the app already handles it).
   - remove nested `$` inside math.
   - convert `\text` outside math to plain text.

9. **Escape text-mode specials.**
   - `%` → `\%`, `&` → `\&`, `_` → `\_`, `#` → `\#`, literal `$` → `\$`.
   - Do not escape `_`/`^`/`&` inside math or alignment.

10. **Validate and report.**
    - Run every check in section 9.
    - Report every change, placeholder, and unresolved command.

---

## 5. Rules by category

### 5.1 Body and preamble

- Output only the body.
- Comments (`% ...`) may remain, but ensure a literal percent in text is `\%` and a literal percent in math is `\%`.
- Do not leave `\documentclass`, `\usepackage`, `\begin{document}`, `\end{document}`, `\begin{filecontents}`, or package-specific setup.
- If the source is already a fragment, do not wrap it in a document environment.

### 5.2 Definitions, macros, and operators

Harvest from the preamble before deleting it.

**Simple macros**

```latex
\newcommand{\R}{\mathbb{R}}
\newcommand{\vect}[1]{\mathbf{#1}}
\def\ket#1{|#1\rangle}
```

Replace every use:

```latex
\R          -> \mathbb{R}
\vect{v}    -> \mathbf{v}
\ket{\psi}  -> |\psi\rangle
```

Handle optional arguments only when the pattern is simple:

```latex
\newcommand{\foo}[2][x]{#1 + #2}
\foo{y}     -> x + y
\foo[z]{y}  -> z + y
```

If a macro is recursive, condition-based, or too complex, replace it with its argument text and report it. Never leave an undefined macro in the output.

**Math operators**

```latex
\DeclareMathOperator{\arccot}{arccot}
\DeclareMathOperator*{\argmax}{arg\,max}
```

Replace:

```latex
\arccot{x}   -> \operatorname{arccot}(x)
\argmax_{x}  -> \operatorname*{arg\,max}_{x}
```

If `\operatorname*` is not accepted, use `\operatorname` without the star and report.

**SI units**

```latex
\DeclareSIUnit{\curie}{Ci}
\DeclareSIUnit{\rad}{rad}
\DeclareSIUnit{\year}{a}
\DeclareSIUnit\milli{\text{m}}
```

Add each to the unit dictionary. See section 5.4.

**Theorem environments**

```latex
\newtheorem{theorem}{Theorem}[section]
\newtheorem*{remark}{Remark}
```

Convert uses:

```latex
\begin{theorem}[Name]
...
\end{theorem}
```

to:

```latex
\begin{quote}
\textbf{Theorem 2.1.} (Name)\\
...
\end{quote}
```

Numbering rules:

- `[section]` → `section.number`
- `[subsection]` → `section.subsection.number`
- no optional counter → sequential integer
- starred theorem → no number
- If the source uses `\renewcommand{\the...}{...}`, do not try to reproduce arbitrary formatting; use the simple numbering above and report.

Proof:

```latex
\begin{proof}
...
\end{proof}
```

→

```latex
\begin{quote}
\textit{Proof.}\\
...
\end{quote}
```

If an environment looks theorem-like but is not defined in the preamble (`definition`, `lemma`, `corollary`, `example`, `remark`, `claim`, `note`, `proposition`), treat it generically: `quote` + bold title, sequential numbering, report.

**New environments**

```latex
\newenvironment{mybox}{\begin{quote}}{\end{quote}}
```

Replace `\begin{mybox}...\end{mybox}` with the begin/end bodies. If the definition is only formatting, inline that formatting. If it is too complex, flatten to `quote` and report.

### 5.3 Math context

- Inline math: `$...$`.
- Display math: `$$...$$`.
- Inside math, never write `$`.
- Outside math, wrap any math fragment you create in `$...$` or `$$...$$`.
- Do not put `$` inside `\[...\]`, `$$...$$`, `align*`, or `array` cells.
- `\text{...}` is valid **only inside math**. Outside math, use plain text.
- `\mathrm{...}` is for upright text/units inside math.
- Do not nest math inside `\text{...}`. Use separate `\text{...}` groups or `\mathrm{...}`.
- Keep punctuation outside math where it belongs: `... $x = 1$.` not `... $x = 1.$`

### 5.4 siunitx conversion

Recognize these commands (all may have optional `[...]` arguments, which are ignored unless they change meaning):

- `\SI{number}{unit}`, `\qty{number}{unit}`
- `\si{unit}`, `\unit{unit}`
- `\num{number}`
- `\SIrange{from}{to}{unit}`, `\qtyrange{from}{to}{unit}`
- `\SIlist{a;b;c}{unit}`, `\qtylist{a;b;c}{unit}`, `\numlist{a;b;c}`
- `\qtyproduct{a x b}{unit}`, `\numproduct{a x b}`
- `\complexnum{...}`, `\complexqty{...}{unit}` → convert as a complex number in `\mathrm`/math; if too complex, keep the text and report
- `\ang{number}`
- `\DeclareSIUnit{\name}{text}`

#### 5.4.1 Numbers

Convert to math numbers:

| siunitx | Math |
|---|---|
| `123` | `123` |
| `1.23` | `1.23` |
| `1,23` | `1{,}23` |
| `1.23e4` | `1.23 \times 10^{4}` |
| `1,23e4` | `1{,}23 \times 10^{4}` |
| `e4` | `10^{4}` |
| `e-3` | `10^{-3}` |
| `-1.2e-3` | `-1.2 \times 10^{-3}` |
| `1.23(4)` | `1.23(4)` or `1.23 \pm 0.04` |
| `1--2` | `1\text{--}2` |
| `1 to 2` | `1\text{ to }2` |

Rules:

- Preserve the sign.
- In math, use `{,}` for a decimal comma to avoid punctuation spacing.
- The exponent letter is `e` (case-insensitive in siunitx); convert to `\times 10^{...}`.
- Do not invent units or digits.
- If a number is unitless, keep just the number.

#### 5.4.2 Units

Parse the unit argument with a **brace-aware** parser. Do not use a single regex over the whole document for nested units.

Token rules:

- **Prefix + unit**
  - `\kilo\meter` → `km`
  - `\milli\gram` → `mg`
  - `\micro\watt` → `\mu\mathrm{W}`
  - `\mega\electronvolt` → `MeV`
  - `\giga\electronvolt` → `GeV`
  - `\centi\meter` → `cm`
- **Powers**
  - `\square\meter` → `m^2`
  - `\cubic\meter` → `m^3`
  - `\meter\squared` → `m^2`
  - `\meter\cubed` → `m^3`
  - `\per\square\meter` → `m^{-2}`
- **Reciprocals**
  - `\per\second` → `s^{-1}`
  - `\per\gram\per\second` → `g^{-1}s^{-1}`
  - `\per\square\meter\per\second` → `m^{-2}s^{-1}`
- **Ratios**
  - `\meter\per\second` → `m/s`
  - `\joule\per\square\meter\per\second` → `J\,m^{-2}\,s^{-1}` or `J/(m^2 s)`
  - `\kilo\gram\per\cubic\meter` → `kg/m^3`
- **Literal units**
  - `{u}` → `u`
  - `{MeV}` → `MeV`
  - `{Bq}` → `Bq`
  - `{Gy}` → `Gy`
  - `{mSv}` → `mSv`
  - `{let}` / `{dni}` / `{dni/leto}` / `{s/dan}` → upright text
  - `{\text{delec}}` → `\text{delec}`
  - `{\text{ atomov}}` → `\text{ atomov}`
- **Fractions in units**
  - `\frac{\mega\electronvolt}{\centi\meter^2\second}` → `\frac{MeV}{cm^2\,s}`
- **Special units**
  - `\clight` → `c`
  - `\clight\squared` → `c^2`
  - `\percent` → `\%`
  - `\degree` → `^\circ`
  - `\celsius` → `^\circ\mathrm{C}`
  - `\steradian` → `sr`
  - `\rad` → `rad`
  - `\curie` → `Ci`
  - `\rem` → `rem`
  - `\angstrom` → `Å`
- **Unknown unit macros**
  - If a unit macro is not in the dictionary and has no definition, render its name upright: `\foo` → `\mathrm{foo}`, and report it.
  - Never leave an undefined unit macro.

Apply the conversion to the unit, then wrap the whole quantity in math:

| Source | Context | Output |
|---|---|---|
| `\SI{4.94}{\mega\electronvolt}` | text | `$4.94\ \mathrm{MeV}$` |
| `\SI{4.94}{\mega\electronvolt}` | inside `\[...\]` | `4.94\ \mathrm{MeV}` |
| `\SI{226.0254}{u}` | inside math | `226.0254\ \mathrm{u}` |
| `\SI{6e5}{\per\gram\per\second}` | text | `$6\times10^{5}\ \mathrm{g^{-1}s^{-1}}$` |
| `\SI{931.5}{\mega\electronvolt\per\clight\squared}` | inside math | `931.5\ \mathrm{MeV}/c^2` |
| `\SI{1.602e-13}{\joule}` | inside math | `1.602\times10^{-13}\ \mathrm{J}` (no `$` inside math) |
| `\SI{0.0053}{}` | inside math | `0.0053` |
| `\si{\per\square\meter}` | text | `$\mathrm{m^{-2}}$` |
| `\si{\kilo\electronvolt}` | text | `$\mathrm{keV}$` |
| `\num{5.556e4}` | text | `$5.556\times10^{4}$` |
| `\SIlist{0;45;90;180}{\degree}` | text | `$0^\circ,45^\circ,90^\circ,180^\circ$` |
| `\ang{20}` | text | `$20^\circ$` |

**Important context rule:** the middle column matters. If the source is already inside math, emit only `value\ \mathrm{unit}`; adding `$` inside `\[...\]` or `align*` will break the math.

#### 5.4.3 Unit dictionary (generic)

**SI prefixes**

| Macro | Symbol | Macro | Symbol |
|---|---|---|---|
| `\quecto` | q | `\deci` | d |
| `\ronto` | r | `\deca` | da |
| `\yocto` | y | `\hecto` | h |
| `\zepto` | z | `\kilo` | k |
| `\atto` | a | `\mega` | M |
| `\femto` | f | `\giga` | G |
| `\pico` | p | `\tera` | T |
| `\nano` | n | `\peta` | P |
| `\micro` | µ | `\exa` | E |
| `\milli` | m | `\zetta` | Z |
| `\centi` | c | `\yotta` | Y |

**Common units**

| Macro | Symbol | Macro | Symbol |
|---|---|---|---|
| `\meter` | m | `\gram` | g |
| `\second` | s | `\ampere` | A |
| `\kelvin` | K | `\mole` | mol |
| `\candela` | cd | `\litre`/`\liter` | L |
| `\electronvolt` | eV | `\joule` | J |
| `\watt` | W | `\newton` | N |
| `\pascal` | Pa | `\hertz` | Hz |
| `\coulomb` | C | `\volt` | V |
| `\ohm` | Ω | `\farad` | F |
| `\siemens` | S | `\weber` | Wb |
| `\tesla` | T | `\henry` | H |
| `\lumen` | lm | `\lux` | lx |
| `\becquerel` | Bq | `\gray` | Gy |
| `\sievert` | Sv | `\katal` | kat |
| `\minute` | min | `\hour` | h |
| `\day` | d | `\year` | a |
| `\curie` | Ci | `\rad` | rad |
| `\rem` | rem | `\steradian` | sr |
| `\angstrom` | Å | `\barn` | b |

Custom units (`\DeclareSIUnit`) override or extend this table. Harvest them first.

### 5.5 Text-mode environments

| Source | Output |
|---|---|
| `\begin{framed}...\end{framed}` | `\begin{quote}...\end{quote}` |
| `\begin{abstract}...\end{abstract}` | keep (article class supports it) |
| `\begin{center}...\end{center}` | keep |
| `\begin{flushleft}...\end{flushleft}` | keep |
| `\begin{flushright}...\end{flushright}` | keep |
| `\begin{quote}...\end{quote}` | keep |
| `\begin{quotation}...\end{quotation}` | keep |
| `\begin{verse}...\end{verse}` | keep |
| `\begin{itemize}...\end{itemize}` | keep |
| `\begin{enumerate}...\end{enumerate}` | keep |
| `\begin{description}...\end{description}` | keep |
| `\begin{multicols}{n}...\end{multicols}` | Flatten to normal flow (multicols is a package environment); report |
| `\begin{verbatim}...\end{verbatim}`, `\begin{verbatim*}...\end{verbatim*}` | Convert to `\begin{quote}\texttt{...}\end{quote}` with escaped special characters; report |
| `\begin{lstlisting}...\end{lstlisting}`, `\begin{minted}...\end{minted}` | Same as `verbatim`; report |
| `\lstinline{...}`, `\mintinline{...}` | `\texttt{...}`; report |
| `\begin{minipage}{w}...\end{minipage}` | `\parbox{w}{...}` if simple; otherwise flatten and report |
| unknown environment | `quote` or flatten; report |

Do not leave unknown `\begin{...}` / `\end{...}` pairs. Every environment must be supported or converted.

### 5.6 Tables

#### Simple tables

Use an `array` when the table has:

- ordinary rows and columns,
- no nested tables,
- no multi-page structure,
- no complex colored cells,
- no `\multirow` spanning many rows.

Algorithm:

1. Extract the `tabular` column spec.
2. Expand `*{n}{spec}`.
3. Convert the spec to `array`:
   - keep `l`, `c`, `r`
   - `p{...}`, `m{...}`, `b{...}` → `l` or `c`
   - `X` (tabularx) → `l` or `c`
   - `S` (siunitx) → `c`
   - remove `|`, `@{}`, `!{}`, `>{}`, `<{}`
   - if the result is invalid, use one `c` per column
4. Split rows on `\\` outside braces and math.
5. Split cells on `&` outside braces and math.
6. Replace rules:
   - `\toprule`, `\midrule`, `\bottomrule`, `\hline` → `\hline`
   - `\cmidrule`, `\cline`, `\hhline{...}` → `\hline` and report
7. Flatten spans and colours:
   - `\multicolumn{n}{align}{content}` → `content` in the first affected cell; leave other cells empty; report
   - `\multirow{n}{width}{content}` → `content` in the first row; leave following rows empty; report
   - `\rowcolor{...}`, `\cellcolor{...}`, `\columncolor{...}`, `\arrayrulecolor{...}` → delete the colour command, keep the cell text; report
   - `\diagbox{a}{b}`, `\makecell{...}`, `\thead{...}` → keep the argument text and report
8. Cell content:
   - remove surrounding `$...$` (the whole array is already math)
   - convert `\SI`/`\si`/`\num` to math **without** `$`
   - wrap prose/spaces in `\text{...}`
   - escape `&` as `\&` only for literal ampersands inside cells
9. Emit:

```latex
\begin{center}
\textit{Caption text.}

$$
\begin{array}{ccc}
\hline
... \\
\hline
\end{array}
$$
\end{center}
```

Example:

```latex
\begin{table}[h!]
\centering
\caption{Values.}
\begin{tabular}{c c c}
\toprule
\textbf{Angle} & $\sin(x)$ & $\cos(x)$ \\
\midrule
\SI{0}{\degree} & 0 & 1 \\
\SI{30}{\degree} & $1/2$ & $\sqrt{3}/2$ \\
\bottomrule
\end{tabular}
\end{table}
```

→

```latex
\begin{center}
\textit{Values.}

$$
\begin{array}{ccc}
\hline
\text{Angle} & \sin(x) & \cos(x) \\
\hline
0^\circ & 0 & 1 \\
30^\circ & \frac{1}{2} & \frac{\sqrt{3}}{2} \\
\hline
\end{array}
$$
\end{center}
```

#### Complex tables

Convert to a bullet list when the table has nested tables, many multi-row spans, colored cells, `\diagbox`, or content that would be unreadable in an `array`:

```latex
\begin{center}
\textit{Caption text.}
\end{center}
\begin{itemize}
\item \textbf{Row 1:} cell 1; cell 2; cell 3
\item \textbf{Row 2:} cell 1; cell 2; cell 3
\end{itemize}
```

Preserve every cell's content. Do not silently drop a table.

#### Floats around tables

- Remove `\begin{table}[...]` and `\end{table}`.
- Remove `\centering` inside the float; use `center` if needed.
- `\caption{...}` → `\textit{...}` before the table.
- `\label{...}` inside a float → remove; report.
- `\begin{table*}` → same handling.

### 5.7 Figures, images, captions, and files

- `\begin{figure}[...]...\end{figure}` → unwrap the contents.
- `\begin{figure*}...\end{figure*}`, `\begin{sidewaysfigure}...\end{sidewaysfigure}` → unwrap.
- `\begin{wrapfigure}...\end{wrapfigure}` → unwrap.
- `\includegraphics[opts]{...}` → `\textit{[image: path]}`. The renderer is body-only and does not load `graphicx`, so even a remote URL should become a placeholder unless the app explicitly loads the package. Report the original path/URL.
- `\caption{...}`, `\captionof{type}{...}`, `\subcaption{...}` → `\textit{...}`.
- `\label{...}` inside a float → remove; report.
- `\graphicspath{...}` → delete.
- `\input{file}`, `\include{file}`, `\subfile{file}`, `\import{dir}{file}`:
  - If the file content was provided to you, inline it.
  - Otherwise output `\textit{[file: file.tex]}` and report.
- `\begin{filecontents}...\end{filecontents}` → delete; report.

### 5.8 References, citations, links, colours, and notes

- Keep `\label{...}` and `\ref{...}` for sections, equations, and converted content where the target still exists.
- If a `\ref` target was removed (e.g. a deleted table), replace with `[?]` and report.
- `\eqref{...}` → `(\ref{...})`.
- `\cite{...}`, `\citep{...}`, `\citet{...}`, `\parencite{...}`, `\textcite{...}`, `\autocite{...}` → `[citation]` or the citation key in brackets; report.
- `\bibliography{...}`, `\bibliographystyle{...}`, `\printbibliography`, `thebibliography`, `\addbibresource{...}` → delete; report.
- `\href{url}{text}` → `text (\texttt{url})`; report.
- `\url{url}` → `\texttt{url}`; report.
- `\hyperref[label]{text}` → `text`; report.
- `\autoref{...}`, `\cref{...}`, `\Cref{...}`, `\nameref{...}`, `\vref{...}` → `\ref{...}`; report.
- `\pageref{...}` → delete; report.
- `\textcolor{colour}{text}` → `text`; drop the colour; report.
- `\color{colour}` → delete; report.
- `\enquote{...}`, `\blockquote{...}`, `\textquote{...}` → quoted text or `quote` block; report.
- `\footnote{text}` → ` (text)` at the point of use; if multiple, add a simple superscript number and a note list at the end; report.
- `\thanks{text}` → ` (text)`.
- `\textsuperscript{text}` / `\textsubscript{text}` → `text` (or `^{\text{...}}` inside math); report.
- `\index{...}` → delete; report.
- `\gls{...}`, `\acrshort{...}`, etc. → replace with the acronym/term text if known from the preamble; otherwise keep the argument text and report.

### 5.9 Page layout, headers, and titles

Delete:

- `\clearpage`, `\newpage`, `\pagebreak`, `\nopagebreak`
- `\pagestyle{...}`, `\thispagestyle{...}`
- `\fancyhead`, `\fancyfoot`, `\fancyhf`, `\lhead`, `\chead`, `\rhead`, `\lfoot`, `\cfoot`, `\rfoot`
- `\headrulewidth`, `\footrulewidth`, `\setlength{\headheight}{...}`
- `\geometry{...}`, `\hypersetup{...}`, `\graphicspath{...}`, `\DeclareGraphicsExtensions{...}`, `\captionsetup{...}`, `\sisetup{...}`, `\setlist{...}`, `\setlength{...}{...}`, `\addbibresource{...}` → delete; report
- `\setcounter{...}{...}`, `\addtocounter{...}{...}`, `\stepcounter{...}` → delete; report (numbering will restart naturally)
- `\vfill`, `\hfill`
- `\tableofcontents` (or replace with a manual list of sections if the user needs it; report)
- `\listoffigures`, `\listoftables`
- `\begin{titlepage}...\end{titlepage}` → delete the environment and keep or drop the title content; report

Titles:

- Harvest `\title{...}`, `\author{...}`, `\date{...}` from the preamble.
- If the body contains `\maketitle`, replace it with:

```latex
\begin{center}
{\Large\textbf{Title}}\\[1em]
Author\\
Date
\end{center}
```

- If `\maketitle` is absent, remove the harvested title/author/date commands.
- Remove the original `\title`, `\author`, `\date` declarations.

### 5.10 Math fixes

| Source | Output |
|---|---|
| `\bm{x}` | keep (supported); fallback `\boldsymbol{x}` |
| `\arccot` or custom operator | `\operatorname{...}` (from `\DeclareMathOperator`) |
| `\cancel{x}` | keep (supported) |
| `\text{...}` outside math | plain text without `\text` |
| `\eqref{x}` in math | `(\ref{x})` |
| `\label{...}` inside math | remove; report |
| `\nonumber`, `\notag` inside math | remove |
| `\intertext{...}` | split into separate display math blocks or convert to `\text{...}`; report |
| `\begin{alignat}...\end{alignat}` | convert to `$$\begin{aligned}...\end{aligned}$$`; report |
| `\begin{eqnarray}...\end{eqnarray}` | convert to `$$\begin{aligned}...\end{aligned}$$`; report |
| `\begin{dcases}...\end{dcases}` | convert to `\begin{cases}...\end{cases}`; report |
| `\begin{multlined}...\end{multlined}` | convert to `\begin{aligned}...\end{aligned}`; report |
| `\substack{...}` | keep (KaTeX supports it) |
| `\stackrel{a}{b}`, `\overset{a}{b}`, `\underset{a}{b}` | keep |
| `\xrightarrow{...}`, `\xleftarrow{...}` | keep; if rejected, `\overset{...}{\longrightarrow}` |

General rule: if a math command is not supported by KaTeX 0.13, preserve its arguments and replace the command with `\operatorname{name}` or `\text{name}` as a last resort; report it.

### 5.11 Text-mode escaping

In text mode:

- `%` → `\%`
- `&` → `\&`
- `_` → `\_`
- `#` → `\#`
- literal `$` → `\$`
- literal `{` / `}` → `\{` / `\}`
- `~` → keep as non-breaking space (or `\ ` if the renderer prefers)
- `\\` → line break
- `\dots`, `\ldots` are supported in text; keep them
- `\cdots` outside math → `\dots` or `...`; report
- `\textsuperscript{...}` / `\textsubscript{...}` → plain text; report

In math mode:

- `_`, `^`, `&` are syntax; do not escape them.
- `%` starts a comment; use `\%` for a literal percent.
- `$` must not appear inside math.

### 5.12 Unknown commands and degradation

- Unknown command with braces: keep the brace content as text, drop the command, report.
  - `\foo{bar}` → `bar`
- Unknown command without braces: drop it or keep its name as text, report.
  - `\foo` → `[foo]`
- Unknown block environment: convert to `quote` (or flatten), report.
- Unknown math command: keep the arguments and use `\operatorname{name}` or `\text{name}`, report.
- Never leave a command that is known to break the renderer.
- Never silently delete content.

---

## 6. Validation checklist

Run every check before returning the answer. If any fails, fix it and re-run.

### 6.1 Forbidden leftovers

Search the output for these and remove/convert them. Use the same list to scan the source before you start, so you know what needs handling:

```text
\documentclass
\usepackage
\begin{document}
\end{document}
\SI
\si
\qty
\unit
\num
\SIlist
\qtylist
\SIrange
\qtyrange
\numlist
\qtyproduct
\numproduct
\complexnum
\complexqty
\ang
\DeclareSIUnit
\begin{framed}
\end{framed}
\begin{table}
\begin{tabular}
\begin{tabularx}
\begin{longtable}
\begin{figure}
\begin{figure*}
\begin{sidewaysfigure}
\begin{wrapfigure}
\begin{multicols}
\begin{multicols*}
\begin{minipage}
\begin{verbatim}
\begin{verbatim*}
\begin{lstlisting}
\begin{minted}
\lstinline
\mintinline
\begin{proof}
\begin{theorem}
\begin{lemma}
\begin{definition}
\begin{example}
\begin{remark}
\begin{corollary}
\begin{proposition}
\begin{claim}
\begin{note}
\begin{alignat}
\begin{eqnarray}
\begin{dcases}
\toprule
\midrule
\bottomrule
\cmidrule
\cline
\hhline
\multirow
\multicolumn
\rowcolor
\cellcolor
\columncolor
\arrayrulecolor
\diagbox
\makecell
\thead
\caption
\captionof
\subcaption
\includegraphics
\href
\url
\textcolor
\color
\footnote
\thanks
\textsuperscript
\textsubscript
\eqref
\pageref
\autoref
\cref
\Cref
\nameref
\vref
\enquote
\blockquote
\textquote
\arccot
\clearpage
\newpage
\pagestyle
\fancyhead
\fancyfoot
\geometry
\tableofcontents
\maketitle
\input
\include
\subfile
\import
\cite
\citep
\citet
\autocite
\bibliography
\printbibliography
\addbibresource
\setlist
\sisetup
\captionsetup
\setlength
\setcounter
\addtocounter
\stepcounter
\DeclareGraphicsExtensions
```

Also search for any user macro or operator you did not resolve.

### 6.2 Structure checks

- Every `\begin{...}` has a matching `\end{...}`.
- Braces are balanced.
- Commands with arguments still have their arguments.
- No orphan `\item` outside a list.
- No `\end{...}` without a matching `\begin{...}`.

### 6.3 Math checks

- Every `$` is closed.
- No `$` inside `\[...\]`, `$$...$$`, `align*`, `aligned`, or `array` cells.
- `\text{...}` appears only inside math.
- No nested math inside `\text{...}`.
- Units use `\mathrm{...}` or `\text{...}`, not raw text inside math.
- `\operatorname` is used for custom operators.

### 6.4 Text checks

- Literal `%`, `&`, `_`, `#` are escaped in text.
- No raw `\text{}` outside math.
- No raw underscores in prose.
- Unicode characters are intact.

### 6.5 Content checks

- All section headings, prose, lists, table cells, captions, citations, and footnotes are preserved or explicitly reported.
- No content was silently dropped.
- Images/files/tables that were replaced have placeholders and report entries.
- Removed page/layout commands are listed.

---

## 7. Report template

After the LaTeX fragment, add:

```text
=== CONVERSION REPORT ===

Converted:
- siunitx: N \SI, N \si, N \num, ...
- framed: N environments -> quote
- tables: N simple -> array, N complex -> bullet list
- theorem environments: ...
- custom macros/operators: ...

Removed:
- preamble lines: ...
- page/layout commands: ...
- bibliography commands: ...
- other: ...

Placeholders:
- images: ...
- input/include files: ...
- dropped/unsupported floats: ...

Unresolved:
- \... (reason)
- ...

Assumptions:
- theorem numbering: ...
- table column mapping: ...
- citation replacement: ...
- units: ...

Validation: PASS/FAIL
- forbidden leftovers: none / list
- structure: OK / list
- math: OK / list
- content: OK / list
```

---

## 8. Worked examples

### 8.1 siunitx in text and math

Source:

```latex
Pri razpadu se sprosti \SI{4.94}{\mega\electronvolt} energije.
\[ T = \SI{0.0053}{} \cdot \SI{931.5}{\mega\electronvolt} = \SI{4.94}{\mega\electronvolt} \]
```

Output:

```latex
Pri razpadu se sprosti $4.94\ \mathrm{MeV}$ energije.
\[ T = 0.0053 \cdot 931.5\ \mathrm{MeV} = 4.94\ \mathrm{MeV} \]
```

### 8.2 Custom operator

Source:

```latex
\DeclareMathOperator{\arccot}{arccot}
\[ \phi = \arccot(4.55) \]
```

Output:

```latex
\[ \phi = \operatorname{arccot}(4.55) \]
```

### 8.3 Framed block

Source:

```latex
\begin{framed}
\noindent \textbf{Formula:} \\
\[ E = mc^2 \]
\end{framed}
```

Output:

```latex
\begin{quote}
\noindent \textbf{Formula:} \\
\[ E = mc^2 \]
\end{quote}
```

### 8.4 Theorem environment

Source:

```latex
\newtheorem{theorem}{Theorem}[section]
\begin{theorem}[Pythagoras]
For a right triangle, \(a^2+b^2=c^2\).
\end{theorem}
```

Output:

```latex
\begin{quote}
\textbf{Theorem 2.1.} (Pythagoras)\\
For a right triangle, \(a^2+b^2=c^2\).
\end{quote}
```

### 8.5 Simple table

Source:

```latex
\begin{table}[h!]
\centering
\caption{Values.}
\begin{tabular}{c c}
\toprule
\textbf{Angle} & $\sin(x)$ \\
\midrule
\SI{0}{\degree} & 0 \\
\SI{30}{\degree} & $1/2$ \\
\bottomrule
\end{tabular}
\end{table}
```

Output:

```latex
\begin{center}
\textit{Values.}

$$
\begin{array}{cc}
\hline
\text{Angle} & \sin(x) \\
\hline
0^\circ & 0 \\
30^\circ & \frac{1}{2} \\
\hline
\end{array}
$$
\end{center}
```

### 8.6 Unknown construct

Source:

```latex
\weirdcommand{important text}
\begin{unknownbox}
More text.
\end{unknownbox}
```

Output:

```latex
important text
\begin{quote}
More text.
\end{quote}
```

Report:

```text
Unresolved:
- \weirdcommand (unknown; kept argument text)
- unknownbox (unknown environment; converted to quote)
```

---

## 9. Generic unit dictionary

Use this as a base. Harvest `\DeclareSIUnit` definitions first; they override this table.

### 9.1 Prefixes

| Macro | Symbol | Macro | Symbol |
|---|---|---|---|
| `\quecto` | q | `\deci` | d |
| `\ronto` | r | `\deca` | da |
| `\yocto` | y | `\hecto` | h |
| `\zepto` | z | `\kilo` | k |
| `\atto` | a | `\mega` | M |
| `\femto` | f | `\giga` | G |
| `\pico` | p | `\tera` | T |
| `\nano` | n | `\peta` | P |
| `\micro` | µ | `\exa` | E |
| `\milli` | m | `\zetta` | Z |
| `\centi` | c | `\yotta` | Y |

### 9.2 Base and derived units

| Macro | Symbol | Macro | Symbol |
|---|---|---|---|
| `\meter` | m | `\gram` | g |
| `\second` | s | `\ampere` | A |
| `\kelvin` | K | `\mole` | mol |
| `\candela` | cd | `\litre` / `\liter` | L |
| `\electronvolt` | eV | `\joule` | J |
| `\watt` | W | `\newton` | N |
| `\pascal` | Pa | `\hertz` | Hz |
| `\coulomb` | C | `\volt` | V |
| `\ohm` | Ω | `\farad` | F |
| `\siemens` | S | `\weber` | Wb |
| `\tesla` | T | `\henry` | H |
| `\lumen` | lm | `\lux` | lx |
| `\becquerel` | Bq | `\gray` | Gy |
| `\sievert` | Sv | `\katal` | kat |
| `\minute` | min | `\hour` | h |
| `\day` | d | `\year` | a |
| `\curie` | Ci | `\rad` | rad |
| `\rem` | rem | `\steradian` | sr |
| `\angstrom` | Å | `\barn` | b |

### 9.3 Construction rules

- Prefix + unit: concatenate symbols (`\kilo\meter` → `km`).
- `\square` / `\cubic` before a unit: exponent (`\square\meter` → `m^2`).
- `\squared` / `\cubed` after a unit: exponent (`\meter\squared` → `m^2`).
- `\per` before a unit: reciprocal (`\per\second` → `s^{-1}`).
- Multiple units: join with `\,` inside math (`\mega\electronvolt\square\centi\meter\per\gram` → `MeV\,cm^2/g`).
- Literal braces are upright text: `{MeV}` → `\mathrm{MeV}`; `{\text{atoms}}` → `\text{atoms}`.
- Greek-letter units: use math commands, e.g. `\Omega` for Ω, `\mu` for µ, `^\circ` for °.
- Other non-ASCII symbols: use `\text{...}` rather than raw Unicode inside `\mathrm`.
- `\clight` → `c`.
- `\percent` → `\%`; `\degree` → `^\circ`.

---

## 10. Non-goals

This guide does **not** claim to support:

- arbitrary `.sty` packages or package options,
- TikZ/PGFPlots,
- external bibliography databases,
- arbitrary `\input`/`\include` expansion without the file content,
- local images without a URL,
- exact visual fidelity for boxes, floats, headers, or page layout.

It **does** aim to preserve the prose, structure, math, and data of the source in a form that `flashcards.html` can render and tokenize.

---

## 11. Final instruction to the LLM

Before returning:

1. Re-read the output from top to bottom.
2. Run the forbidden-leftover search and the structure/math/content checks.
3. Confirm no content was silently removed.
4. Confirm every placeholder and unresolved item is in the report.
5. Return the body-only LaTeX fragment, then the report.
