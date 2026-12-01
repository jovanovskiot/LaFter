const fs = require("fs");
const path = require("path");
const srcPath = process.argv[2];
const outDir = process.argv[3];
const html = fs.readFileSync(srcPath, "utf8");

const styleMatch = /<style>([\s\S]*?)<\/style>/.exec(html);
if (!styleMatch) throw new Error("style block not found");
fs.writeFileSync(path.join(outDir, "dist", "styles.css"), styleMatch[1].trim() + "\n");

const bodyStart = html.indexOf("<body>");
const bodyEnd = html.indexOf("<script>", bodyStart);
if (bodyStart < 0 || bodyEnd < 0) throw new Error("body/script markers not found");
const bodyMarkup = html.slice(bodyStart + "<body>".length, bodyEnd);

const scriptStart = html.indexOf("<script>", bodyEnd);
const scriptEnd = html.lastIndexOf("</script>");
if (scriptStart < 0 || scriptEnd < 0) throw new Error("main script not found");
const appScript = html.slice(scriptStart + "<script>".length, scriptEnd);

const headStart = html.indexOf("<head>");
const headEnd = html.indexOf("</head>");
const headInner = html.slice(headStart + "<head>".length, headEnd);
// Keep the MathJax config script, replace the CSS block, defer CDN scripts.
const headWithoutStyle = headInner.replace(/<style>[\s\S]*?<\/style>/, "");
const headClean = headWithoutStyle
  .replace("https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js", "vendor/tex-svg.js")
  .replace("https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js", "vendor/marked.min.js")
  .replace("https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js", "vendor/purify.min.js")
  .replace("https://cdn.jsdelivr.net/npm/fflate@0.8.3/umd/index.js", "vendor/fflate.umd.js")
  .replace("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js", "vendor/qrcode.js");

const index = `<!DOCTYPE html>
<html lang="en">
<head>
${headClean.trim()}
    <link rel="stylesheet" href="styles.css">
</head>
<body>
${bodyMarkup.trim()}

    <script src="store.js"></script>
    <script src="app.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(outDir, "dist", "index.html"), index);
fs.writeFileSync(path.join(outDir, "dist", "app.js"), appScript.trim() + "\n");
console.log(JSON.stringify({ styles: styleMatch[1].length, app: appScript.length, index: index.length }));