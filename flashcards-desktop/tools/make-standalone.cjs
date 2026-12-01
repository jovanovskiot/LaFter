#!/usr/bin/env node
// Build the single-file browser edition from the Tauri frontend in dist/.
//
// The desktop app is the source of truth for the interface; this script folds
// index.html, styles.css, store.js, app.js and the vendor libraries into one
// self-contained HTML file that works offline from the local filesystem.
//
// It also exposes window.__flashcardsReadAsset so the app's "Save as .html"
// button can still rebuild a portable copy when the page is opened through
// file://, where fetch() of sibling assets is unavailable.

const fs = require("fs");
const path = require("path");

const desktop = path.resolve(__dirname, "..");
const dist = path.join(desktop, "dist");
const outFile = path.resolve(desktop, "..", "flashcards-mathjax.html");
const indexFile = path.resolve(desktop, "..", "index.html");

const read = (file) => fs.readFileSync(path.join(dist, file), "utf8");
const escapeScript = (source) => source.replace(/<\/script/gi, "<\\/script");
// Replacement functions keep `$&`, `$'` and friends in the source literal.
const replaceOnce = (html, find, build, label) => {
  if (!html.includes(find)) throw new Error("missing marker: " + label);
  return html.replace(find, () => build());
};

const index = read("index.html");
const css = read("styles.css");
const store = read("store.js");
const app = read("app.js");

let html = index;

// Stylesheet -> inline <style>
html = replaceOnce(
  html,
  '<link rel="stylesheet" href="styles.css">',
  () => `<style>\n${css}\n</style>`,
  "stylesheet link"
);

// Any vendor <script src="vendor/..."> -> inline script.
html = html.replace(
  /<script\b[^>]*\bsrc="(vendor\/[^"]+)"[^>]*><\/script>/g,
  (tag, src) => `<script>\n${escapeScript(read(src))}\n</script>`
);

// jsPDF is loaded lazily by the app; inline it so PDF export works offline.
html = replaceOnce(
  html,
  '<script src="store.js"></script>',
  () => `<script>\n${escapeScript(read("vendor/jspdf.umd.min.js"))}\n</script>\n    <script src="store.js"></script>`,
  "jspdf insertion"
);

// Store and app scripts, with the asset accessor used by Save as .html.
const assets = { "index.html": index, "styles.css": css, "store.js": store, "app.js": app };
const assetSource = JSON.stringify(assets).replace(/<\/script/gi, "<\\/script");
const shim = `window.__flashcardsReadAsset = (function () {
            var assets = ${assetSource};
            return function (name) { return assets[name]; };
        })();`;

html = replaceOnce(
  html,
  '<script src="store.js"></script>',
  () => `<script>\n${escapeScript(store)}\n</script>`,
  "store script"
);
html = replaceOnce(
  html,
  '<script src="app.js"></script>',
  () => `<script>\n${shim}\n</script>\n    <script>\n${escapeScript(app)}\n</script>`,
  "app script"
);

fs.writeFileSync(outFile, html);
// GitHub Pages serves index.html from the repository root; keep the two in
// lockstep so a Pages copy never drifts from the released build.
fs.writeFileSync(indexFile, html);
console.log(JSON.stringify({
  out: path.relative(desktop, outFile),
  index: path.relative(desktop, indexFile),
  bytes: html.length
}));
