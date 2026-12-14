// Copies the web app into www/ so the Android app can bundle it.
// The web version on GitHub Pages is served straight from the repo root and does not use www/.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "www");
const items = ["index.html", "manifest.webmanifest", "vendor", "glyphs", "sprites", "icons", "maps"];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of items) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
console.log("www/ ready:", items.join(", "));
