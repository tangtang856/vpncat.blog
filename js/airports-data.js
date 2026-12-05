// Client-side data mirror for Compare & Search tools (Synced with src/data/airports.ts)
window.VPNCAT_AIRPORTS = [
  {
    id: "airport-value",
    name: "性价比月付型方案（待核实档案 #01）",
    slug: "airport-value",
    priceSummary: "尚未核实",
    trafficSummary: "尚未核实",
    costPerGB: "尚未核实",
    lineType: "公网 BGP 中转（待核实）",
    regions: ["香港", "新加坡", "日本", "美国"],
    protocols: ["Shadowsocks", "Trojan", "VLESS"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实（建议优先选新/美低风控节点）",
    streamingSupport: "尚未核实",
    advantages: [
      "支持月付试错，降低资金沉淀风险",
      "中转入口覆盖广，适配多运营商",
      "兼容主流 Clash / v2ray / Shadowrocket 客户端"
    ],
    disadvantages: [
      "晚高峰可能存在局部带宽竞争",
      "共享 IP 可能触发 AI 工具风控",
      "当前价格与测速尚未核实"
    ],
    testStatus: "unverified",
    reviewPath: "review/airport-value/index.html",
    profilePath: "airport/airport-value/index.html"
  },
  {
    id: "airport-iepl",
    name: "IEPL 专线稳定型方案（待核实档案 #02）",
    slug: "airport-iepl",
    priceSummary: "尚未核实",
    trafficSummary: "尚未核实",
    costPerGB: "尚未核实",
    lineType: "IEPL / IPLC 专线（待核实）",
    regions: ["香港 IEPL", "新加坡 IEPL", "日本 IEPL", "美国"],
    protocols: ["Trojan", "Shadowsocks (AEAD)", "VLESS"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实（需结合落地 IP 判断）",
    streamingSupport: "尚未核实",
    advantages: [
      "跨境段不走公网拥堵路由，晚高峰更稳定",
      "适合远程办公、SSH 与高清视频会议",
      "多入口冗余降低单线波动"
    ],
    disadvantages: [
      "线路采购成本高，月付门槛偏高",
      "部分专线节点可能存在高于 1x 倍率",
      "当前价格与测速尚未核实"
    ],
    testStatus: "unverified",
    reviewPath: "review/airport-iepl/index.html",
    profilePath: "airport/airport-iepl/index.html"
  },
  {
    id: "airport-beginner",
    name: "新手友好全端型方案（待核实档案 #03）",
    slug: "airport-beginner",
    priceSummary: "尚未核实",
    trafficSummary: "尚未核实",
    costPerGB: "尚未核实",
    lineType: "混合中转线路（待核实）",
    regions: ["香港", "台湾", "新加坡", "日本", "美国"],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    advantages: [
      "一键导入主流客户端订阅，门槛低",
      "配套新手教程与规则较完整",
      "覆盖 Windows / Android / iOS / macOS"
    ],
    disadvantages: [
      "每 GB 成本可能略高于极客型机场",
      "当前套餐与工单响应尚未核实"
    ],
    testStatus: "unverified",
    reviewPath: "review/airport-beginner/index.html",
    profilePath: "airport/airport-beginner/index.html"
  },
  {
    id: "airport-ai",
    name: "AI 与流媒体落地型方案（待核实档案 #04）",
    slug: "airport-ai",
    priceSummary: "尚未核实",
    trafficSummary: "尚未核实",
    costPerGB: "尚未核实",
    lineType: "中转 + 优质落地 IP（待核实）",
    regions: ["美国", "新加坡", "日本", "台湾", "英国"],
    protocols: ["VLESS + Reality", "Trojan", "Shadowsocks"],
    deviceLimit: "尚未核实",
    aiSupport: "ChatGPT / Claude / Gemini（待实测）",
    streamingSupport: "Netflix / YouTube 4K / Disney+（待实测）",
    advantages: [
      "注重落地 IP 干净度，降低 AI 账号风控",
      "多地区出口便于切换流媒体区服",
      "适合科研、开发与内容创作场景"
    ],
    disadvantages: [
      "优质落地成本较高且解锁状态随上游变化",
      "当前解锁实测尚未核实"
    ],
    testStatus: "unverified",
    reviewPath: "review/airport-ai/index.html",
    profilePath: "airport/airport-ai/index.html"
  },
  {
    id: "airport-flex",
    name: "轻量按量不限时方案（待核实档案 #05）",
    slug: "airport-flex",
    priceSummary: "尚未核实",
    trafficSummary: "尚未核实",
    costPerGB: "尚未核实",
    lineType: "公网中转 / 轻量直连（待核实）",
    regions: ["香港", "新加坡", "日本", "美国"],
    protocols: ["Shadowsocks", "Hysteria2", "VLESS"],
    deviceLimit: "尚未核实",
    aiSupport: "尚未核实",
    streamingSupport: "尚未核实",
    advantages: [
      "流量不按月清零，适合低频与备用场景",
      "避免月付流量闲置浪费",
      "适合作为主力专线的第二条灾备线路"
    ],
    disadvantages: [
      "不限时套餐不可与月付套餐直接混淆比较",
      "需注意长期有效性与商家存续风险",
      "当前流量包价格尚未核实"
    ],
    testStatus: "unverified",
    reviewPath: "review/airport-flex/index.html",
    profilePath: "airport/airport-flex/index.html"
  }
];

window.VPNCAT_SEARCH_INDEX = [
  { title: "首页：2026 机场推荐与 VPN 节点选购指南", desc: "核心推荐、快速答案、排行榜与新手入门入口", url: "index.html" },
  { title: "推荐专题：低预算机场推荐", desc: "百元内与小流量月付选购注意事项", url: "recommend/budget/index.html" },
  { title: "推荐专题：高端专线机场推荐", desc: "IEPL / IPLC 低延迟稳定线路评估", url: "recommend/premium/index.html" },
  { title: "推荐专题：新手梯子推荐与入门指南", desc: "首次选购客户端、协议与避坑要点", url: "recommend/beginner/index.html" },
  { title: "推荐专题：稳定优先机场推荐", desc: "晚高峰抗丢包与多线路冗余评估", url: "recommend/stable/index.html" },
  { title: "推荐专题：AI 服务专用机场推荐", desc: "ChatGPT、Claude、Gemini 原生 IP 节点要求", url: "recommend/ai/index.html" },
  { title: "推荐专题：流媒体解锁机场推荐", desc: "Netflix、Disney+ 与 YouTube 4K 观影指南", url: "recommend/streaming/index.html" },
  { title: "排行榜：综合排行榜", desc: "基于公开核验维度的综合评估榜单", url: "ranking/overall/index.html" },
  { title: "排行榜：性价比排行榜", desc: "每 GB 成本核算与流量倍率折算公式", url: "ranking/value/index.html" },
  { title: "排行榜：低预算排行榜", desc: "入门月付方案与资金风险控制对比", url: "ranking/budget/index.html" },
  { title: "排行榜：稳定性排行榜", desc: "线路冗余、协议抗干扰与运维透明度", url: "ranking/stable/index.html" },
  { title: "工具：机场横向比较工具", desc: "自由选择 2-4 家机场进行多维度参数并排对比", url: "compare/index.html" },
  { title: "教程：Windows 机场与 VPN 使用教程", desc: "Clash Verge Rev 与 v2rayN 安装、导入与分流", url: "guides/windows/index.html" },
  { title: "教程：Android 安卓机场使用教程", desc: "Clash Meta for Android 与 v2rayNG 配置指南", url: "guides/android/index.html" },
  { title: "教程：iOS（iPhone/iPad）机场教程", desc: "外区 Apple ID、Shadowrocket 与 Stash 设置", url: "guides/ios/index.html" },
  { title: "教程：macOS 机场客户端使用教程", desc: "Clash Verge Rev 与 TUN 模式、终端代理配置", url: "guides/macos/index.html" },
  { title: "教程：订阅与 Clash 分流规则教程", desc: "直连、代理与广告拦截规则编写与排查", url: "guides/clash-rules/index.html" },
  { title: "百科：什么是机场与机场节点？", desc: "代理机场原理、节点地区与协议入门", url: "glossary/airport-and-nodes/index.html" },
  { title: "百科：IEPL 与 IPLC 专线解析", desc: "为什么专线更贵、延迟更低且晚高峰更稳", url: "glossary/iepl-iplc/index.html" },
  { title: "百科：流量倍率是什么意思？", desc: "1x、2x、0.5x 流量倍率的真实消耗计算", url: "glossary/traffic-multiplier/index.html" },
  { title: "百科：Shadowsocks / Trojan / VLESS / Hysteria2 对比", desc: "四大主流代理协议特点与适用场景", url: "glossary/protocols-ss-trojan-vless-hysteria2/index.html" },
  { title: "百科：原生 IP、家宽与 DNS 解锁", desc: "AI 与流媒体风控原理解析", url: "glossary/native-ip-and-unlock/index.html" },
  { title: "文章：VPN 与机场怎么选？", desc: "传统商业 VPN 与代理机场的差异及选购标准", url: "blog/how-to-choose-vpn-airport/index.html" },
  { title: "文章：性价比机场精算指南", desc: "月付、年付、倍率与不限时套餐真实成本对比", url: "blog/cost-effective-airport-guide/index.html" },
  { title: "文章：IEPL 专线与 BGP 中转对比", desc: "不同线路架构在晚高峰的表现差异", url: "blog/iepl-vs-bgp-nodes/index.html" },
  { title: "文章：AI 工具专用 VPN 节点指南", desc: "使用 ChatGPT、Claude 与 Gemini 如何避免风控", url: "blog/ai-vpn-nodes-guide/index.html" },
  { title: "文章：购买机场如何避坑跑路？", desc: "购买前必查的 7 个高风险信号", url: "blog/avoid-airport-scams/index.html" }
];
