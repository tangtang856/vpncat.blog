import fs from "node:fs";
import path from "node:path";
import { collectHtmlFiles } from "./shared-html.mjs";

const ROOT = process.cwd();
const files = collectHtmlFiles(ROOT);
const errors = [];
const bodyHashes = new Map();

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  // 1. Unreplaced template placeholders
  if (/\{\{[^}]+\}\}/.test(html)) {
    errors.push(`[${rel}] 存在未替换模板变量 {{...}}`);
  }

  // 2. Empty main content check
  const mainMatch = html.match(/<main>([\s\S]*?)<\/main>/i);
  if (!mainMatch) {
    errors.push(`[${rel}] 缺失 <main> 主体区域`);
    continue;
  }
  const textOnly = mainMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (textOnly.length < 80) {
    errors.push(`[${rel}] 页面正文过短或为空白页面 (${textOnly.length} 字符)`);
  }

  // 3. Duplicate content check
  if (bodyHashes.has(textOnly)) {
    errors.push(`[${rel}] 与 ${bodyHashes.get(textOnly)} 正文高度重复`);
  } else {
    bodyHashes.set(textOnly, rel);
  }
}

if (errors.length > 0) {
  console.error("Content Validation FAILED:");
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}

console.log(`Content Validation PASSED: Verified ${files.length} HTML files (no blank pages, no unreplaced variables, no duplicates).`);
