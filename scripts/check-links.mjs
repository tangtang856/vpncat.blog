import fs from "node:fs";
import path from "node:path";
import { collectHtmlFiles } from "./shared-html.mjs";

const ROOT = process.cwd();
const files = collectHtmlFiles(ROOT);
const errors = [];
let checkedCount = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const dir = path.dirname(file);
  const html = fs.readFileSync(file, "utf8");

  const refs = [...html.matchAll(/<(?:a|link|script|img)\s+[^>]*?(?:href|src)="([^"]+)"/gi)];
  for (const m of refs) {
    const raw = m[1];
    if (
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("#") ||
      raw.startsWith("javascript:")
    ) {
      continue;
    }

    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;

    checkedCount++;
    const resolved = path.resolve(dir, clean);
    if (!fs.existsSync(resolved)) {
      errors.push(`[${rel}] 失效站内路径: "${raw}" -> ${path.relative(ROOT, resolved)}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Link Check FAILED:");
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}

console.log(`Link Check PASSED: Verified ${checkedCount} relative internal links/assets across ${files.length} HTML files.`);
