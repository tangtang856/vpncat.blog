import fs from "node:fs";
import path from "node:path";
import { collectHtmlFiles } from "./shared-html.mjs";

const ROOT = process.cwd();
const DOMAIN = "https://vpncat.blog";
const files = collectHtmlFiles(ROOT);

const errors = [];
const titles = new Map();

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  // 1. Title check
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] 缺失 <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`[${rel}] 重复 Title "${t}"（与 ${titles.get(t)} 重复）`);
    } else {
      titles.set(t, rel);
    }
  }

  // 2. Meta description check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || descMatch[1].trim().length < 20) {
    errors.push(`[${rel}] 缺失或过短 Meta Description`);
  }

  // 3. Single H1 check
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] H1 数量异常（当前: ${h1Matches.length}，要求严格为 1）`);
  }

  // 4. Canonical check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonMatch) {
    errors.push(`[${rel}] 缺失 Canonical`);
  } else {
    const c = canonMatch[1];
    if (!c.startsWith(DOMAIN) || c.includes("localhost")) {
      errors.push(`[${rel}] 错误 Canonical: ${c}`);
    }
  }

  // 5. Robots meta check
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  if (!robotsMatch) {
    errors.push(`[${rel}] 缺失 Robots Meta`);
  } else if (rel !== "404.html" && robotsMatch[1].includes("noindex")) {
    errors.push(`[${rel}] 正式页面误设 noindex`);
  }

  // 6. JSON-LD Schema validation
  const schemaBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of schemaBlocks) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[${rel}] JSON-LD 解析失败: ${e.message}`);
    }
  }

  // 7. Strict relative path check (forbid root-relative '/' in href/src)
  const attrMatches = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/gi)];
  for (const m of attrMatches) {
    errors.push(`[${rel}] 严禁使用以 / 开头的根绝对路径: ${m[1]}`);
  }
}

// 8. Sitemap & robots.txt check
const sitemapXmlPath = path.join(ROOT, "sitemap.xml");
const sitemapIdxPath = path.join(ROOT, "sitemap-index.xml");
const robotsPath = path.join(ROOT, "robots.txt");

if (!fs.existsSync(sitemapXmlPath) || !fs.existsSync(sitemapIdxPath)) {
  errors.push("缺失 sitemap.xml 或 sitemap-index.xml");
} else {
  const sm = fs.readFileSync(sitemapXmlPath, "utf8");
  if (sm.includes("404.html") || sm.includes("localhost")) {
    errors.push("sitemap.xml 包含 404 或 localhost");
  }
}

if (!fs.existsSync(robotsPath)) {
  errors.push("缺失 robots.txt");
} else {
  const rb = fs.readFileSync(robotsPath, "utf8");
  if (!rb.includes(`${DOMAIN}/sitemap-index.xml`)) {
    errors.push("robots.txt 未正确声明 sitemap-index.xml");
  }
}

if (errors.length > 0) {
  console.error("SEO Audit FAILED:");
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}

console.log(`SEO Audit PASSED: Checked ${files.length} HTML files, sitemap, robots.txt, JSON-LD, and relative paths.`);
