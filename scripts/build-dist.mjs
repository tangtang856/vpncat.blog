import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const INCLUDE_ROOT_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "sitemap-index.xml",
  "indexnow-key.txt"
];

const INCLUDE_DIRS = [
  "css",
  "js",
  "images",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

for (const file of INCLUDE_ROOT_FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, file));
  }
}

for (const dir of INCLUDE_DIRS) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) {
    copyRecursive(src, path.join(DIST, dir));
  }
}

console.log(`Built static output to ${DIST}`);
