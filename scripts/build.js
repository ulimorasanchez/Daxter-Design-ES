/* Copies the site into /dist so Vercel only publishes the website files
   (not node_modules, tina config, etc.). Runs after `tinacms build`,
   which creates the /admin folder. */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

const include = [
  "index.html", "about.html", "shop.html", "videos.html",
  "support.html", "contact.html",
  "css", "js", "img", "content", "admin"
];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const item of include) {
  const from = path.join(root, item);
  if (!fs.existsSync(from)) {
    console.warn("skipping (not found): " + item);
    continue;
  }
  fs.cpSync(from, path.join(dist, item), { recursive: true });
}
console.log("Site copied to /dist");
