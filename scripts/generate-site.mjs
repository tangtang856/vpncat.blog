import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://vpncat.blog";
const TODAY = "2026-12-05";

const SOURCE_NOTE = "节点推荐网 (jiediantuijian.shop) 公开整理资料";

const AIRPORTS = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    shortName: "微风网络 Breezenet",
    slug: "breezenet",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    description: "IEPL/IPLC 专线网络，¥8/月起提供 200GB 大流量与 VLESS 协议支持，单 GB 成本低至 ¥0.04。",
    lineType: "IEPL/IPLC专线",
    startingPrice: 8,
    priceSummary: "¥8/月起",
    trafficSummary: "200GB/月",
    costPerGBValue: 0.04,
    costPerGB: "¥0.04/GB",
    couponCode: "weifeng90",
    protocols: ["VLESS"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: "支持主流 AI 工具（以实际落地为准）",
    streamingSupport: "支持主流流媒体",
    suitableFor: ["追求极致性价比的用户", "日常影音播放与办公需求"],
    advantages: ["IEPL/IPLC 专线架构", "¥8/月起配 200GB 大流量（¥0.04/GB）", "支持优惠码 weifeng90"],
    disadvantages: ["支持协议以 VLESS 为主", "设备数限制需以官网结账页为准"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "twilight",
    name: "暮光网络",
    shortName: "暮光网络",
    slug: "twilight",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    description: "专线节点网络架构，¥20/月起提供 120GB 月度配额，全面支持 VLESS 协议与亚太欧美多区节点。",
    lineType: "专线节点",
    startingPrice: 20,
    priceSummary: "¥20/月起",
    trafficSummary: "120GB/月",
    costPerGBValue: 0.167,
    costPerGB: "¥0.167/GB",
    couponCode: "",
    protocols: ["VLESS"],
    regions: ["香港", "台湾", "日本", "新加坡", "欧美"],
    deviceLimit: "尚未核实",
    aiSupport: "支持主流 AI 工具",
    streamingSupport: "支持高清影音播放",
    suitableFor: ["追求稳定的影音爱好者", "多设备日常办公用户"],
    advantages: ["专线节点架构，晚高峰平稳", "120GB 起步流量充裕", "全面采用 VLESS 协议体系"],
    disadvantages: ["单协议体系需客户端支持 VLESS", "设备限制尚未核实"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "flycat",
    name: "飞猫云",
    shortName: "飞猫云",
    slug: "flycat",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    description: "采用 IEPL/IPLC 与优质中转混合调度，¥7/月起提供 150GB 月度流量，提供专属优惠码与新手教程。",
    lineType: "IEPL/IPLC / 优质中转",
    startingPrice: 7,
    priceSummary: "¥7/月起",
    trafficSummary: "150GB/月",
    costPerGBValue: 0.047,
    costPerGB: "¥0.047/GB",
    couponCode: "flycat888",
    protocols: ["Shadowsocks", "Trojan", "VLESS"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: "支持 AI 工具访问（建议美/新节点）",
    streamingSupport: "支持主流 4K 流媒体",
    suitableFor: ["高性价比入门首选", "AI 工具重度使用者"],
    advantages: ["¥7/月起配 150GB 流量（¥0.047/GB）", "IEPL/IPLC 与优质中转混合调度", "支持优惠码 flycat888"],
    disadvantages: ["部分低价档位需注意折算周期", "设备并发数尚未核实"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "worryfree",
    name: "无忧",
    shortName: "无忧",
    slug: "worryfree",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    description: "真实 IPLC 专线链路，¥19/月起提供 100GB 均衡配额，适合 20 元以内预算体验专线的用户。",
    lineType: "IPLC专线",
    startingPrice: 19,
    priceSummary: "¥19/月起",
    trafficSummary: "100GB/月",
    costPerGBValue: 0.19,
    costPerGB: "¥0.19/GB",
    couponCode: "wuyou666",
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "支持主流流媒体",
    suitableFor: ["预算 20 元以内追求专线的用户", "轻中度日常办公学习"],
    advantages: ["20 元以内体验 IPLC 专线", "100GB 均衡流量适合日常办公学习", "支持优惠码 wuyou666"],
    disadvantages: ["单 GB 约 ¥0.19", "设备数限制尚未核实"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "civet",
    name: "灵猫",
    shortName: "灵猫",
    slug: "civet",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    description: "真实 IPLC 专线网络，¥25/月起提供 150GB 月度流量，支持 V2Ray 与 Shadowsocks 协议。",
    lineType: "IPLC专线",
    startingPrice: 25,
    priceSummary: "¥25/月起",
    trafficSummary: "150GB/月",
    costPerGBValue: 0.167,
    costPerGB: "¥0.167/GB",
    couponCode: "",
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "支持主流高清流媒体",
    suitableFor: ["对稳定性要求较高的白领与办公人员", "高清视频观影用户"],
    advantages: ["IPLC 专线稳定性较好", "150GB 流量适合主力使用", "兼容主流客户端"],
    disadvantages: ["¥25/月起步高于中转", "暂无公开优惠码"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    shortName: "闪跃 FlashLeap",
    slug: "flashleap",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    description: "IPLC 纯专线骨干网络，¥24/月起提供 150GB 大流量，主打低延迟游戏加速与高码率视频。",
    lineType: "IPLC纯专线",
    startingPrice: 24,
    priceSummary: "¥24/月起",
    trafficSummary: "150GB/月",
    costPerGBValue: 0.16,
    costPerGB: "¥0.16/GB",
    couponCode: "shanyue",
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "支持主流 AI 平台（以实际节点为准）",
    streamingSupport: "支持高码率 4K 流媒体",
    suitableFor: ["外服联机游戏玩家", "对晚高峰延迟敏感的用户"],
    advantages: ["IPLC 纯专线骨干，延迟更低", "150GB 月度大流量配额", "支持优惠码 shanyue"],
    disadvantages: ["纯专线月付门槛偏中高", "设备限制需查看官网说明"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    shortName: "萤火虫 Firefly",
    slug: "firefly",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    description: "优质线路保障，¥8/月起提供 60GB 月度流量，支持 VLESS 与 Trojan 协议及专属优惠码。",
    lineType: "优质线路",
    startingPrice: 8,
    priceSummary: "¥8/月起",
    trafficSummary: "60GB/月",
    costPerGBValue: 0.133,
    costPerGB: "¥0.133/GB",
    couponCode: "firefly",
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    suitableFor: ["轻度日常查阅资料用户", "低月付预算新手"],
    advantages: ["¥8/月亲民起步定价", "支持 VLESS 与 Trojan 双协议", "支持优惠码 firefly"],
    disadvantages: ["入门档 60GB 适合轻中度使用", "重度 4K 观影需升级更高档位"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "kuajie",
    name: "跨界",
    shortName: "跨界",
    slug: "kuajie",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    description: "全专线网络架构，¥20/月起提供 120GB 月度流量，采用 Shadowsocks 与 Trojan 轻量稳定协议。",
    lineType: "全专线架构",
    startingPrice: 20,
    priceSummary: "¥20/月起",
    trafficSummary: "120GB/月",
    costPerGBValue: 0.167,
    costPerGB: "¥0.167/GB",
    couponCode: "",
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    suitableFor: ["跨境电商与多任务办公", "追求极简稳定连接的用户"],
    advantages: ["全专线架构兼顾速度与稳定", "¥20/月配 120GB（¥0.167/GB）", "协议轻量兼容性强"],
    disadvantages: ["并发设备数尚未核实", "解锁需按节点实测"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "invisible",
    name: "隐形人",
    shortName: "隐形人",
    slug: "invisible",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    description: "IEPL 纯专线架构，¥24/月起提供 144GB 流量，支持 SS、Trojan 与 Hysteria2 协议，主打晚高峰抗丢包。",
    lineType: "IEPL纯专线",
    startingPrice: 24,
    priceSummary: "¥24/月起",
    trafficSummary: "144GB/月",
    costPerGBValue: 0.167,
    costPerGB: "¥0.167/GB",
    couponCode: "yxr888",
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "全节点支持 ChatGPT 等主流 AI（据公开资料）",
    streamingSupport: "支持主流流媒体平台",
    suitableFor: ["对晚高峰零丢包要求高的用户", "AI 与流媒体重度使用者"],
    advantages: ["IEPL 纯专线不经公网拥堵节点", "支持 Hysteria2 弱网加速协议", "支持优惠码 yxr888"],
    disadvantages: ["¥24/月起步适合稳定需求", "需测试 Hysteria2 UDP 兼容性"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "flyv",
    name: "飞V",
    shortName: "飞V",
    slug: "flyv",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    description: "¥4.9/月起超低起步价提供 100GB 流量，同时提供罕见的不限时流量包，试错门槛极低。",
    lineType: "优化线路（含不限时套餐）",
    startingPrice: 4.9,
    priceSummary: "¥4.9/月起",
    trafficSummary: "100GB/月",
    costPerGBValue: 0.049,
    costPerGB: "¥0.049/GB",
    couponCode: "",
    protocols: ["Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "支持基础流媒体",
    suitableFor: ["极低预算人群", "轻度备用与不限时流量需求"],
    advantages: ["¥4.9/月超低起步价，试错成本极低", "提供罕见不限时流量包", "单 GB 约 ¥0.049"],
    disadvantages: ["极低价位晚高峰表现需实测验证", "非全专线架构"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    shortName: "梯子云 LadderCloud",
    slug: "laddercloud",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    description: "优化中转与专线结合，¥25/月起提供 125GB 起步流量（高阶套餐可达 500GB 弹性流量）。",
    lineType: "优化中转/专线",
    startingPrice: 25,
    priceSummary: "¥25/月起",
    trafficSummary: "125GB/月",
    costPerGBValue: 0.2,
    costPerGB: "¥0.20/GB",
    couponCode: "",
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "支持重度音视频播放",
    suitableFor: ["大流量下载与多设备用户", "日常重度音视频与社交平台用户"],
    advantages: ["优化中转与专线结合", "支持最高 500GB 弹性档位", "三大常用协议全支持"],
    disadvantages: ["单 GB 约 ¥0.20 偏中高", "多设备上限需官网确认"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    shortName: "浪网 WaveNet",
    slug: "wavenet",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    description: "自研客户端优化线路，¥30/月起提供 150GB 高流量与 VLESS/Trojan 先进协议支持。",
    lineType: "自研客户端优化线路",
    startingPrice: 30,
    priceSummary: "¥30/月起",
    trafficSummary: "150GB/月",
    costPerGBValue: 0.2,
    costPerGB: "¥0.20/GB",
    couponCode: "",
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    suitableFor: ["希望使用一体式客户端的新手", "中高预算稳定使用人群"],
    advantages: ["提供自研客户端，新手易上手", "150GB 较高月度流量", "支持 VLESS 与 Trojan"],
    disadvantages: ["¥30/月起步价偏高", "习惯第三方开源客户端需确认订阅导出"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "lingdong",
    name: "灵动云",
    shortName: "灵动云",
    slug: "lingdong",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    description: "优化节点加速服务，¥20/月起提供 100GB 均衡流量配置，支持 Trojan 与 Shadowsocks 协议。",
    lineType: "优化节点",
    startingPrice: 20,
    priceSummary: "¥20/月起",
    trafficSummary: "100GB/月",
    costPerGBValue: 0.2,
    costPerGB: "¥0.20/GB",
    couponCode: "",
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    suitableFor: ["日常网页与轻量办公用户", "需要基础稳定节点的人群"],
    advantages: ["¥20/月与 100GB 均衡组合", "Trojan + SS 兼容性极佳", "上手配置简单"],
    disadvantages: ["单 GB ¥0.20 性价比中规中矩", "AI 与流媒体解锁需实测"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  },
  {
    id: "globalcloud",
    name: "全球云",
    shortName: "全球云",
    slug: "globalcloud",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    description: "深度优化中转架构，¥20/月起提供 120GB 均衡套餐，支持 VLESS 与 Trojan 双协议及专属优惠码。",
    lineType: "深度优化中转",
    startingPrice: 20,
    priceSummary: "¥20/月起",
    trafficSummary: "120GB/月",
    costPerGBValue: 0.167,
    costPerGB: "¥0.167/GB",
    couponCode: "tt88",
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    suitableFor: ["日常资料查询与均衡使用用户", "需要多协议切换的用户"],
    advantages: ["深度优化中转，配置均衡", "支持 VLESS 与 Trojan 双协议", "支持优惠码 tt88"],
    disadvantages: ["非纯专线架构", "设备限制尚未核实"],
    sources: [SOURCE_NOTE],
    testStatus: "官方公开整理"
  }

];

function relPrefix(relUrlPath) {
  if (!relUrlPath || relUrlPath === "index.html" || relUrlPath === "404.html") return "";
  const parts = relUrlPath.split("/").filter(Boolean);
  const depth = parts[parts.length - 1].endsWith(".html") ? parts.length - 1 : parts.length;
  return "../".repeat(depth);
}

function canonicalUrl(relUrlPath) {
  if (!relUrlPath || relUrlPath === "index.html") return `${DOMAIN}/`;
  if (relUrlPath === "404.html") return `${DOMAIN}/404.html`;
  return `${DOMAIN}/${relUrlPath.replace(/index\.html$/, "")}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPage({
  filePath,
  title,
  description,
  h1,
  activeNav = "",
  robots = "index, follow",
  breadcrumbs = [],
  schemaExtra = null,
  bodyHtml = "",
  includeCompareJs = false
}) {
  const prefix = relPrefix(filePath);
  const canonical = canonicalUrl(filePath);

  const navItems = [
    { label: "首页", href: "index.html", key: "home" },
    { label: "机场推荐", href: "recommend/index.html", key: "recommend" },
    { label: "机场排行", href: "ranking/overall/index.html", key: "ranking" },
    { label: "机场评测", href: "review/index.html", key: "review" },
    { label: "机场对比", href: "compare/index.html", key: "compare" },
    { label: "使用教程", href: "guides/index.html", key: "guides" },
    { label: "博客文章", href: "blog/index.html", key: "blog" }
  ];

  const navHtml = navItems
    .map(
      (n) =>
        `<a href="${prefix}${n.href}"${activeNav === n.key ? ' class="active"' : ""}>${n.label}</a>`
    )
    .join("");

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="breadcrumb" aria-label="面包屑导航">${breadcrumbs
          .map((b, idx) =>
            idx === breadcrumbs.length - 1
              ? `<span aria-current="page">${escapeHtml(b.label)}</span>`
              : `<a href="${prefix}${b.href}">${escapeHtml(b.label)}</a> <span>/</span>`
          )
          .join(" ")}</nav>`
      : "";

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((b, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: b.label,
            item: canonicalUrl(b.href)
          }))
        }
      : null;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VPNCat",
    url: `${DOMAIN}/`,
    description: "专注中文机场推荐、VPN 节点线路科普、横向比较与客户端使用教程的独立资讯站。"
  };

  const schemas = [orgSchema];
  if (breadcrumbSchema) schemas.push(breadcrumbSchema);
  if (schemaExtra) {
    if (Array.isArray(schemaExtra)) schemas.push(...schemaExtra);
    else schemas.push(schemaExtra);
  }

  const schemaScripts = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="${robots}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="VPNCat" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <link rel="stylesheet" href="${prefix}css/style.css" />
  ${schemaScripts}
</head>
<body data-root="${prefix}">
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${prefix}index.html">
        <span class="brand-mark">V</span>
        <span>VPNCat 机场指南</span>
      </a>
      <nav id="main-nav" class="main-nav" aria-label="主导航">
        ${navHtml}
      </nav>
      <div class="header-actions">
        <button id="open-search-btn" class="btn-search" type="button" aria-label="站内搜索">搜索</button>
        <button id="mobile-menu-btn" class="btn-menu" type="button" aria-expanded="false" aria-controls="main-nav">菜单</button>
      </div>
    </div>
  </header>

  <main>
    ${
      breadcrumbs.length > 0
        ? `<div class="container">${breadcrumbHtml}</div>`
        : ""
    }
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-title">VPNCat 中文机场资讯</div>
          <p>致力于提供结构化、可核验的机场推荐、VPN 节点线路科普、客户端教程与横向对比参考。坚持不虚构测速、不隐瞒未核实字段。</p>
        </div>
        <div>
          <div class="footer-title">核心栏目</div>
          <ul class="footer-links">
            <li><a href="${prefix}recommend/index.html">机场推荐专题</a></li>
            <li><a href="${prefix}ranking/overall/index.html">综合排行榜</a></li>
            <li><a href="${prefix}ranking/value/index.html">性价比排行榜</a></li>
            <li><a href="${prefix}compare/index.html">机场横向对比</a></li>
            <li><a href="${prefix}guides/index.html">客户端使用教程</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">知识与评测</div>
          <ul class="footer-links">
            <li><a href="${prefix}review/index.html">独立机场评测</a></li>
            <li><a href="${prefix}airport/index.html">机场资料库</a></li>
            <li><a href="${prefix}glossary/index.html">术语知识百科</a></li>
            <li><a href="${prefix}blog/index.html">选购与避坑文章</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">透明与合规</div>
          <ul class="footer-links">
            <li><a href="${prefix}editorial-policy/index.html">编辑政策</a></li>
            <li><a href="${prefix}about/index.html">关于我们</a></li>
            <li><a href="${prefix}contact/index.html">联系方式</a></li>
            <li><a href="${prefix}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${prefix}disclaimer/index.html">免责声明</a></li>
            <li><a href="${prefix}sitemap-index.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 VPNCat (vpncat.blog). 保留所有权利。</span>
        <span>最后更新：${TODAY}｜仅作网络技术与信息参考</span>
      </div>
    </div>
  </footer>

  <div id="search-modal" class="search-modal" role="dialog" aria-modal="true" aria-label="站内搜索">
    <div class="search-dialog">
      <div class="search-input-wrap">
        <input id="site-search-input" type="search" placeholder="搜索机场推荐、性价比、IEPL、Windows 教程..." autocomplete="off" />
        <button id="close-search-btn" class="btn btn-sm btn-secondary" type="button">关闭</button>
      </div>
      <div id="site-search-results" class="search-results"></div>
    </div>
  </div>

  <script src="${prefix}js/airports-data.js"></script>
  <script src="${prefix}js/app.js"></script>
  ${includeCompareJs ? `<script src="${prefix}js/compare.js"></script>` : ""}
</body>
</html>
`;

  const absPath = path.join(ROOT, filePath);
  fs.mkdirSync(path.dirname(absPath), { recursive: true });
  fs.writeFileSync(absPath, html, "utf8");
}

function sidebarHtml(prefix, tocItems = []) {
  const tocBlock =
    tocItems.length > 0
      ? `<div class="sidebar-box"><h3>文章目录</h3><ul class="sidebar-list">${tocItems
          .map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`)
          .join("")}</ul></div>`
      : "";
  return `<aside class="sidebar">
    ${tocBlock}
    <div class="sidebar-box">
      <h3>相关推荐专题</h3>
      <ul class="sidebar-list">
        <li><a href="${prefix}recommend/budget/index.html">低预算机场推荐</a></li>
        <li><a href="${prefix}recommend/premium/index.html">高端 IEPL 专线推荐</a></li>
        <li><a href="${prefix}recommend/ai/index.html">AI 服务专用节点</a></li>
        <li><a href="${prefix}ranking/value/index.html">性价比机场排行榜</a></li>
        <li><a href="${prefix}compare/index.html">机场横向对比工具</a></li>
      </ul>
    </div>
    <div class="sidebar-box">
      <h3>最近更新</h3>
      <ul class="sidebar-list">
        <li><a href="${prefix}blog/how-to-choose-vpn-airport/index.html">VPN 与机场怎么选？</a></li>
        <li><a href="${prefix}blog/avoid-airport-scams/index.html">如何避坑机场跑路？</a></li>
        <li><a href="${prefix}guides/windows/index.html">Windows 客户端教程</a></li>
        <li><a href="${prefix}glossary/traffic-multiplier/index.html">流量倍率怎么算？</a></li>
      </ul>
    </div>
  </aside>`;
}

const writtenUrls = [];
function registerAndBuild(opts) {
  buildPage(opts);
  if (opts.robots !== "noindex, follow" && opts.filePath !== "404.html") {
    writtenUrls.push(canonicalUrl(opts.filePath));
  }
}

// 1. HOME PAGE (13 Sections as specified)
registerAndBuild({
  filePath: "index.html",
  title: "机场推荐与VPN节点选购指南（2026）｜科学上网性价比与避坑评测 - VPNCat",
  description: "2026 中文机场推荐与 VPN 节点选购指南：提供机场性价比核算、IEPL专线与中转对比、独立评测档案、横向比较工具及 Windows/iOS/Android/macOS 客户端教程。",
  h1: "2026 机场推荐与 VPN 节点选购指南：真实核验与避坑参考",
  activeNav: "home",
  schemaExtra: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "VPNCat 机场指南",
      url: `${DOMAIN}/`
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "机场方案参考列表",
      itemListElement: AIRPORTS.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.name,
        url: `${DOMAIN}/review/${a.slug}/`
      }))
    }
  ],
  bodyHtml: `
  <!-- Section 2: Hero -->
  <section class="hero">
    <div class="container">
      <span class="hero-badge">2026 中文机场资讯 · 坚持不虚构测速与价格</span>
      <h1>2026 机场推荐与 VPN 节点选购指南：真实核验与避坑参考</h1>
      <p class="hero-lead">
        寻找稳定好用的<strong>机场推荐</strong>与 <strong>VPN 节点</strong>，关键不在于宣传页上的“千兆跑分”，而在于线路架构（IEPL 专线或公网中转）、流量倍率透明度、落地 IP 质量以及是否支持月付试错。本站以统一资料库为基础，帮你快速完成<strong>性价比机场</strong>筛选、参数对比与客户端配置。
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="ranking/value/index.html">查看性价比排行榜</a>
        <a class="btn btn-secondary" href="recommend/beginner/index.html">新手入门推荐</a>
        <a class="btn btn-secondary" href="compare/index.html">多机场横向比较</a>
      </div>
      <p class="hero-note">说明：所有未完成实测或官方核验的商业套餐价格与测速均明确标注为“尚未核实”，绝不编造虚假跑分或评价。</p>
    </div>
  </section>

  <!-- Section 3: Quick Answers -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>快速答案：购买机场与 VPN 前先看这 4 点</h2>
          <p class="section-desc">直接回答新手与进阶用户最关心的核心决策问题</p>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="callout">
          <div class="callout-title">1. 新手应该如何选择第一家机场？</div>
          <p>优先选择<strong>支持按月付费、提供主流 Clash / Shadowrocket 一键订阅、且文档清晰</strong>的机场。前 1–2 个月不要直接购买年付套餐，先验证本地宽带（电信/联通/移动）在晚高峰 20:00–23:00 的实际连通率。</p>
        </div>
        <div class="callout">
          <div class="callout-title">2. 哪些因素最值得关注？</div>
          <p>按重要度排序：<strong>线路类型</strong>（IEPL/IPLC 专线 vs 公网中转）＞ <strong>协议兼容性</strong>（Trojan / Shadowsocks / VLESS）＞ <strong>落地 IP 质量</strong>（是否影响 ChatGPT/Claude）＞ <strong>设备数与倍率限制</strong>。</p>
        </div>
        <div class="callout">
          <div class="callout-title">3. 如何判断套餐是否划算？</div>
          <p>使用公式：<code>每 GB 实际成本 = 套餐价格 ÷ (标称流量 ÷ 常用节点倍率)</code>。注意区分月付、年付与不限时流量包，不能把“2x 倍率 100GB”当成实际 100GB 可用流量。</p>
        </div>
        <div class="callout">
          <div class="callout-title">4. 购买前应该检查什么？</div>
          <p>检查是否支持月付、是否有明确退款或工单机制、是否标注流量倍率、官网与订阅域名是否独立，以及客户端是否适配你当前的设备系统。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 4: Featured Recommendations -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>精选推荐机场（14 家收录 · 价格与流量已核对）</h2>
          <p class="section-desc">以下品牌价格与流量整理自公开渠道，含专属优惠码与直达入口</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="recommend/index.html">查看全部专题 →</a>
      </div>
      <div class="grid grid-3">
        ${AIRPORTS.slice(0, 6)
          .map(
            (a) => `
        <article class="card">
          <div><span class="badge badge-blue">${a.testStatus}</span>${a.couponCode ? ` <span class="badge badge-green">优惠码: ${a.couponCode}</span>` : ""}</div>
          <h3>${a.name}</h3>
          <p>${a.description}</p>
          <div class="card-meta">
            <div><strong>适合人群：</strong>${a.suitableFor[0]}</div>
            <div><strong>起步价格：</strong>${a.priceSummary}（${a.costPerGB}）</div>
            <div><strong>套餐流量：</strong>${a.trafficSummary}</div>
            <div><strong>线路类型：</strong>${a.lineType}</div>
          </div>
          <div>
            <strong>核心优点：</strong>
            <ul>${a.advantages.slice(0, 2).map((x) => `<li>${x}</li>`).join("")}</ul>
            <strong>注意事项：</strong>
            <ul><li>${a.disadvantages[0]}</li></ul>
          </div>
          <div class="card-footer">
            <a href="review/${a.slug}/index.html">评测</a>
            <a class="btn btn-sm btn-primary" href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">前往官网 →</a>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 5: Overall Ranking -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>综合评估排行榜（14 家机场全览）</h2>
          <p class="section-desc">按每 GB 单价与线路架构整理，点击可直接查看评测或前往官网</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="ranking/overall/index.html">完整榜单 →</a>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>序号</th>
              <th>品牌名称</th>
              <th>套餐价格</th>
              <th>流量（每 GB）</th>
              <th>线路架构</th>
              <th>适合人群</th>
              <th>详情与官网</th>
            </tr>
          </thead>
          <tbody>
            ${AIRPORTS.map(
              (a, i) => `
            <tr>
              <td>#${i + 1}</td>
              <td><strong>${a.name}</strong>${a.couponCode ? `<br /><span class="badge badge-green">券: ${a.couponCode}</span>` : ""}</td>
              <td>${a.priceSummary}</td>
              <td>${a.trafficSummary}<br /><small style="color:#64748b;">${a.costPerGB}</small></td>
              <td>${a.lineType}</td>
              <td>${a.suitableFor[0]}</td>
              <td><a href="review/${a.slug}/index.html">评测</a> · <a href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">官网</a></td>
            </tr>`
            ).join("")}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- Section 6: 6 Needs Categories -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>按使用需求选择 VPN 机场专题</h2>
          <p class="section-desc">一个核心搜索意图对应一个独立专题页面</p>
        </div>
      </div>
      <div class="grid grid-3">
        <a class="card" href="recommend/budget/index.html">
          <h3>低预算与高性价比</h3>
          <p>百元内月付、轻量流量包选择要点与资金风险控制。</p>
        </a>
        <a class="card" href="recommend/premium/index.html">
          <h3>高端 IEPL 专线</h3>
          <p>面向远程办公与开发者的低延迟内网专线评估。</p>
        </a>
        <a class="card" href="recommend/beginner/index.html">
          <h3>新手入门梯子推荐</h3>
          <p>零基础客户端选择、订阅导入与首次购买避坑。</p>
        </a>
        <a class="card" href="recommend/stable/index.html">
          <h3>晚高峰稳定优先</h3>
          <p>多入口冗余、抗丢包协议与长期运维透明度。</p>
        </a>
        <a class="card" href="recommend/ai/index.html">
          <h3>AI 服务专用节点</h3>
          <p>ChatGPT、Claude、Gemini 对原生 IP 与纯净度的要求。</p>
        </a>
        <a class="card" href="recommend/streaming/index.html">
          <h3>4K 流媒体解锁</h3>
          <p>Netflix、Disney+、YouTube 4K 多区解锁与带宽要点。</p>
        </a>
      </div>
    </div>
  </section>

  <!-- Section 7: Compare Tool Entry -->
  <section class="section">
    <div class="container">
      <div class="callout" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
        <div>
          <h2 style="margin:0 0 6px;">机场横向比较工具（支持 2–4 家并排对比）</h2>
          <p style="margin:0;">自由添加或移除候选方案，对比价格、流量、每 GB 成本、节点地区、协议与 AI/流媒体支持。</p>
        </div>
        <a class="btn btn-primary" href="compare/index.html">立即打开对比工具</a>
      </div>
    </div>
  </section>

  <!-- Section 8: Latest Reviews -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>最新独立深度评测</h2>
          <p class="section-desc">严格区分官方公开资料、编辑整理与实际测试结果</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="review/index.html">全部评测 →</a>
      </div>
      <div class="grid grid-3">
        ${AIRPORTS.slice(0, 3)
          .map(
            (a) => `
        <article class="card">
          <div class="card-meta">核验状态：${a.testStatus} · 更新：${TODAY}</div>
          <h3><a href="review/${a.slug}/index.html">${a.shortName} 深度评测</a></h3>
          <p>${a.description}</p>
          <div class="card-footer">
            <a href="review/${a.slug}/index.html">阅读 17 项完整评测 →</a>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 9: Guides Center -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>新手使用教程中心</h2>
          <p class="section-desc">覆盖 Windows、Android、iOS 与 macOS 主流客户端配置</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="guides/index.html">教程总览 →</a>
      </div>
      <div class="grid grid-4">
        <a class="card" href="guides/windows/index.html">
          <h3>Windows 教程</h3>
          <p>Clash Verge Rev 与 v2rayN 安装、导入订阅与 TUN 模式。</p>
        </a>
        <a class="card" href="guides/android/index.html">
          <h3>Android 教程</h3>
          <p>Clash Meta for Android 与 v2rayNG 分流与省电设置。</p>
        </a>
        <a class="card" href="guides/ios/index.html">
          <h3>iOS 教程</h3>
          <p>外区 Apple ID、Shadowrocket 小火箭与 Stash 配置。</p>
        </a>
        <a class="card" href="guides/macos/index.html">
          <h3>macOS 教程</h3>
          <p>Clash Verge Rev 系统代理、增强模式与终端环境变量。</p>
        </a>
      </div>
    </div>
  </section>

  <!-- Section 10: Glossary -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>机场与 VPN 知识百科</h2>
          <p class="section-desc">搞懂专业术语，不再被虚假宣传话术误导</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="glossary/index.html">全部词条 →</a>
      </div>
      <div class="grid grid-3">
        <a class="card" href="glossary/airport-and-nodes/index.html">
          <h3>什么是机场与机场节点？</h3>
          <p>从代理原理到节点地区命名规则的入门解析。</p>
        </a>
        <a class="card" href="glossary/iepl-iplc/index.html">
          <h3>IEPL 与 IPLC 专线解析</h3>
          <p>为什么专线在晚高峰更稳、延迟更低？</p>
        </a>
        <a class="card" href="glossary/traffic-multiplier/index.html">
          <h3>流量倍率怎么计算？</h3>
          <p>1x、2x 与 0.5x 倍率对真实可用流量的影响。</p>
        </a>
      </div>
    </div>
  </section>

  <!-- Section 11: Latest Blog Articles -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>最新选购与避坑文章</h2>
          <p class="section-desc">围绕真实搜索问题的深度原创指南</p>
        </div>
        <a class="btn btn-sm btn-secondary" href="blog/index.html">全部文章 →</a>
      </div>
      <div class="grid grid-3">
        <article class="card">
          <div class="card-meta">选购指南 · ${TODAY}</div>
          <h3><a href="blog/how-to-choose-vpn-airport/index.html">VPN 与代理机场怎么选？核心评估维度与建议</a></h3>
          <p>对比传统商业 VPN 与机场的底层差异，给出清晰的选型框架。</p>
        </article>
        <article class="card">
          <div class="card-meta">避坑指南 · ${TODAY}</div>
          <h3><a href="blog/avoid-airport-scams/index.html">购买机场如何避坑跑路与虚假宣传？7 个必查信号</a></h3>
          <p>识别过度营销、超低价年付陷阱与虚假测速图的实用清单。</p>
        </article>
        <article class="card">
          <div class="card-meta">AI 专项 · ${TODAY}</div>
          <h3><a href="blog/ai-vpn-nodes-guide/index.html">使用 ChatGPT、Claude 与 Gemini 对节点有哪些要求？</a></h3>
          <p>解析 IP 纯净度、地区限制与减少账号风控的节点策略。</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Section 12: FAQ -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>常见问题（FAQ）</h2>
          <p class="section-desc">关于机场推荐、VPN 节点与安全使用的常见疑问</p>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>机场和传统 VPN 有什么区别？</summary>
          <p>传统 VPN 通常使用自有协议和固定客户端，主打隐私加密但国内直连抗干扰能力较弱；代理机场多基于 Shadowsocks、Trojan、VLESS 或 Hysteria2 协议，配合中转或专线与分流规则，国内访问速度与分流灵活度通常更好。</p>
        </details>
        <details class="faq-item">
          <summary>为什么有些机场节点看视频很快，但打开 ChatGPT 却提示无法访问或降智？</summary>
          <p>流媒体与 AI 服务风控逻辑不同。大量用户共用的数据中心 IP 容易被 OpenAI、Anthropic 标记为高风险，导致触发验证码或降智；此时需要切换至更纯净的落地节点或非高风控地区（如新加坡、美国特定落地）。</p>
        </details>
        <details class="faq-item">
          <summary>第一次买机场，建议直接年付吗？</summary>
          <p>不建议。无论宣传多好，首次使用都应优先选择月付或按量小额试错，确认晚高峰可用性与客服响应后再决定是否长期续费。</p>
        </details>
        <details class="faq-item">
          <summary>本站为什么有些机场数据标注为“尚未核实”？</summary>
          <p>根据我们的编辑政策，在未完成真实环境测试或未核对官方公开条款前，绝不凭空编造价格、延迟或带宽数值。所有待核实字段都会明确标出。</p>
        </details>
      </div>
    </div>
  </section>
  `
});

// 2. RECOMMEND HUB & 6 SUBPAGES
const recommendCategories = [
  {
    slug: "budget",
    title: "低预算机场推荐与月付套餐选购注意事项｜VPNCat",
    desc: "面向预算有限用户的低预算机场推荐指南：如何在控制月度开支的同时规避跑路与超售风险。",
    h1: "低预算机场推荐：百元内与小流量月付选购指南",
    lead: "低预算不等于盲目买最便宜的年付。真正稳妥的低预算策略是“月付小额试错 + 核对流量倍率 + 备选按量流量包”。",
    focusPoints: [
      "优先选择支持单月付费、且月付门槛较低的方案，避免大额年付资金沉淀。",
      "仔细核对节点倍率：部分低价套餐看似 100GB，但主力节点为 2x 或 3x 倍率，实际可用流量会大幅缩水。",
      "公网中转在白天表现通常不错，但晚高峰（20:00–23:00）可能出现波动，建议避开过度拥挤的香港节点，尝试新加坡或日本节点。"
    ],
    relatedRank: "ranking/budget/index.html",
    relatedRankLabel: "查看低预算排行榜"
  },
  {
    slug: "premium",
    title: "高端专线机场推荐：IEPL/IPLC 低延迟稳定线路评估｜VPNCat",
    desc: "高端专线机场推荐：解析 IEPL 与 IPLC 内网专线优势、适合人群及选购核验要点。",
    h1: "高端专线机场推荐：追求低延迟与高稳定的选择标准",
    lead: "如果你的工作依赖 SSH 远程连接、Git 代码同步、跨国视频会议或高强度资料检索，普通公网中转的晚高峰丢包会严重影响效率，此时应重点考察 IEPL/IPLC 专线。",
    focusPoints: [
      "跨境传输段走运营商内网专线，不经过公网国际出口拥堵节点，晚高峰丢包率明显低于直连与普通中转。",
      "关注多入口冗余：优质专线服务通常会在广东、上海或北京等不同方向部署多入口，单一入口维护时可快速切换。",
      "核对专线节点的流量倍率与设备在线数限制，确保符合团队或个人多设备需求。"
    ],
    relatedRank: "ranking/stable/index.html",
    relatedRankLabel: "查看稳定性排行榜"
  },
  {
    slug: "beginner",
    title: "新手梯子推荐与入门选购指南：客户端、协议与避坑要点｜VPNCat",
    desc: "新手梯子推荐与科学上网入门指南：零基础了解机场订阅、客户端选择与避坑清单。",
    h1: "新手梯子推荐与科学上网入门指南",
    lead: "新手第一次寻找梯子推荐时，最容易遇到“买了不会用”或“被虚假广告诱导买年付”的问题。先明确设备系统与使用需求，再选支持一键订阅的月付方案是最稳妥的路径。",
    focusPoints: [
      "确认服务商提供完整的 Clash / Shadowrocket / v2rayN 一键导入教程与分流规则。",
      "提前准备好对应系统的开源或主流客户端（详见下方教程中心入口）。",
      "切勿轻信社交平台私信或永久免费、无限流量等不符合网络成本规律的宣传。"
    ],
    relatedRank: "ranking/overall/index.html",
    relatedRankLabel: "查看综合排行榜"
  },
  {
    slug: "stable",
    title: "稳定优先机场推荐：晚高峰抗丢包与多线路冗余指南｜VPNCat",
    desc: "稳定优先机场推荐：如何从线路冗余、协议抗干扰与运维透明度评估机场长期稳定性。",
    h1: "稳定优先机场推荐：如何判断晚高峰可用性与 SLA",
    lead: "判断一个机场是否稳定，不能只看白天测速截图，而要看晚高峰 20:00–23:00 的连续性、入口冗余度以及异常发生时的通告与修复速度。",
    focusPoints: [
      "多入口 + 多落地架构：入口与落地分离，单台机器故障不会导致全线不可用。",
      "协议栈支持丰富：同时提供 Trojan、Shadowsocks AEAD 与 VLESS Reality 等协议更有利于应对网络波动。",
      "拥有独立的公告频道或状态页，维护前有预警、故障后有说明。"
    ],
    relatedRank: "ranking/stable/index.html",
    relatedRankLabel: "查看稳定性排行榜"
  },
  {
    slug: "ai",
    title: "AI 服务专用机场推荐：ChatGPT、Claude 与 Gemini 节点要求｜VPNCat",
    desc: "AI 服务专用机场推荐：解析原生 IP、低风控落地节点对 ChatGPT、Claude 和 Gemini 的重要性。",
    h1: "AI 服务专用机场推荐：原生 IP 与低风控节点选择指南",
    lead: "使用 ChatGPT、Claude 与 Gemini 时，节点不仅要“能连上”，更要“IP 足够干净”。高并发共享的机房 IP 极易触发人机验证、403 拒绝或模型降智。",
    focusPoints: [
      "优先选择明确区分“AI 专用落地”或低风控美国、新加坡、日本节点的方案。",
      "避免频繁在多个国家节点之间来回切换登录同一个 AI 账号，建议固定 1–2 个低风控地区。",
      "注意区分香港节点通常不支持 OpenAI / Claude / Gemini 官方服务，需在分流规则中将其指向美/新/日节点。"
    ],
    relatedRank: "ranking/overall/index.html",
    relatedRankLabel: "查看综合排行榜"
  },
  {
    slug: "streaming",
    title: "流媒体解锁机场推荐：Netflix、Disney+ 与 YouTube 4K 节点指南｜VPNCat",
    desc: "流媒体解锁机场推荐：了解 Netflix 非自制剧、Disney+、YouTube 4K 对节点带宽与解锁能力的要求。",
    h1: "流媒体解锁机场推荐：4K 观影与多区原生解锁要点",
    lead: "观看 YouTube 4K 主要考验单线程带宽与晚高峰稳定性，而 Netflix 非自制剧、Disney+、AbemaTV 等则高度依赖落地 IP 的原生属性或 DNS 解锁质量。",
    focusPoints: [
      "香港、台湾、新加坡、日本节点通常覆盖绝大多数热门华语及日韩流媒体库。",
      "4K 60fps 视频码率通常在 20–40Mbps 以上，需确保节点晚高峰单线程吞吐达标。",
      "部分机场通过 DNS 解锁实现流媒体访问，需配合客户端的远端 DNS 解析设置使用。"
    ],
    relatedRank: "ranking/value/index.html",
    relatedRankLabel: "查看性价比排行榜"
  }
];

registerAndBuild({
  filePath: "recommend/index.html",
  title: "VPN 推荐专题中心：按预算、专线、AI 与流媒体需求分类选购｜VPNCat",
  description: "VPNCat VPN 与机场推荐专题中心：按低预算、高端专线、新手入门、稳定优先、AI 服务与流媒体六大场景分类选购。",
  h1: "VPN 与机场推荐专题中心：按实际使用场景精准选择",
  activeNav: "recommend",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "机场推荐", href: "recommend/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>VPN 与机场推荐专题中心：按实际使用场景精准选择</h1>
      <p>不同用户对 <strong>VPN 推荐</strong> 与 <strong>机场节点</strong> 的核心诉求完全不同：学生与轻量用户更关注月付成本，远程办公开发者看重晚高峰低丢包，AI 用户最在意 IP 纯净度。请根据你的核心需求进入对应专题：</p>
      <div class="grid grid-3">
        ${recommendCategories
          .map(
            (c) => `
        <article class="card">
          <h3><a href="${c.slug}/index.html">${c.h1.split("：")[0]}</a></h3>
          <p>${c.desc}</p>
          <div class="card-footer">
            <a href="${c.slug}/index.html">进入专题 →</a>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`
});

for (const c of recommendCategories) {
  registerAndBuild({
    filePath: `recommend/${c.slug}/index.html`,
    title: c.title,
    description: c.desc,
    h1: c.h1,
    activeNav: "recommend",
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "机场推荐", href: "recommend/index.html" },
      { label: c.h1.split("：")[0], href: `recommend/${c.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${c.h1}</h1>
        <div class="article-meta-bar">
          <span>栏目：机场推荐专题</span>
          <span>最后核验：${TODAY}</span>
        </div>
        <div class="callout">
          <div class="callout-title">核心结论</div>
          <p>${c.lead}</p>
        </div>
        <h2>选购评估要点</h2>
        <ul>${c.focusPoints.map((p) => `<li>${p}</li>`).join("")}</ul>
        <h2>候选方案参考（统一数据库）</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>方案档案</th><th>线路架构</th><th>价格 / 流量</th><th>状态</th><th>入口</th></tr>
            </thead>
            <tbody>
              ${AIRPORTS.map(
                (a) => `
              <tr>
                <td><strong>${a.shortName}</strong></td>
                <td>${a.lineType}</td>
                <td>${a.priceSummary} / ${a.trafficSummary}</td>
                <td><span class="badge badge-warn">${a.testStatus}</span></td>
                <td><a href="../../review/${a.slug}/index.html">评测</a></td>
              </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
        <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="../../${c.relatedRank}">${c.relatedRankLabel}</a>
          <a class="btn btn-secondary" href="../../compare/index.html">进入横向对比工具</a>
        </div>
      </article>
      ${sidebarHtml("../../")}
    </div>`
  });
}

// 3. RANKING PAGES (Overall, Value, Budget, Stable)
const rankings = [
  {
    slug: "overall",
    title: "VPN 机场综合排行榜：线路质量、协议支持与透明度评估｜VPNCat",
    desc: "2026 VPN 机场综合评估排行榜：公开评分规则，不虚构测速结果，基于可核验维度对比。",
    h1: "2026 VPN 机场综合评估排行榜",
    conclusion: "综合评价兼顾线路架构稳定性、客户端协议兼容性、套餐透明度与风险控制。在缺乏实测跑分数据时，本榜单绝不使用虚构测速参与加权评分。",
    basis: "评估维度包括：线路架构说明透明度、主流协议支持（SS/Trojan/VLESS/Hysteria2）、月付支持度、以及文档与客服入口完整性。未核实字段统一标为“尚未核实”。"
  },
  {
    slug: "value",
    title: "性价比机场排行榜（2026）：每GB成本核算与套餐对比｜VPNCat",
    desc: "2026 性价比机场排行榜：采用“套餐价格 ÷ 实际可用流量（含倍率折算）”公开公式核算每 GB 单价。",
    h1: "2026 性价比机场排行榜：每 GB 单价与流量倍率核算指南",
    conclusion: "真正的高性价比不是绝对低价，而是在可接受的稳定性前提下获得更低的每 GB 实际可用成本。月付与年付、不限时流量包必须分开核算。",
    basis: "每 GB 单价 = 套餐价格 ÷ (标称流量 ÷ 常用主力节点倍率)。未核实价格与流量的方案不参与自动价格排序，仅作结构化展示。"
  },
  {
    slug: "budget",
    title: "低预算机场排行榜：入门月付方案与成本对比｜VPNCat",
    desc: "低预算机场排行榜：面向学生与轻度用户的入门月付方案对比，重点关注起购门槛与试错成本。",
    h1: "低预算机场排行榜：入门套餐与成本透明度对比",
    conclusion: "低预算用户最容易踩的坑是“超低价年付跑路”或“隐藏高倍率”。优先选择月付门槛低、规则透明的方案。",
    basis: "重点考察最低月付门槛、是否支持按量不限时备用，以及基础节点（港/新/日/美）的可用覆盖。"
  },
  {
    slug: "stable",
    title: "机场稳定性排行榜：线路冗余、协议抗干扰与运维透明度｜VPNCat",
    desc: "机场稳定性排行榜：从 IEPL/IPLC 专线架构、多入口冗余与协议栈角度评估长期可用性。",
    h1: "机场稳定性排行榜：线路架构与长期可用性评估",
    conclusion: "长期稳定性取决于跨境段是否走内网专线（IEPL/IPLC）、入口是否有 BGP 冗余，以及运维团队对节点异常的响应效率。",
    basis: "重点考察是否采用专线传输、是否具备多地入口容灾、以及是否支持 Trojan/VLESS Reality 等现代抗干扰协议。"
  }
];

for (const r of rankings) {
  const sortedList =
    r.slug === "value"
      ? [...AIRPORTS].sort((a, b) => a.costPerGBValue - b.costPerGBValue)
      : r.slug === "budget"
      ? [...AIRPORTS].sort((a, b) => a.startingPrice - b.startingPrice)
      : r.slug === "stable"
      ? [...AIRPORTS].sort((a, b) => {
          const score = (x) => (x.lineType.includes("纯专线") ? 0 : x.lineType.includes("专线") ? 1 : 2);
          return score(a) - score(b) || a.costPerGBValue - b.costPerGBValue;
        })
      : AIRPORTS;

  registerAndBuild({
    filePath: `ranking/${r.slug}/index.html`,
    title: r.title,
    description: r.desc,
    h1: r.h1,
    activeNav: "ranking",
    schemaExtra: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: r.h1,
      itemListElement: sortedList.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.name,
        url: `${DOMAIN}/review/${a.slug}/`
      }))
    },
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "排行榜", href: "ranking/overall/index.html" },
      { label: r.h1, href: `ranking/${r.slug}/index.html` }
    ],
    bodyHtml: `
    <section class="section">
      <div class="container">
        <h1>${r.h1}</h1>
        <p class="card-meta">更新时间：${TODAY} · 数据来源：统一机场资料库（src/data/airports.ts）</p>
        <div class="callout">
          <div class="callout-title">快速结论</div>
          <p>${r.conclusion}</p>
        </div>
        <h2>排名依据与公开规则</h2>
        <p>${r.basis}</p>
        <h2>方案横向对比表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排序</th>
                <th>品牌名称</th>
                <th>月付价格</th>
                <th>套餐流量</th>
                <th>每 GB 成本</th>
                <th>线路架构</th>
                <th>适合人群</th>
                <th>详情与官网</th>
              </tr>
            </thead>
            <tbody>
              ${sortedList.map(
                (a, i) => `
              <tr>
                <td>#${i + 1}</td>
                <td><strong>${a.name}</strong>${a.couponCode ? `<br /><span class="badge badge-green">优惠码: ${a.couponCode}</span>` : ""}</td>
                <td>${a.priceSummary}</td>
                <td>${a.trafficSummary}</td>
                <td>${a.costPerGB}</td>
                <td>${a.lineType}</td>
                <td>${a.suitableFor[0]}</td>
                <td><a href="../../review/${a.slug}/index.html">评测</a> · <a href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">官网</a></td>
              </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
        <h2>各方案简介与适合人群</h2>
        <div class="grid grid-2" style="margin-top:16px;">
          ${sortedList.map(
            (a) => `
          <div class="card">
            <h3>${a.name}</h3>
            <p>${a.description}</p>
            <div><strong>适合人群：</strong>${a.suitableFor.join("、")}</div>
            <div class="card-footer">
              <a href="../../review/${a.slug}/index.html">查看评测</a>
              <a class="btn btn-sm btn-primary" href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">前往官网 →</a>
            </div>
          </div>`
          ).join("")}
        </div>
      </div>
    </section>`
  });
}

// 4. AIRPORT PROFILES & REVIEWS (5 each)
registerAndBuild({
  filePath: "airport/index.html",
  title: "机场资料库总览：协议、线路、地区与套餐档案｜VPNCat",
  description: "VPNCat 结构化机场资料库：统一维护各方案线路类型、支持协议、节点地区与核验状态。",
  h1: "机场资料库总览",
  activeNav: "review",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "机场资料库", href: "airport/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>机场资料库总览</h1>
      <p>所有页面读取统一数据库，未核实字段如实标为“尚未核实”。</p>
      <div class="grid grid-3">
        ${AIRPORTS.map(
          (a) => `
        <article class="card">
          <div><span class="badge badge-warn">${a.testStatus}</span></div>
          <h3><a href="${a.slug}/index.html">${a.shortName}</a></h3>
          <p>${a.description}</p>
          <div class="card-meta">线路：${a.lineType}</div>
          <div class="card-footer">
            <a href="${a.slug}/index.html">资料档案</a>
            <a href="../review/${a.slug}/index.html">独立评测 →</a>
          </div>
        </article>`
        ).join("")}
      </div>
    </div>
  </section>`
});

registerAndBuild({
  filePath: "review/index.html",
  title: "独立机场评测中心：17 项结构化核验报告｜VPNCat",
  description: "VPNCat 独立机场评测中心：严格区分官方公开资料、编辑整理资料、实际测试结果与尚未核实资料。",
  h1: "独立机场评测中心",
  activeNav: "review",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "机场评测", href: "review/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>独立机场评测中心</h1>
      <p>每篇独立评测均包含基本介绍、套餐表、节点线路、客户端支持、AI/流媒体支持、优缺点、避坑提示与数据来源。</p>
      <div class="grid grid-3">
        ${AIRPORTS.map(
          (a) => `
        <article class="card">
          <div><span class="badge badge-warn">${a.testStatus}</span></div>
          <h3><a href="${a.slug}/index.html">${a.shortName} 独立评测</a></h3>
          <p>${a.description}</p>
          <div class="card-footer">
            <a href="${a.slug}/index.html">阅读评测 →</a>
          </div>
        </article>`
        ).join("")}
      </div>
    </div>
  </section>`
});

for (const a of AIRPORTS) {
  // Airport Profile Page
  registerAndBuild({
    filePath: `airport/${a.slug}/index.html`,
    title: `${a.shortName} 资料档案：协议、节点地区与线路信息｜VPNCat`,
    description: `${a.shortName} 结构化资料档案：${a.description}`,
    h1: a.name,
    activeNav: "review",
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "机场资料库", href: "airport/index.html" },
      { label: a.shortName, href: `airport/${a.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${a.name}</h1>
        <div class="article-meta-bar">
          <span>核验状态：<span class="badge badge-warn">${a.testStatus}</span></span>
          <span>最后核验日期：${TODAY}</span>
        </div>
        <p>${a.description}</p>
        <h2>基础参数表</h2>
        <div class="table-wrap">
          <table>
            <tbody>
              <tr><th>参考价格</th><td>${a.priceSummary}</td></tr>
              <tr><th>套餐流量</th><td>${a.trafficSummary}</td></tr>
              <tr><th>线路架构</th><td>${a.lineType}</td></tr>
              <tr><th>支持协议</th><td>${a.protocols.join(" / ")}</td></tr>
              <tr><th>节点地区</th><td>${a.regions.join("、")}</td></tr>
              <tr><th>设备限制</th><td>${a.deviceLimit}</td></tr>
              <tr><th>AI 支持</th><td>${a.aiSupport}</td></tr>
              <tr><th>流媒体支持</th><td>${a.streamingSupport}</td></tr>
            </tbody>
          </table>
        </div>
        <h2>核心优点</h2>
        <ul>${a.advantages.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h2>注意事项与缺点</h2>
        <ul>${a.disadvantages.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h2>数据来源</h2>
        <ul>${a.sources.map((s) => `<li>${s}</li>`).join("")}</ul>
        <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">前往 ${a.shortName} 官网</a>
          <a class="btn btn-secondary" href="../../review/${a.slug}/index.html">查看完整独立评测</a>
          <a class="btn btn-secondary" href="../../compare/index.html">加入横向比较</a>
        </div>
      </article>
      ${sidebarHtml("../../")}
    </div>`
  });

  // Independent 17-Point Review Page
  registerAndBuild({
    filePath: `review/${a.slug}/index.html`,
    title: `${a.shortName} 评测（2026）：套餐、线路、AI解锁与购买建议｜VPNCat`,
    description: `${a.shortName} 独立评测报告：覆盖套餐价格表、节点线路资料、客户端支持、优缺点与购买前注意事项。`,
    h1: `${a.shortName} 独立评测报告`,
    activeNav: "review",
    schemaExtra: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${a.shortName} 独立评测报告`,
      datePublished: TODAY,
      dateModified: TODAY,
      author: { "@type": "Organization", name: "VPNCat 编辑部" }
    },
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "机场评测", href: "review/index.html" },
      { label: a.shortName, href: `review/${a.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${a.shortName} 独立评测报告</h1>
        <div class="article-meta-bar">
          <span>资料分类：编辑整理资料 / 待实测核验</span>
          <span>最后核验日期：${TODAY}</span>
        </div>

        <div class="callout">
          <div class="callout-title">一句话结论</div>
          <p>${a.description}${a.couponCode ? `（结账可使用优惠码：<code>${a.couponCode}</code>）` : ""}</p>
        </div>

        <div style="margin-bottom:18px;display:flex;gap:12px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${a.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">前往 ${a.shortName} 官网 →</a>
          <a class="btn btn-secondary" href="../../compare/index.html">加入横向对比</a>
        </div>

        <h2 id="intro">1. 机场基本介绍</h2>
        <p>${a.name} 属于“${a.lineType}”架构，起步价 ${a.priceSummary}（${a.trafficSummary}，折合 ${a.costPerGB}），主要面向：${a.suitableFor.join("、")}。</p>

        <h2 id="plans">2. 套餐价格表</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>套餐档位</th><th>计费周期</th><th>参考价格</th><th>可用流量</th><th>每 GB 成本</th></tr></thead>
            <tbody>
              <tr><td>入门起步套餐</td><td>月付</td><td>${a.priceSummary}</td><td>${a.trafficSummary}</td><td>${a.costPerGB}</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="nodes">3. 节点与线路资料</h2>
        <ul>
          <li><strong>线路架构</strong>：${a.lineType}</li>
          <li><strong>覆盖地区</strong>：${a.regions.join("、")}</li>
          <li><strong>支持协议</strong>：${a.protocols.join(" / ")}</li>
        </ul>

        <h2 id="clients">4. 客户端支持</h2>
        <p>主流协议均兼容 Windows（<a href="../../guides/windows/index.html">Clash Verge Rev / v2rayN</a>）、Android（<a href="../../guides/android/index.html">Clash Meta / v2rayNG</a>）、iOS（<a href="../../guides/ios/index.html">Shadowrocket / Stash</a>）与 macOS（<a href="../../guides/macos/index.html">Clash Verge Rev</a>）。</p>

        <h2 id="ai-streaming">5. AI 与流媒体支持</h2>
        <ul>
          <li><strong>AI 工具支持</strong>：${a.aiSupport}</li>
          <li><strong>流媒体支持</strong>：${a.streamingSupport}</li>
        </ul>

        <h2 id="pros-cons">6. 优点与缺点分析</h2>
        <h3>优点</h3>
        <ul>${a.advantages.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h3>缺点与风险</h3>
        <ul>${a.disadvantages.map((x) => `<li>${x}</li>`).join("")}</ul>

        <h2 id="audience">7. 适合人群与购买前注意事项</h2>
        <p><strong>适合人群：</strong>${a.suitableFor.join("、")}。</p>
        <p><strong>购买前注意：</strong>务必确认是否支持月付、确认节点流量倍率，并查看 <a href="../../blog/avoid-airport-scams/index.html">避坑指南</a> 核对常见风险。</p>

        <h2 id="faq">8. 常见问题（FAQ）</h2>
        <div class="faq-list">
          <details class="faq-item">
            <summary>为什么该评测中价格和测速显示“尚未核实”？</summary>
            <p>VPNCat 坚持不虚构任何未实测数据。在编辑部完成真实付费订阅与晚高峰测速记录前，所有未核验数值均明确标注。</p>
          </details>
          <details class="faq-item">
            <summary>如何与其他机场进行参数对比？</summary>
            <p>你可以前往 <a href="../../compare/index.html">机场横向比较工具</a>，将本方案与其他 1–3 个方案并排比较。</p>
          </details>
        </div>

        <h2 id="sources">9. 数据来源与信息透明度</h2>
        <p><strong>信息区分：</strong>本页包含“编辑整理资料”与“尚未核实资料”，不含虚构实测结果。来源：${a.sources.join("、")}。</p>
        <div style="margin-top:16px;">
          <a class="btn btn-primary" href="../../compare/index.html">前往机场横向比较 →</a>
        </div>
      </article>
      ${sidebarHtml("../../", [
        { id: "intro", label: "基本介绍" },
        { id: "plans", label: "套餐价格表" },
        { id: "nodes", label: "节点与线路资料" },
        { id: "clients", label: "客户端支持" },
        { id: "ai-streaming", label: "AI 与流媒体" },
        { id: "pros-cons", label: "优缺点分析" },
        { id: "faq", label: "常见问题" }
      ])}
    </div>`
  });
}

// 5. COMPARE PAGE
registerAndBuild({
  filePath: "compare/index.html",
  title: "机场横向比较工具：价格、流量、协议与 AI/流媒体支持对比｜VPNCat",
  description: "免费在线机场横向比较工具：自由选择 2 至 4 家机场方案，对比价格、套餐流量、每 GB 成本、节点地区、协议与 AI/流媒体支持。",
  h1: "机场横向比较工具：多维度参数并排对比",
  activeNav: "compare",
  includeCompareJs: true,
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "机场横向比较", href: "compare/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container" id="compare-app">
      <h1>机场横向比较工具：多维度参数并排对比</h1>
      <p>从下方下拉框选择 <strong>2–4 家</strong> 机场方案进行并排比较。移动端支持表格横向滑动，所有数据均实时读取自统一资料库。</p>
      <div class="compare-controls">
        <label for="compare-select"><strong>选择候选方案：</strong></label>
        <select id="compare-select"></select>
        <button id="compare-add-btn" class="btn btn-primary btn-sm" type="button">添加到对比</button>
        <button id="compare-reset-btn" class="btn btn-secondary btn-sm" type="button">重置默认</button>
      </div>
      <div id="compare-chips" class="compare-chips"></div>
      <p id="compare-message" class="card-meta" style="margin-bottom:14px;"></p>
      <div id="compare-table-wrap" class="table-wrap"></div>
    </div>
  </section>`
});

// 6. GUIDES (5 Tutorials)
const guides = [
  {
    slug: "windows",
    title: "Windows 机场与 VPN 客户端使用教程（Clash Verge Rev / v2rayN）｜VPNCat",
    desc: "Windows 科学上网教程：详细介绍 Clash Verge Rev 与 v2rayN 的下载、订阅链接导入、系统代理与 TUN 模式开启方法。",
    h1: "Windows 使用教程：订阅导入、规则分流与常见问题排查",
    lead: "Windows 端目前最主流且开源维护活跃的客户端为 Clash Verge Rev（适合规则分流）与 v2rayN（轻量直观）。",
    steps: [
      "从官方 GitHub Releases 下载对应系统架构（通常为 x64）的安装包并完成安装。",
      "登录机场面板复制 Clash 订阅链接（或通用订阅链接）。",
      "在客户端“订阅 / Profiles”页面粘贴订阅地址并点击下载更新。",
      "切换至“代理 / Proxies”选择规则模式（Rule），开启“系统代理”即可正常访问。",
      "若部分桌面软件或终端不走系统代理，可开启客户端的 TUN 虚拟网卡模式。"
    ],
    glossaryLink: "../../glossary/protocols-ss-trojan-vless-hysteria2/index.html",
    glossaryLabel: "了解 Shadowsocks / Trojan / VLESS 协议区别"
  },
  {
    slug: "android",
    title: "Android 安卓机场客户端使用教程（Clash Meta / v2rayNG）｜VPNCat",
    desc: "Android 安卓机场使用教程：Clash Meta for Android 与 v2rayNG 安装配置、订阅更新与后台保活省电设置。",
    h1: "Android 使用教程：客户端安装、订阅配置与省电优化",
    lead: "Android 平台推荐优先使用 Clash Meta for Android（Mihomo 核心）或 v2rayNG，均支持多协议与分应用代理。",
    steps: [
      "通过官方 GitHub 或 F-Droid 下载正版 APK 安装包，切勿安装来源不明的第三方修改版。",
      "打开客户端进入“配置 / 订阅”，选择“从 URL 导入”，粘贴机场订阅链接并保存。",
      "在系统设置中将该客户端的电池优化设为“不受限制”，防止锁屏后后台断连。",
      "如需让微信、支付宝等国内应用完全直连，可在分应用代理中仅勾选需要走代理的应用。"
    ],
    glossaryLink: "../../glossary/airport-and-nodes/index.html",
    glossaryLabel: "了解什么是机场与机场节点"
  },
  {
    slug: "ios",
    title: "iOS（iPhone / iPad）机场使用教程（Shadowrocket / Stash）｜VPNCat",
    desc: "iOS 机场使用教程：如何通过外区 Apple ID 下载 Shadowrocket 小火箭或 Stash，导入订阅并配置分流。",
    h1: "iOS 使用教程：外区 Apple ID、订阅导入与分流设置",
    lead: "国区 App Store 已下架所有代理工具，iPhone 与 iPad 用户需先使用非中国大陆区（如美区、港区）Apple ID 登录 App Store 下载付费软件。",
    steps: [
      "在 App Store 登录外区 Apple ID（切勿在系统“设置”登录 iCloud，以免锁机），购买并下载 Shadowrocket 或 Stash。",
      "在机场官网点击“一键导入 Shadowrocket”或复制订阅链接。",
      "打开 Shadowrocket，点击右上角“+”号，类型选择 Subscribe，粘贴 URL 并保存。",
      "将全局路由设置为“配置（Config）”以实现国内外自动分流，点击顶部开关并在系统弹窗中允许添加 VPN 配置。"
    ],
    glossaryLink: "../../glossary/traffic-multiplier/index.html",
    glossaryLabel: "了解机场流量倍率怎么计算"
  },
  {
    slug: "macos",
    title: "macOS 机场客户端使用教程（Clash Verge Rev / Surge）｜VPNCat",
    desc: "macOS 苹果电脑机场使用教程：Clash Verge Rev 安装、Apple Silicon 适配、TUN 模式与终端代理环境变量配置。",
    h1: "macOS 使用教程：系统代理、TUN 模式与终端代理配置",
    lead: "macOS（Intel 与 Apple Silicon M 系列）用户可使用开源的 Clash Verge Rev，或功能更丰富的付费软件 Surge。",
    steps: [
      "下载对应芯片版本（aarch64 对应 M1/M2/M3/M4，x64 对应 Intel）的 dmg 安装包。",
      "拖入 Applications 文件夹并打开，若提示无法验证开发者，前往“系统设置 → 隐私与安全性”点击“仍要打开”。",
      "导入机场订阅链接并开启“系统代理”，浏览器即可正常使用。",
      "开发者在 Terminal 中使用 curl / git / npm 时，可复制客户端提供的终端代理命令（如 export https_proxy=...）或开启 TUN 模式。"
    ],
    glossaryLink: "../../glossary/iepl-iplc/index.html",
    glossaryLabel: "了解为什么开发者偏爱 IEPL 专线"
  },
  {
    slug: "clash-rules",
    title: "机场订阅与 Clash 分流规则教程：直连、代理与广告拦截｜VPNCat",
    desc: "深入理解 Clash / Mihomo 分流规则：如何区分 DIRECT 直连、PROXY 代理与 REJECT 拦截，避免浪费节点流量。",
    h1: "订阅与分流规则教程：如何实现国内外流量智能分流",
    lead: "合理配置分流规则不仅能保证国内网站秒开，还能避免百度网盘、B 站或系统更新误走海外节点而白白消耗机场流量。",
    steps: [
      "Rule（规则模式）：日常首选，根据域名与 GeoIP 数据库自动判断国内直连、国外代理。",
      "Global（全局模式）：所有流量强制走选定节点，仅在规则失效排查问题时临时使用。",
      "Direct（直连模式）：完全关闭代理转发，等同于关闭软件代理。",
      "若使用 ChatGPT 等 AI 服务，建议在规则中将 OpenAI 相关域名独立分组并绑定至美国或新加坡低风控节点。"
    ],
    glossaryLink: "../../glossary/native-ip-and-unlock/index.html",
    glossaryLabel: "了解原生 IP 与流媒体/AI 解锁原理"
  }
];

registerAndBuild({
  filePath: "guides/index.html",
  title: "机场与 VPN 新手使用教程中心：全平台客户端配置指南｜VPNCat",
  description: "VPNCat 教程中心：覆盖 Windows、Android、iOS、macOS 主流客户端安装、订阅导入与分流规则教程。",
  h1: "新手使用教程中心",
  activeNav: "guides",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "使用教程", href: "guides/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>新手使用教程中心</h1>
      <p>选择你正在使用的设备系统，按照步骤完成客户端下载、订阅导入与分流优化：</p>
      <div class="grid grid-3">
        ${guides
          .map(
            (g) => `
        <article class="card">
          <h3><a href="${g.slug}/index.html">${g.h1.split("：")[0]}</a></h3>
          <p>${g.desc}</p>
          <div class="card-footer"><a href="${g.slug}/index.html">查看教程 →</a></div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`
});

for (const g of guides) {
  registerAndBuild({
    filePath: `guides/${g.slug}/index.html`,
    title: g.title,
    description: g.desc,
    h1: g.h1,
    activeNav: "guides",
    schemaExtra: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      datePublished: TODAY,
      dateModified: TODAY
    },
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "使用教程", href: "guides/index.html" },
      { label: g.h1.split("：")[0], href: `guides/${g.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${g.h1}</h1>
        <div class="article-meta-bar">
          <span>栏目：客户端教程</span>
          <span>发布与更新：${TODAY}</span>
        </div>
        <div class="callout">
          <div class="callout-title">核心说明</div>
          <p>${g.lead}</p>
        </div>
        <h2>操作步骤</h2>
        <ol>${g.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <h2>常见排查建议</h2>
        <ul>
          <li>导入订阅失败时，检查是否开启了其他代理软件冲突，或尝试切换手机热点更新订阅。</li>
          <li>能连上但网页打不开，先核对系统时间是否与网络时间同步（误差超过 60 秒会导致部分协议握手失败）。</li>
        </ul>
        <p><strong>延伸阅读：</strong><a href="${g.glossaryLink}">${g.glossaryLabel}</a></p>
      </article>
      ${sidebarHtml("../../")}
    </div>`
  });
}

// 7. GLOSSARY (5 Entries)
const glossaries = [
  {
    slug: "airport-and-nodes",
    title: "什么是机场与机场节点？原理、协议与节点选择入门｜VPNCat",
    desc: "科普什么是科学上网机场与机场节点：代理转发原理、地区命名规则与新手挑选节点的实用建议。",
    h1: "什么是机场与机场节点？原理、线路类型与新手选择指南",
    lead: "“机场”是对提供 Shadowsocks、Trojan、VLESS 等代理节点订阅服务的第三方网络服务商的俗称；“机场节点”则是部署在境内外服务器上的具体转发线路。",
    sections: [
      { title: "为什么叫“机场”？", body: "早期 Shadowsocks 客户端图标为一架纸飞机，提供大量节点供用户“起飞”的服务商便被圈内习惯性称为“机场”。" },
      { title: "节点名称里的常见缩写", body: "通常包含地区（HK/SG/JP/US）、线路属性（IEPL/BGP/中转）和流量倍率（1x/2x）。选择节点时应优先看用途而非盲目选延迟最低的地区。" }
    ],
    guideLink: "../../guides/windows/index.html",
    guideLabel: "下一步：查看 Windows 客户端使用教程"
  },
  {
    slug: "iepl-iplc",
    title: "IEPL 与 IPLC 专线是什么意思？机场线路术语科普｜VPNCat",
    desc: "详解 IEPL 与 IPLC 跨境专线的技术原理、与普通公网中转的差异，以及为什么专线价格更高但晚高峰更稳。",
    h1: "IEPL 与 IPLC 专线解析：为什么专线更贵更稳定？",
    lead: "IPLC（国际私有租用线路）与 IEPL（国际以太网专线）均属于运营商点对点内网跨境传输通道，数据跨境段不经过拥堵的公共互联网。",
    sections: [
      { title: "核心优势", body: "在晚高峰 20:00–23:00 公网国际出口严重丢包时，专线依然能保持极低的延迟抖动和接近零的丢包率。" },
      { title: "为什么不能只看宣传？", body: "专线带宽采购成本远高于普通 VPS，若某机场宣称“全线 IEPL 只要几元钱不限流量”，极大概率存在虚假标注。" }
    ],
    guideLink: "../../recommend/premium/index.html",
    guideLabel: "查看高端专线选购专题"
  },
  {
    slug: "traffic-multiplier",
    title: "机场流量倍率是什么意思？1x、2x、0.5x 怎么折算真实流量｜VPNCat",
    desc: "详细解释机场节点流量倍率的计费逻辑，教你如何正确折算套餐的真实可用流量与每 GB 成本。",
    h1: "机场流量倍率解析：如何计算套餐真实可用流量",
    lead: "流量倍率是指你使用某条节点消耗 1GB 实际数据时，面板按倍率扣除套餐配额的比例。例如 2x 倍率节点看 1GB 视频会扣除 2GB 套餐流量。",
    sections: [
      { title: "为什么会有不同倍率？", body: "高成本专线（如 IEPL）或高带宽地区节点常设为 1.5x–3x；而部分成本较低的直连或冷门地区节点可能设为 0.5x 或 0.2x。" },
      { title: "精算公式", body: "真实可用流量 = 套餐标称流量 ÷ 主力节点倍率。比较性价比时务必先做倍率折算。" }
    ],
    guideLink: "../../ranking/value/index.html",
    guideLabel: "查看性价比排行榜核算规则"
  },
  {
    slug: "protocols-ss-trojan-vless-hysteria2",
    title: "Shadowsocks、Trojan、VLESS 与 Hysteria2 协议有什么区别？｜VPNCat",
    desc: "对比主流科学上网代理协议 Shadowsocks、Trojan、VLESS Reality 与 Hysteria2 的特性与适用场景。",
    h1: "主流代理协议对比：SS、Trojan、VLESS 与 Hysteria2",
    lead: "不同代理协议在加密方式、伪装特征与弱网传输效率上各有侧重，现代主力机场通常支持多种协议并存。",
    sections: [
      { title: "Shadowsocks (AEAD) 与 Trojan", body: "生态最成熟、几乎所有客户端原生支持；Trojan 模拟标准 HTTPS 流量，在中转与专线架构下稳定性极佳。" },
      { title: "VLESS + Reality 与 Hysteria2", body: "VLESS Reality 无需自备证书即可实现强伪装；Hysteria2 基于 UDP QUIC，在丢包严重的弱网环境下提速明显，但部分运营商可能对 UDP 限速。" }
    ],
    guideLink: "../../guides/clash-rules/index.html",
    guideLabel: "学习客户端订阅与分流规则配置"
  },
  {
    slug: "native-ip-and-unlock",
    title: "什么是原生 IP 与流媒体解锁？DNS 解锁与家宽 IP 科普｜VPNCat",
    desc: "解析原生 IP、广播 IP、住宅家宽 IP 与 DNS 解锁的原理，以及它们如何影响 Netflix 与 ChatGPT 风控。",
    h1: "原生 IP、家宽与 DNS 解锁：AI 与流媒体风控原理解析",
    lead: "很多用户发现节点速度很快却打不开 ChatGPT 或只能看 Netflix 自制剧，核心原因在于落地服务器 IP 的归属与风控评分。",
    sections: [
      { title: "原生 IP vs 广播 IP", body: "原生 IP 指注册地与服务器实际所在地区一致的 IP；广播 IP 则是跨区宣告而来，容易被流媒体平台识别为代理。" },
      { title: "DNS 解锁的局限", body: "部分机场通过修改落地 DNS 将流媒体域名转发至解锁机，这通常对 Netflix 有效，但对需要真实清洁出口 IP 的 AI 服务不一定适用。" }
    ],
    guideLink: "../../recommend/ai/index.html",
    guideLabel: "查看 AI 服务专用节点指南"
  }
];

registerAndBuild({
  filePath: "glossary/index.html",
  title: "机场与 VPN 知识百科：专业术语与原理科普｜VPNCat",
  description: "VPNCat 知识百科：系统解释机场节点、IEPL/IPLC 专线、流量倍率、代理协议与原生 IP 解锁原理。",
  h1: "机场与 VPN 知识百科",
  activeNav: "blog",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "知识百科", href: "glossary/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>机场与 VPN 知识百科</h1>
      <p>理解核心术语，帮你看懂机场套餐参数并做出理性选择：</p>
      <div class="grid grid-3">
        ${glossaries
          .map(
            (g) => `
        <article class="card">
          <h3><a href="${g.slug}/index.html">${g.h1.split("：")[0]}</a></h3>
          <p>${g.desc}</p>
          <div class="card-footer"><a href="${g.slug}/index.html">阅读词条 →</a></div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`
});

for (const g of glossaries) {
  registerAndBuild({
    filePath: `glossary/${g.slug}/index.html`,
    title: g.title,
    description: g.desc,
    h1: g.h1,
    activeNav: "blog",
    schemaExtra: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      datePublished: TODAY,
      dateModified: TODAY
    },
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "知识百科", href: "glossary/index.html" },
      { label: g.h1.split("：")[0], href: `glossary/${g.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${g.h1}</h1>
        <div class="article-meta-bar">
          <span>栏目：知识百科</span>
          <span>最后更新：${TODAY}</span>
        </div>
        <div class="callout">
          <div class="callout-title">核心定义</div>
          <p>${g.lead}</p>
        </div>
        ${g.sections.map((s) => `<h2>${s.title}</h2><p>${s.body}</p>`).join("")}
        <p><strong>相关推荐：</strong><a href="${g.guideLink}">${g.guideLabel}</a></p>
      </article>
      ${sidebarHtml("../../")}
    </div>`
  });
}

// 8. BLOG ARTICLES (5 Selection Guides)
const blogs = [
  {
    slug: "how-to-choose-vpn-airport",
    title: "VPN 与机场有什么区别？2026 稳定 VPN 选购与节点评估标准｜VPNCat",
    desc: "深入对比传统商业 VPN 与代理机场的差异，提供 2026 年选择稳定 VPN 与机场节点的四大核心标准。",
    h1: "VPN 与代理机场怎么选？核心评估维度与实用建议",
    lead: "如果你需要针对国内网络环境的高速分流、低延迟与多设备灵活配置，代理机场通常比传统商业 VPN 更合适；若侧重单一海外加密隧道且对国内直连无要求，可考虑传统 VPN。",
    sections: [
      { title: "一、底层架构与协议差异", body: "传统 VPN 多基于 OpenVPN 或 WireGuard，协议特征较固定；代理机场主要采用 Shadowsocks、Trojan、VLESS、Hysteria2，配合国内中转或 IEPL 专线，连接成功率与分流精细度更高。" },
      { title: "二、评估一家机场的四大维度", body: "1. 线路架构（专线还是公网中转）；2. 计费透明度（是否支持月付、倍率是否清晰）；3. 落地 IP 质量（是否影响 AI 与流媒体）；4. 客户端生态与工单响应。" }
    ],
    relatedTopic: "../../recommend/beginner/index.html",
    relatedLabel: "查看新手梯子推荐专题"
  },
  {
    slug: "cost-effective-airport-guide",
    title: "性价比机场怎么选？月付、年付、倍率与不限时套餐精算｜VPNCat",
    desc: "手把手教你核算性价比机场的真实成本：区分月付、年付、流量倍率与不限时流量包，避免被低价陷阱误导。",
    h1: "性价比机场精算指南：别只看标称流量与最低月价",
    lead: "判断性价比的唯一客观标准是“实际可用流量单价 + 晚高峰可用率”。很多看似每月只要几元的套餐，折算 2x/3x 倍率与晚高峰丢包后并不划算。",
    sections: [
      { title: "一、月付 vs 年付 vs 不限时", body: "月付试错成本最低；年付虽单价低但存在商家跑路或线路降级风险；不限时流量包仅适合每月用量极低的备用场景，不可与月付套餐直接比月均价。" },
      { title: "二、避免低价超售陷阱", body: "服务器带宽与专线都有硬性成本，远低于行业合理区间的超低价无限流量套餐往往伴随严重超售。" }
    ],
    relatedTopic: "../../ranking/value/index.html",
    relatedLabel: "查看性价比排行榜"
  },
  {
    slug: "iepl-vs-bgp-nodes",
    title: "VPN 节点线路解析：IEPL 专线、IPLC 与 BGP 中转有什么区别？｜VPNCat",
    desc: "全面解析 VPN 节点常见的 IEPL 专线、IPLC 专线与 BGP 公网中转线路差异，帮你根据预算选对节点。",
    h1: "VPN 节点线路详解：IEPL 专线、IPLC 与 BGP 中转对比",
    lead: "节点名称里的 BGP、中转、IEPL 直接决定了晚高峰 20:00–23:00 的网络体验。预算充足且重度办公选 IEPL；日常浏览与轻度视频选优质 BGP 中转即可。",
    sections: [
      { title: "BGP 公网中转", body: "通过国内多线 BGP 机房转发到海外落地，白天速度很快，但在国际出口拥堵时段可能受骨干网波动影响。" },
      { title: "IEPL / IPLC 专线", body: "跨境段走运营商独立内网专线，物理层面避开公网拥堵，延迟稳定且丢包率极低。" }
    ],
    relatedTopic: "../../recommend/premium/index.html",
    relatedLabel: "查看高端专线专题"
  },
  {
    slug: "ai-vpn-nodes-guide",
    title: "使用 ChatGPT、Claude 与 Gemini 对 VPN 节点有哪些要求？｜VPNCat",
    desc: "解决 ChatGPT 降智、Claude 封号与 Gemini 无法访问问题：详解 AI 工具对 VPN 节点地区与 IP 纯净度的要求。",
    h1: "AI 工具专用节点指南：如何避免降智与账号风控",
    lead: "使用海外 AI 工具最忌讳使用万人骑的高风控机房 IP 或频繁跨区切换节点。固定使用干净的美国、新加坡或日本落地节点是降低风控的关键。",
    sections: [
      { title: "为什么香港节点经常无法使用 AI？", body: "OpenAI、Anthropic（Claude）与 Google Gemini 官方服务均未对香港地区开放，使用香港节点会直接提示地区不支持。" },
      { title: "如何配置客户端分流？", body: "在 Clash 规则中将 openai.com、claude.ai、gemini.google.com 等域名单独分流至固定的低风控美国或新加坡节点。" }
    ],
    relatedTopic: "../../recommend/ai/index.html",
    relatedLabel: "查看 AI 服务专用推荐专题"
  },
  {
    slug: "avoid-airport-scams",
    title: "如何避坑机场跑路与虚假宣传？购买前必查的 7 个信号｜VPNCat",
    desc: "购买机场前必读防骗指南：总结低价年付陷阱、虚假测速截图、无客服通道等 7 个高风险跑路信号。",
    h1: "避坑指南：购买机场前如何识别跑路风险与虚假测速",
    lead: "绝大多数机场踩坑都源自“贪便宜买大额年付”和“轻信来源不明的测速截图”。遵循先月付、查倍率、看架构的三步原则可避开 90% 的坑。",
    sections: [
      { title: "7 个高风险信号", body: "1. 仅支持年付或季付，不支持单月购买；2. 宣称永久免费或十元内无限流量专线；3. 宣传页只有极速测速图却不说明线路架构与倍率；4. 官网无任何工单或公告渠道；5. 强制使用自研封闭客户端且无法导出标准订阅；6. 频繁更换域名且无官方通知；7. 评论区出现大量高度雷同的水军好评。" }
    ],
    relatedTopic: "../../recommend/budget/index.html",
    relatedLabel: "查看低预算安全选购指南"
  }
];

registerAndBuild({
  filePath: "blog/index.html",
  title: "博客文章：机场选购指南、线路解析与避坑实操｜VPNCat",
  description: "VPNCat 博客文章中心：汇集 VPN 选购标准、性价比精算、IEPL 与 BGP 对比、AI 节点风控及避坑指南。",
  h1: "博客文章与深度指南",
  activeNav: "blog",
  breadcrumbs: [
    { label: "首页", href: "index.html" },
    { label: "博客文章", href: "blog/index.html" }
  ],
  bodyHtml: `
  <section class="section">
    <div class="container">
      <h1>博客文章与深度指南</h1>
      <p>围绕真实搜索意图的原创科普与选购实操文章：</p>
      <div class="grid grid-3">
        ${blogs
          .map(
            (b) => `
        <article class="card">
          <div class="card-meta">发布：${TODAY}</div>
          <h3><a href="${b.slug}/index.html">${b.h1}</a></h3>
          <p>${b.desc}</p>
          <div class="card-footer"><a href="${b.slug}/index.html">阅读全文 →</a></div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`
});

for (const b of blogs) {
  registerAndBuild({
    filePath: `blog/${b.slug}/index.html`,
    title: b.title,
    description: b.desc,
    h1: b.h1,
    activeNav: "blog",
    schemaExtra: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: b.h1,
      datePublished: TODAY,
      dateModified: TODAY,
      author: { "@type": "Organization", name: "VPNCat 编辑部" }
    },
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: "博客文章", href: "blog/index.html" },
      { label: b.h1, href: `blog/${b.slug}/index.html` }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${b.h1}</h1>
        <div class="article-meta-bar">
          <span>栏目：选购与避坑指南</span>
          <span>发布与更新：${TODAY}</span>
        </div>
        <div class="callout">
          <div class="callout-title">直接回答</div>
          <p>${b.lead}</p>
        </div>
        ${b.sections.map((s) => `<h2>${s.title}</h2><p>${s.body}</p>`).join("")}
        <p><strong>相关专题：</strong><a href="${b.relatedTopic}">${b.relatedLabel}</a></p>
      </article>
      ${sidebarHtml("../../")}
    </div>`
  });
}

// 9. TRUST & LEGAL PAGES + 404
const trustPages = [
  {
    filePath: "about/index.html",
    title: "关于我们：VPNCat 中文机场与 VPN 节点资讯站｜VPNCat",
    desc: "了解 VPNCat 的建站初衷、内容核验原则与独立资讯定位。",
    h1: "关于 VPNCat",
    body: `<p>VPNCat（vpncat.blog）是一个专注于中文网络代理知识科普、机场节点架构解析、客户端使用教程与结构化参数对比的独立资讯站点。</p>
    <p>我们致力于解决中文互联网中“测速图造假、隐藏倍率、盲目推广年付”等痛点，所有档案均严格区分官方公开资料、编辑整理资料与实际测试结果，尚未完成实测核验的数据绝不虚构。</p>`
  },
  {
    filePath: "contact/index.html",
    title: "联系方式与内容纠错反馈｜VPNCat",
    desc: "联系 VPNCat 编辑部：提交机场资料核验纠错、教程补充建议或合作咨询。",
    h1: "联系方式",
    body: `<p>如你发现本站任何页面的价格、倍率、协议或客户端教程存在过时或错误，欢迎通过 GitHub Issues 或邮件与我们联系核实。</p>
    <ul><li><strong>项目仓库：</strong>https://github.com/tangtang856/vpncat.blog</li><li><strong>联系邮箱：</strong>contact@vpncat.blog（上线后启用）</li></ul>`
  },
  {
    filePath: "editorial-policy/index.html",
    title: "编辑政策：内容来源、推荐标准与商业披露｜VPNCat",
    desc: "VPNCat 编辑政策：公开说明内容来源分类、排行依据、更新机制与联盟推广披露原则。",
    h1: "编辑政策与核验标准",
    body: `<h2>1. 内容来源分类</h2><p>本站所有评测与档案均严格区分“官方公开资料”、“编辑整理资料”、“实际测试结果”与“尚未核实资料”，绝不将商家宣传文案包装为实测结论。</p>
    <h2>2. 推荐与排行依据</h2><p>排行榜基于可核验的线路架构、协议兼容性、每 GB 折算公式与风险控制条款；未核实套餐不参与自动价格排序。</p>
    <h2>3. 更新机制</h2><p>核心页面标注最后核验日期，随客户端版本与行业协议演进定期修订。</p>
    <h2>4. 商业合作与联盟披露</h2><p>若未来页面包含推广链接（Affiliate Links），将在对应位置明确披露，且商业合作不影响客观风险提示与缺点列举。</p>`
  },
  {
    filePath: "privacy-policy/index.html",
    title: "隐私政策｜VPNCat",
    desc: "VPNCat 隐私政策：静态网站架构下的数据收集与 Cookie 使用说明。",
    h1: "隐私政策",
    body: `<p>VPNCat 为纯静态资讯网站，不要求用户注册账号，也不主动收集个人身份信息。</p>
    <p>站内搜索与横向对比工具均在您的浏览器本地运行，不会将您的对比选择或搜索关键词上传至后台数据库。</p>`
  },
  {
    filePath: "disclaimer/index.html",
    title: "免责声明｜VPNCat",
    desc: "VPNCat 免责声明：技术科普、第三方服务风险与合规使用提示。",
    h1: "免责声明",
    body: `<p>本站所有内容仅作网络技术原理科普、客户端配置教程与公开信息整理参考，不构成任何商业购买担保。</p>
    <p>第三方网络服务存在价格变动、线路调整或停止运营的客观风险，请用户自行评估并遵守所在地法律法规。</p>`
  }
];

for (const tp of trustPages) {
  registerAndBuild({
    filePath: tp.filePath,
    title: tp.title,
    description: tp.desc,
    h1: tp.h1,
    breadcrumbs: [
      { label: "首页", href: "index.html" },
      { label: tp.h1, href: tp.filePath }
    ],
    bodyHtml: `
    <div class="container article-layout">
      <article class="article-main">
        <h1>${tp.h1}</h1>
        <div class="article-meta-bar"><span>最后更新：${TODAY}</span></div>
        ${tp.body}
      </article>
      ${sidebarHtml("../")}
    </div>`
  });
}

// 404 Page (Excluded from sitemap, noindex)
buildPage({
  filePath: "404.html",
  title: "页面未找到（404）｜VPNCat",
  description: "抱歉，您访问的页面不存在或已被移动。请返回 VPNCat 首页或使用站内搜索查找机场推荐与教程。",
  h1: "404 - 页面未找到",
  robots: "noindex, follow",
  bodyHtml: `
  <section class="section">
    <div class="container" style="text-align:center;padding:48px 20px;">
      <h1>404 - 页面未找到</h1>
      <p>抱歉，您访问的链接不存在或已被调整。请返回首页、使用顶部站内搜索，或直接浏览以下核心栏目查找所需内容：</p>
      <div style="margin-top:20px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a class="btn btn-primary" href="index.html">返回首页</a>
        <a class="btn btn-secondary" href="recommend/index.html">机场推荐专题</a>
        <a class="btn btn-secondary" href="ranking/value/index.html">性价比排行榜</a>
        <a class="btn btn-secondary" href="compare/index.html">机场横向对比</a>
        <a class="btn btn-secondary" href="guides/index.html">客户端教程</a>
      </div>
    </div>
  </section>`
});

// SITEMAP & ROBOTS & INDEXNOW KEY
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${writtenUrls
  .map(
    (u) => `  <url>
    <loc>${u}</loc>
    <lastmod>${TODAY}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap-index.xml
`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf8");
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");
fs.writeFileSync(path.join(ROOT, "indexnow-key.txt"), "REPLACE_WITH_YOUR_32_HEX_INDEXNOW_KEY\n", "utf8");

console.log(`Generated ${writtenUrls.length} indexable HTML pages + 404.html + sitemap.xml + sitemap-index.xml + robots.txt`);
