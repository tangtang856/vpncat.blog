# GitHub 与 Cloudflare Pages 部署指南（vpncat.blog）

本项目采用 **纯静态 HTML + 原生 CSS + 轻量原生 JS** 架构，所有页面均位于项目根目录及对应子目录，无需复杂的构建编译即可直接部署至 **Cloudflare Pages**、GitHub Pages 或任意静态托管平台，也支持本地直接双击 `index.html`（`file://` 协议）预览。

---

## 一、GitHub 仓库配置

目标远程仓库：`https://github.com/tangtang856/vpncat.blog`

### 1.1 检查与推送（首次推送需人工确认 GitHub 凭据）
```bash
git status
git branch -M main
git remote add origin https://github.com/tangtang856/vpncat.blog.git
git push -u origin main
```

> 若本地尚未配置 GitHub 凭据（SSH Key 或 Personal Access Token），执行 `git push` 时会弹出认证提示，请手动完成登录授权。

---

## 二、Cloudflare Pages 部署步骤（人工操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入左侧菜单 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 授权并选择 GitHub 仓库：`tangtang856/vpncat.blog`。
4. 配置构建设置（Build settings）：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：留空（或填写 `npm run build`，该命令将执行静态检查并生成 `dist` 发布目录；若直接部署根目录，留空即可）
   - **Build output directory**：`/`（若使用 `npm run build`，则填写 `dist`）
5. 点击 **Save and Deploy**。

> **推荐设置**：在 Cloudflare Pages 中将 **Build command** 设为 `npm run build`，**Build output directory** 设为 `dist`。这样每次推送代码时都会自动运行 SEO、内链与内容校验，仅将干净的静态网站文件复制到 `dist/` 发布。

---

## 三、自定义域名与 HTTPS 配置

1. 部署成功后，进入 Cloudflare Pages 项目的 **Custom domains**。
2. 点击 **Set up a custom domain**，输入 `vpncat.blog`（并可按需添加 `www.vpncat.blog` 并设置 301 跳转至 `vpncat.blog`）。
3. 确认 Cloudflare DNS 中已自动创建 CNAME 记录，并开启 **Always Use HTTPS** 与 **Automatic HTTPS Rewrites**。
4. 验证以下线上地址是否正常返回 `200 OK`：
   - `https://vpncat.blog/`
   - `https://vpncat.blog/robots.txt`
   - `https://vpncat.blog/sitemap-index.xml`
   - `https://vpncat.blog/sitemap.xml`
   - `https://vpncat.blog/404.html`

---

## 四、本地 QA 与构建命令

在推送代码前，建议在本地运行以下命令进行全面验收：

```bash
# 运行完整静态检查与构建（生成 dist/ 目录）
npm run build

# 单独运行 SEO 审查
npm run audit:seo

# 单独运行站内链接检查
npm run audit:links

# 单独运行内容与禁用词/虚构数据检查
npm run audit:content
```
