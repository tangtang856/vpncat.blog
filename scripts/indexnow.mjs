import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const HOST = "vpncat.blog";
const ENDPOINT = "https://api.indexnow.org/indexnow";

function usage() {
  console.log(`
VPNCat IndexNow CLI（仅提交新增或更新的正式 URL，禁止无差别全站提交）

用法：
  INDEXNOW_KEY=<你的32位密钥> npm run indexnow -- https://vpncat.blog/
  INDEXNOW_KEY=<你的32位密钥> npm run indexnow -- https://vpncat.blog/ranking/value/ https://vpncat.blog/compare/
  INDEXNOW_KEY=<你的32位密钥> npm run indexnow -- --file changed-urls.txt

选项：
  --dry-run   仅校验 URL 与 Key 文件，不发送网络请求
  --file      从文本文件读取待提交 URL（每行一个）
`);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  let dryRun = false;
  let filePath = null;
  const urls = [];

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--dry-run") dryRun = true;
    else if (a === "--file" && args[i + 1]) {
      filePath = args[++i];
    } else if (a === "--help" || a === "-h") {
      usage();
      process.exit(0);
    } else if (a.startsWith("https://")) {
      urls.push(a);
    }
  }

  if (filePath) {
    const abs = path.resolve(ROOT, filePath);
    if (!fs.existsSync(abs)) {
      console.error(`[ERROR] 找不到 URL 清单文件: ${abs}`);
      process.exit(1);
    }
    const lines = fs
      .readFileSync(abs, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"));
    urls.push(...lines);
  }

  return { dryRun, urls: [...new Set(urls)] };
}

function verifyKeyFile(key) {
  const keyFile = path.join(ROOT, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.warn(`[WARN] 根目录未找到密钥验证文件 ${key}.txt（上线前请确保 https://${HOST}/${key}.txt 可访问）`);
    return false;
  }
  const content = fs.readFileSync(keyFile, "utf8").trim();
  if (content !== key) {
    console.error(`[ERROR] ${key}.txt 内容与 INDEXNOW_KEY 不一致`);
    return false;
  }
  return true;
}

async function submitWithRetry(payload, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[Attempt ${attempt}] HTTP ${res.status} ${res.statusText} ${text ? `- ${text}` : ""}`);
      if (res.status === 200 || res.status === 202) {
        console.log("[INFO] IndexNow 接口已接收通知（注意：仅代表已提交，不代表 Bing 已收录或排名）。");
        return true;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        console.error("[ERROR] 客户端参数或密钥错误，停止重试。");
        return false;
      }
    } catch (err) {
      console.error(`[Attempt ${attempt}] 请求失败: ${err.message}`);
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  return false;
}

async function main() {
  const { dryRun, urls } = parseArgs(process.argv);
  const key = process.env.INDEXNOW_KEY || "";

  if (urls.length === 0) {
    usage();
    console.error("[ERROR] 请至少提供一个待提交的正式 URL。");
    process.exit(1);
  }

  for (const u of urls) {
    if (!u.startsWith(`https://${HOST}/`)) {
      console.error(`[ERROR] 非法 URL（必须属于 https://${HOST}/）: ${u}`);
      process.exit(1);
    }
  }

  if (!key || key.includes("REPLACE_WITH")) {
    console.error("[ERROR] 请先设置有效的环境变量 INDEXNOW_KEY。");
    process.exit(1);
  }

  verifyKeyFile(key);

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls
  };

  console.log(`[INFO] 准备提交 ${urls.length} 个 URL 至 IndexNow:`);
  urls.forEach((u) => console.log(`  - ${u}`));

  if (dryRun) {
    console.log("[DRY-RUN] 校验通过，未发送实际 HTTP 请求。");
    process.exit(0);
  }

  const ok = await submitWithRetry(payload);
  process.exit(ok ? 0 : 1);
}

main();
