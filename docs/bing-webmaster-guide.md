# Bing Webmaster Tools 操作与验证指南（vpncat.blog）

本文档说明在站点 `https://vpncat.blog` 正式上线后，如何完成 **Bing Webmaster Tools（必应站长工具）** 的验证、Sitemap 提交、IndexNow 集成与持续监控。

> **注意**：以下涉及账号登录、DNS 解析修改或站点所有权授权的步骤，均需要由站点管理员手动在浏览器中完成。

---

## 一、网站验证（人工操作）

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters) 并使用 Microsoft 账号登录。
2. 点击 **Add a site（添加站点）**，输入正式域名：`https://vpncat.blog`。
3. 推荐以下任一验证方式：
   - **DNS TXT 记录验证（推荐）**：在 Cloudflare DNS 控制台中添加 Bing 提供的 TXT 记录，等待生效后点击 **Verify**。
   - **HTML Meta 标签验证**：将 Bing 提供的 `<meta name="msvalidate.01" content="..." />` 添加到全站 HTML `<head>` 中并重新部署。
   - **XML 文件验证**：将 Bing 提供的 `BingSiteAuth.xml` 上传至网站根目录后点击 **Verify**。

---

## 二、Sitemap 提交

站点构建后已静态生成以下 Sitemap 文件：
- 主索引：`https://vpncat.blog/sitemap-index.xml`
- 页面列表：`https://vpncat.blog/sitemap.xml`

操作步骤：
1. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps**。
2. 点击 **Submit sitemap**，输入：`https://vpncat.blog/sitemap-index.xml`。
3. 确认状态显示为 **Success**，且抓取到的 URL 数量与实际公开页面一致（不包含 `404.html` 与 `noindex` 页面）。

---

## 三、IndexNow 验证与日常使用

本项目已内置 IndexNow 模块（`scripts/indexnow.mjs`）及根目录密钥文件（`indexnow-key.txt`）。

### 3.1 密钥配置（上线前必做）
1. 生成一个 32 位十六进制随机字符串作为你的正式 `INDEXNOW_KEY`（例如使用 `node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"`）。
2. 将根目录中的 `indexnow-key.txt` 重命名为 `<你的KEY>.txt`，并将文件内容替换为 `<你的KEY>`（纯文本，无多余换行或空格）。
3. 部署上线后，在浏览器访问 `https://vpncat.blog/<你的KEY>.txt`，确认返回 `200 OK` 且内容与密钥完全一致。

### 3.2 提交新发布或更新的 URL
切勿每次构建都无差别提交全站全部 URL。仅在新增页面或实质性更新页面后执行：

```bash
# 提交单个页面
INDEXNOW_KEY=你的密钥 npm run indexnow -- https://vpncat.blog/blog/how-to-choose-vpn-airport/

# 批量提交多个更新页面
INDEXNOW_KEY=你的密钥 npm run indexnow -- https://vpncat.blog/ https://vpncat.blog/ranking/value/

# 从变更清单文件提交（每行一个正式 URL）
INDEXNOW_KEY=你的密钥 npm run indexnow -- --file changed-urls.txt
```

> **重要提示**：IndexNow 返回 `200 OK` 或 `202 Accepted` 仅表示必应接口已成功接收通知，**并不代表页面已经被必应索引或排名**。实际收录状态需通过 URL Inspection 查看。

---

## 四、URL Inspection（网址检查）

1. 在左侧菜单选择 **URL Inspection**。
2. 输入重点页面（如 `https://vpncat.blog/`、`https://vpncat.blog/ranking/value/`），点击 **Inspect**。
3. 检查以下项目：
   - **Indexing Status**：是否已被索引，是否有 `noindex` 或规范网址冲突。
   - **SEO Issues**：检查 H1、Title、Meta Description、Canonical 是否匹配。
   - **Live URL**：点击 **Test Live URL** 验证 Cloudflare Pages 返回的 HTTP 状态码与静态 HTML 渲染是否完整。

---

## 五、Search Performance（搜索表现）

1. 定期在 **Search Performance** 查看主攻关键词（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn机场`、`vpn推荐`）的展示量（Impressions）、点击量（Clicks）与平均排名（Average Position）。
2. 若某页面展示高但点击率（CTR）偏低，优先优化该页面的 `<title>` 与 `<meta name="description">`，提高搜索意图匹配度与摘要吸引力。

---

## 六、Index Coverage（索引覆盖率）

1. 进入 **Site Explorer** / **Index Coverage**，定期排查：
   - **Excluded by robots.txt**：确认 `robots.txt` 未误封锁 CSS、JS 或公开文章页。
   - **404 / Soft 404**：确保无失效内链，必要时配置 301 重定向。
   - **Duplicate without user-selected canonical**：确认所有页面 Canonical 均指向唯一的 `https://vpncat.blog/...` 地址。

---

## 七、Crawl Issues（抓取问题排查）

1. 在 **Crawl Control** 与 **Reports & Data → Crawl Errors** 中检查服务器响应时间与 5xx/4xx 错误。
2. 由于本站采用纯静态 HTML + 原生 CSS（无重型框架水合开销），Cloudflare Pages 全球边缘节点可直接输出完整 HTML，通常具备极佳的抓取效率与稳定性。
