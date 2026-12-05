// Catalog of 100 unique blog articles and 30 unique tutorials for VPNCat.blog
export const BLOG_CATEGORIES = [
  { id: "selection", name: "机场选购与避坑" },
  { id: "cost", name: "性价比与套餐精算" },
  { id: "network", name: "线路架构与网络原理" },
  { id: "ai", name: "AI 工具与科研效率" },
  { id: "streaming", name: "流媒体与娱乐观影" },
  { id: "gaming", name: "游戏加速与低延迟" },
  { id: "protocol", name: "代理协议与技术演进" },
  { id: "security", name: "隐私安全与加密合规" },
  { id: "work", name: "跨境办公与开发者场景" },
  { id: "isp", name: "运营商与地区实操经验" }
];

const RAW_BLOGS = [
  // 1. 机场选购与避坑 (10)
  ["how-to-choose-vpn-airport", "selection", "VPN 与代理机场怎么选？核心评估维度与实用建议", "对比传统商业 VPN 与代理机场的底层差异，提供 2027 年四大核心选型标准。"],
  ["avoid-airport-scams", "selection", "避坑指南：购买机场前如何识别跑路风险与虚假测速", "总结低价年付陷阱、虚假测速截图、无工单通道等 7 个高风险跑路信号。"],
  ["monthly-vs-yearly-airport", "selection", "机场月付好还是年付好？新手试错与资金风险控制分析", "从跑路风险、线路退化与折算优惠三个维度，给出月付与年付的理性决策边界。"],
  ["airport-refund-and-sla", "selection", "机场有退款和 SLA 保障吗？购买前必看的条款细节", "解析第三方机场服务常见退款限制、工单响应周期与服务可用性预期。"],
  ["how-to-read-airport-nodes", "selection", "节点名称里的 IEPL、BGP、2x、原生怎么看懂？", "拆解机场节点命名规律，教你快速识别线路类型、流量倍率与落地属性。"],
  ["free-vpn-vs-paid-airport", "selection", "免费 VPN 和付费机场差距有多大？隐私与带宽真相", "分析免费代理的流量变现逻辑、日志风险与晚高峰可用率瓶颈。"],
  ["airport-overselling-explained", "selection", "什么是机场超售？为什么白天飞快晚高峰却卡成 PPT", "揭秘带宽超售机制与共享出口拥堵原理，教你识别合理定价区间。"],
  ["backup-airport-strategy", "selection", "为什么老用户都会准备一条备用机场？双线灾备策略", "探讨主力专线 + 按量不限时备用的组合方案，降低单点故障风险。"],
  ["airport-domain-blocking-prevention", "selection", "机场官网打不开怎么办？独立订阅域名与防失联方法", "介绍如何保存防失联发布页、备用订阅域名与官方通知频道。"],
  ["airport-customer-support-check", "selection", "从工单与文档质量判断一家机场是否靠谱", "通过教程完整度、公告透明度与客服工单响应速度评估运维专业度。"],

  // 2. 性价比与套餐精算 (10)
  ["cost-effective-airport-guide", "cost", "性价比机场精算指南：别只看标称流量与最低月价", "手把手教你用真实流量单价公式核算月付、年付与倍率套餐的真实成本。"],
  ["traffic-multiplier-math", "cost", "2x、3x、0.5x 流量倍率怎么算？避免流量莫名其妙耗尽", "通过具体观影与下载案例，演示不同倍率节点的实际扣费差异。"],
  ["pay-as-you-go-vs-monthly", "cost", "不限时按量套餐 vs 包月套餐：哪一种更适合你？", "按月均实际流量阈值划分适用人群，避免把不限时套餐当月付对比。"],
  ["100gb-vs-200gb-how-much", "cost", "每月 100GB、150GB、200GB 流量分别够干什么？", "量化网页浏览、高清会议、YouTube 1080p 与 4K 视频的真实流量消耗。"],
  ["coupon-and-renewal-trap", "cost", "首月优惠码与续费原价陷阱：如何计算长期持有成本", "提醒关注优惠码是否仅限首单有效，合理评估长期续费预算。"],
  ["device-limit-and-family-sharing", "cost", "设备数限制与并发 IP 规则：多设备用户怎么选套餐", "解释同时在线设备数与独立 IP 限制的区别，避免触发账号风控封禁。"],
  ["high-traffic-4k-cost", "cost", "重度 4K 流媒体用户的流量预算规划与节流技巧", "通过规则分流与播放器画质策略，大幅降低高码率视频的无效流量消耗。"],
  ["student-budget-airport-plan", "cost", "学生党低预算机场规划：10 元以内月付如何选才稳", "面向高校与轻度学习需求，总结低预算月付方案的筛选重点与避坑底线。"],
  ["enterprise-team-proxy-cost", "cost", "小团队与工作室代理成本核算：独立账号 vs 共享", "分析多成员跨境协作场景下，独立账户与权限隔离的必要性。"],
  ["hidden-fees-in-airports", "cost", "选购机场时容易忽略的隐性成本：手续费、重置与客户端", "盘点支付通道手续费、流量提前重置费用以及 iOS 付费客户端成本。"],

  // 3. 线路架构与网络原理 (10)
  ["iepl-vs-bgp-nodes", "network", "VPN 节点线路详解：IEPL 专线、IPLC 与 BGP 中转对比", "全面对比专线与公网中转在晚高峰丢包、延迟抖动和价格上的核心差异。"],
  ["iplc-vs-iepl-difference", "network", "IPLC 和 IEPL 到底有什么区别？一文讲清二层与以太网专线", "从传输层技术与运营商采购形态科普两者差异及实际体验异同。"],
  ["direct-vs-relay-nodes", "network", "直连机场与中转机场的区别：为什么直连容易晚高峰断流", "解析国内直连海外 VPS 在跨境骨干网拥堵时段面临的路由劣势。"],
  ["bgp-anycast-explained", "network", "什么是 BGP 多线入口？为什么它能提升三网兼容性", "解释电信、联通、移动用户接入同一中转入口时 BGP 自动选路的原理。"],
  ["cn2-gia-vs-iepl", "network", "CN2 GIA 优化直连与 IEPL 专线谁更稳？", "对比电信高端公网 CN2 GIA 与内网专线在抗波动与价格上的取舍。"],
  ["telecom-unicom-mobile-routing", "network", "国内三大运营商跨境路由特性差异与选线思路", "分析电信 163、联通 4837、移动 CMI 的国际出口特点。"],
  ["evening-peak-congestion-why", "network", "为什么每天晚上 8 点到 11 点梯子就变慢？", "从晚高峰家庭宽带并发、国际出口 QoS 与机房带宽竞争拆解原因。"],
  ["packet-loss-vs-latency", "network", "延迟（Ping）低不代表不卡：丢包率与抖动才是关键", "说明为什么 40ms 高丢包节点比 120ms 零丢包节点更影响网页与 SSH 体验。"],
  ["mtu-and-tcp-bbr-explained", "network", "TCP BBR 拥塞控制与 MTU 设置如何影响节点速度", "科普服务端 BBR 算法及客户端 MTU 优化对弱网吞吐量的改善。"],
  ["ipv4-vs-ipv6-proxy-nodes", "network", "代理节点支持 IPv6 有什么用？双栈环境避坑指南", "分析纯 IPv4 与双栈节点在不同宽带和目标网站下的连通性差异。"],

  // 4. AI 工具与科研效率 (10)
  ["ai-vpn-nodes-guide", "ai", "AI 工具专用节点指南：如何避免 ChatGPT 降智与账号风控", "解析 OpenAI、Claude 与 Gemini 对落地 IP 纯净度与地区一致性的要求。"],
  ["chatgpt-downgrade-fix", "ai", "ChatGPT 突然降智或频繁跳验证码？节点排查与解决思路", "定位共享机房 IP 污染原因，通过固定低风控地区节点恢复正常体验。"],
  ["claude-account-ip-safety", "ai", "Claude 账号注册与日常使用的网络环境安全建议", "汇总降低 Anthropic 封号概率的节点固定策略与浏览器隔离习惯。"],
  ["gemini-region-unlock-guide", "ai", "Google Gemini 地区限制与节点选择要点", "说明为何香港节点无法使用 Gemini，以及美、日、新节点的适配情况。"],
  ["cursor-copilot-proxy-setup", "ai", "Cursor 与 GitHub Copilot 编程助手网络超时排查", "解决 IDE 内置 AI 插件不走系统代理导致的请求失败与代码补全卡顿。"],
  ["midjourney-discord-nodes", "ai", "Midjourney 与 Discord 高清生图对节点的稳定性要求", "优化图片加载、长连接断线重连与大文件传输的节点地区选择。"],
  ["perplexity-academic-search", "ai", "科研与文献检索：Perplexity、Google Scholar 节点配置建议", "提升学术检索与 PDF 文献下载速度的分流规则与地区选择技巧。"],
  ["github-huggingface-download", "ai", "GitHub Releases 与 HuggingFace 大模型加速下载方案", "针对开发者拉取模型权重与开源仓库的大流量节点与终端代理技巧。"],
  ["arxiv-scholar-proxy-tips", "ai", "海外开源代码库与学术站点访问慢的精细化分流策略", "避免国内镜像过期问题，让科研站点直走高质量海外通道。"],
  ["ai-api-terminal-routing", "ai", "本地脚本调用 OpenAI / Claude API 时的代理路由配置", "讲解 Python、Node.js 请求走本地 HTTP/SOCKS5 代理端口的正确姿势。"],

  // 5. 流媒体与娱乐观影 (10)
  ["netflix-4k-node-requirements", "streaming", "Netflix 4K 观影需要什么节点？带宽、解锁与区服差异", "拆解奈飞自制剧与非自制剧的解锁差异及 4K HDR 码率要求。"],
  ["disney-plus-unlock-tips", "streaming", "Disney+ 无法播放或提示地区不可用？节点与 DNS 排查", "分析迪士尼风控特征，对比港、台、新、日节点的实际解锁稳定性。"],
  ["youtube-premium-4k-buffering", "streaming", "YouTube 4K 60fps 转圈缓冲？单线程带宽与节点选择", "解释油管高码率视频卡顿原因，以及如何挑选高单线程吞吐节点。"],
  ["spotify-region-sync-guide", "streaming", "Spotify 跨区登录与 14 天海外漫游限制说明", "介绍 Spotify 账号地区与节点 IP 的对应关系及常见登录报错处理。"],
  ["tiktok-node-ip-purity", "streaming", "TikTok 运营与观看对节点 IP 纯净度的特殊要求", "区分日常刷视频与账号运营对机房 IP、住宅 IP 与伪装度的不同要求。"],
  ["twitch-low-latency-routing", "streaming", "Twitch 直播 1080p60 卡顿优化与低延迟节点推荐思路", "针对海外游戏直播流媒体，挑选亚太近距离低丢包落地节点。"],
  ["abema-niconico-japan-nodes", "streaming", "AbemaTV、Niconico 等日区流媒体对日本原生 IP 的需求", "科普日本流媒体严格本土 IP 校验机制及常见解锁识别方法。"],
  ["hbo-max-hulu-us-nodes", "streaming", "Max、Hulu 等美区流媒体的美国原生节点选择要点", "分析美区流媒体常见机房段屏蔽问题与高兼容美西落地选择。"],
  ["tv-box-apple-tv-proxy", "streaming", "客厅大屏观影方案：Apple TV 与安卓电视代理架构对比", "对比在电视端直接装客户端与通过软路由透明代理的优缺点。"],
  ["dns-unlock-vs-native-ip", "streaming", "流媒体 DNS 解锁和原生 IP 有什么区别？稳定性对比", "解释机场常用的 DNS 解锁转发机制及其在高峰期可能出现的瓶颈。"],

  // 6. 游戏加速与低延迟 (10)
  ["gaming-proxy-vs-uu-booster", "gaming", "机场节点能用来打外服游戏吗？与专业网游加速器对比", "客观对比通用代理机场与专业游戏加速器在路由优化与 UDP 转发上的差异。"],
  ["udp-nat-type-proxy-guide", "gaming", "什么是 Full Cone NAT？它如何影响联机游戏匹配", "解释代理协议对 UDP 转发与 NAT 类型的影响，避免联机掉线。"],
  ["steam-store-region-switch", "gaming", "Steam 商店浏览、社区访问与大体积游戏下载分流建议", "实现商店页面走代理、游戏文件下载直连 CDN 以节省机场流量。"],
  ["ps5-xbox-switch-proxy-setup", "gaming", "PS5 / Xbox / Switch 主机加速：局部代理与软路由选择", "说明三大主机端如何通过局域网网关改善联机与更新下载体验。"],
  ["valorant-apex-ping-stability", "gaming", "Apex 与 Valorant 日服/港服联机：低抖动节点挑选技巧", "关注晚高峰延迟方差而非最低单次 Ping 值，减少游戏瞬移与丢包。"],
  ["hysteria2-weak-network-gaming", "gaming", "Hysteria2 协议在弱网环境下的表现与游戏适用性", "分析基于 QUIC 的暴力发包协议在校园网或丢包 Wi-Fi 下的利弊。"],
  ["dns-hijack-in-games", "gaming", "游戏客户端 DNS 污染与本地分流冲突排查", "解决开启代理后游戏反作弊或登录器报错的常见网络冲突。"],
  ["packet-jitter-reduction", "gaming", "如何判断节点是否存在隐性路由绕路与延迟抖动", "介绍连续 Ping 与路由追踪排查跨省绕路的基础思路。"],
  ["hongkong-vs-japan-game-nodes", "gaming", "港服与日服游戏节点怎么选？华南、华东、北方差异", "结合物理距离与运营商海缆走向，按所在地区选择近端低延迟节点。"],
  ["wireguard-vs-trojan-latency", "gaming", "WireGuard 与 Trojan 协议在游戏传输层开销对比", "对比三层隧道与 TLS 封装在实时数据包处理上的延迟特性。"],

  // 7. 代理协议与技术演进 (10)
  ["shadowsocks-aead-overview", "protocol", "Shadowsocks (AEAD) 协议现状：为什么老协议依然好用", "回顾 SS 从 RC4 到 AEAD 2022 的演进，以及在中转专线中的高效率。"],
  ["trojan-tls-camouflage", "protocol", "Trojan 协议原理解析：为什么它能很好地伪装 HTTPS", "讲解 Trojan 借助标准 TLS 握手与回落机制提升连接稳定性的设计。"],
  ["vless-reality-explained", "protocol", "VLESS + Reality 协议解析：无需域名证书的新一代伪装", "科普 Reality 如何消除传统 TLS 指纹特征并降低服务端部署门槛。"],
  ["hysteria2-quic-protocol", "protocol", "Hysteria2 协议详解：QUIC UDP 提速原理与运营商限速应对", "分析 Hysteria2 在高丢包链路上的吞吐优势及 UDP QoS 应对建议。"],
  ["tuic-protocol-comparison", "protocol", "TUIC 协议与 Hysteria2 有什么区别？新一代 UDP 代理对比", "对比两者在多路复用、拥塞控制与客户端生态支持上的差异。"],
  ["vmess-legacy-vs-modern", "protocol", "VMess 协议过时了吗？老牌 V2Ray 协议的优缺点评估", "分析 VMess 在时间同步要求、加密开销及现代场景下的定位。"],
  ["clash-mihomo-core-evolution", "protocol", "从 Clash 到 Mihomo（Clash.Meta）：内核演进与规则兼容", "梳理开源代理内核的更迭，说明为何应优先选择活跃维护的新内核客户端。"],
  ["sing-box-next-gen-core", "protocol", "sing-box 内核有什么优势？全协议统一与低内存占用", "介绍 sing-box 如何整合多协议、支持移动端高能效运行。"],
  ["tls-fingerprint-utls", "protocol", "什么是 TLS 指纹（uTLS）？它如何保护代理握手特征", "通俗解释浏览器 TLS 握手特征模拟在现代抗干扰中的作用。"],
  ["udp-over-tcp-explained", "protocol", "UDP over TCP 是什么？解决运营商 UDP 阻断的兼容方案", "讲解在极端 UDP 限速环境下将 UDP 流量封装进 TCP 传输的原理。"],

  // 8. 隐私安全与加密合规 (10)
  ["dns-leak-prevention-guide", "security", "什么是 DNS 泄漏？开启机场后如何防止本地 DNS 暴露", "解释浏览器与系统绕过代理发送 DNS 请求的隐患及远端解析配置。"],
  ["webrtc-ip-leak-fix", "security", "WebRTC IP 泄漏是什么？浏览器端隐藏真实出口的方法", "说明音视频网页接口可能暴露真实局域网或公网 IP 的机制与防护。"],
  ["zero-log-policy-reality", "security", "机场宣称“零日志”可信吗？代理服务隐私边界客观认知", "理性分析第三方机场的日志能力边界，建立正确的个人隐私防护预期。"],
  ["public-wifi-vpn-safety", "security", "咖啡厅与酒店公共 Wi-Fi 下使用代理节点的加密安全性", "对比纯明文公网、HTTPS 与代理加密隧道在公共热点的安全差异。"],
  ["mitm-and-tls-verification", "security", "为什么不要随意关闭客户端的“跳过证书验证”选项", "警示关闭 TLS 证书校验可能带来的中间人劫持风险。"],
  ["browser-isolation-profiles", "security", "多账号与跨境业务建议：浏览器多配置文件隔离实践", "配合独立 Chrome/Edge Profile 与分流插件隔离不同地区会话 Cookie。"],
  ["password-and-2fa-security", "security", "机场面板账号安全：独立密码与两步验证（2FA）的重要性", "防止撞库导致订阅链接被盗刷流量，定期重置订阅 Token 的习惯。"],
  ["fake-client-malware-warning", "security", "警惕山寨破解版代理客户端：只从官方 GitHub 或商店下载", "列举第三方网盘与搜索引擎推广中常见的带毒客户端伪装套路。"],
  ["split-tunneling-privacy", "security", "全局代理与规则分流哪个更安全？日常使用平衡建议", "从访问速度、隐私需求与国内网银风控角度权衡两种模式。"],
  ["router-level-proxy-risks", "security", "全屋透明代理（软路由）可能带来的意外风险与排查", "提醒软路由配置不当导致的智能家居断网或国内应用风控问题。"],

  // 9. 跨境办公与开发者场景 (10)
  ["remote-work-ssh-stability", "work", "远程办公 SSH 老是断线？保持长连接稳定的节点与客户端设置", "结合 ServerAliveInterval 与低丢包专线节点解决终端频繁断开问题。"],
  ["git-clone-ssh-proxy", "work", "Git 克隆与推送代码走代理：HTTPS 与 SSH 端口分别怎么配", "给出 git config 与 ~/.ssh/config 走本地代理端口的标准配置思路。"],
  ["docker-npm-pip-proxy", "work", "开发者命令行工具（Docker / npm / pip）代理配置要点", "解决容器拉取镜像与包管理器超时问题，避免污染全局环境变量。"],
  ["cross-border-ecommerce-ip", "work", "跨境电商（Amazon / TikTok Shop）能用普通共享机场吗？", "客观分析共享出口 IP 导致多店铺关联风控的风险，区分日常查资料与店铺运营。"],
  ["amazon-shopify-multi-store", "work", "海外独立站与 SaaS 管理后台对固定出口地区的要求", "说明后台登录频繁变更国家 IP 触发安全验证的常见原因。"],
  ["zoom-teams-meeting-stability", "work", "跨国视频会议（Zoom / Teams / Meet）防卡顿分流建议", "优化实时音视频 UDP 传输与国内直连策略，保证会议画面语音流畅。"],
  ["figma-notion-acceleration", "work", "Figma、Notion 与 Linear 协同办公软件加速优化", "配置专属分流规则组，让海外设计协作工具保持秒开同步。"],
  ["cloudflare-cdn-proxy-loop", "work", "访问套了 Cloudflare 的网站频繁弹人机验证怎么办？", "解释共享代理 IP 声誉过低触发 CF 5 秒盾的原因与换节点思路。"],
  ["vscode-remote-ssh-proxy", "work", "VS Code Remote-SSH 连接海外服务器卡顿与插件下载慢解决", "理清本地客户端与远端服务器各自的网络代理路径。"],
  ["cloud-ide-latency-tips", "work", "使用 GitHub Codespaces 等云端开发环境时的节点选择", "优先选择靠近目标云区域（美西/新加坡/东京）的低抖动节点。"],

  // 10. 运营商与地区实操经验 (10)
  ["china-telecom-node-selection", "isp", "中国电信宽带用户怎么选机场线路？避开 163 晚高峰拥堵", "针对电信出国带宽特点，解释中转与 IEPL 专线为何对电信用户尤为重要。"],
  ["china-unicom-node-selection", "isp", "中国联通宽带选线指南：利用好骨干网直连与中转优势", "分析联通在部分日美方向直连表现较好的特点及高性价比选线方案。"],
  ["china-mobile-node-selection", "isp", "中国移动宽带（及手机流量）选机场有哪些注意事项？", "提醒移动宽带对特定海外节点与 UDP 协议的兼容性问题，建议优先港/新中转。"],
  ["campus-network-proxy-tips", "isp", "高校校园网环境使用机场：IPv6、端口封锁与认证页处理", "解决校园网拦截常见代理端口或 Web 认证弹窗冲突的实用技巧。"],
  ["hotel-wifi-portal-bypass", "isp", "出差住酒店连 Wi-Fi 弹不出登录页？先关代理再认证", "解释代理开启状态下拦截 Captive Portal 登录页的原因与快速处理步骤。"],
  ["hongkong-nodes-pros-cons", "isp", "香港节点优缺点全解析：延迟最低但有哪些服务用不了？", "盘点香港节点在网页、港台流媒体的速度优势与 AI 工具地区限制。"],
  ["singapore-nodes-pros-cons", "isp", "新加坡节点深度评估：兼顾低延迟与 AI 工具的全能选择", "说明新加坡节点在东南亚海缆枢纽位置与 ChatGPT/Claude 兼容性上的优势。"],
  ["japan-nodes-pros-cons", "isp", "日本节点使用体验分析：适合动漫流媒体、游戏与低延迟", "分析东京/大阪节点在联通/电信网络下的差异及日区解锁特点。"],
  ["taiwan-nodes-pros-cons", "isp", "台湾节点适合什么场景？华语流媒体与繁中内容加速", "介绍台湾节点在巴哈姆特、奈飞华语库中的独特价值与带宽成本特点。"],
  ["us-uk-nodes-pros-cons", "isp", "美国与英国节点怎么用？AI 注册、海外服务与跨洋延迟", "解析美西（洛杉矶/圣何塞）低延迟优势及英美原生服务适配场景。"]
];

export const BLOG_POSTS = RAW_BLOGS.map(([slug, category, h1, desc]) => ({
  slug,
  category,
  categoryName: BLOG_CATEGORIES.find((c) => c.id === category)?.name || "专题指南",
  h1,
  title: `${h1}｜VPNCat`,
  desc
}));

const RAW_GUIDES = [
  ["windows", "Windows 机场与 VPN 客户端使用教程（Clash Verge Rev / v2rayN）｜VPNCat", "Windows 使用教程：订阅导入、规则分流与常见问题排查", "Windows 科学上网教程：详细介绍 Clash Verge Rev 与 v2rayN 的下载、订阅链接导入、系统代理与 TUN 模式。", "Clash Verge Rev 与 v2rayN 是 Windows 端目前最主流的开源客户端。", ["从官方 GitHub Releases 下载 x64 安装包并安装。", "在机场官网复制 Clash 订阅链接。", "在客户端 Profiles 页面粘贴订阅地址并点击下载更新。", "切换至 Rule 规则模式，开启 System Proxy 系统代理即可使用。", "若桌面应用不走系统代理，可开启 TUN 虚拟网卡模式。"]],
  ["android", "Android 安卓机场客户端使用教程（Clash Meta / v2rayNG）｜VPNCat", "Android 使用教程：客户端安装、订阅配置与省电优化", "Android 安卓机场使用教程：Clash Meta for Android 与 v2rayNG 安装配置、订阅更新与后台保活。", "Android 端推荐优先使用 Clash Meta for Android 或 v2rayNG，均支持多协议与分应用代理。", ["从官方 GitHub Releases 下载正版 APK 安装包。", "打开应用进入配置页面，选择从 URL 导入并粘贴订阅链接。", "在手机系统电池设置中允许该应用后台无限制运行，防止锁屏断连。", "在分应用代理中可设置仅让海外应用或浏览器走代理。"]],
  ["ios", "iOS（iPhone / iPad）机场使用教程（Shadowrocket / Stash）｜VPNCat", "iOS 使用教程：外区 Apple ID、订阅导入与分流设置", "iOS 机场使用教程：通过外区 Apple ID 下载 Shadowrocket 小火箭或 Stash，导入订阅并配置分流。", "国区 App Store 已下架代理软件，需先使用非中国大陆区 Apple ID 登录 App Store 下载。", ["在 App Store（切勿在系统设置 iCloud）登录外区 Apple ID，下载 Shadowrocket 或 Stash。", "在机场官网复制订阅链接或点击一键导入。", "在 Shadowrocket 右上角点击 + 号，类型选 Subscribe，粘贴 URL 保存。", "将全局路由设为 Config（配置模式）并开启顶部连接开关。"]],
  ["macos", "macOS 机场客户端使用教程（Clash Verge Rev / Surge）｜VPNCat", "macOS 使用教程：系统代理、TUN 模式与终端代理配置", "macOS 苹果电脑机场使用教程：Clash Verge Rev 安装、Apple Silicon 适配、TUN 模式与终端代理。", "macOS（Intel 与 Apple Silicon M 系列）用户可使用开源的 Clash Verge Rev 或付费的 Surge。", ["下载对应芯片架构（aarch64 对应 M 系列，x64 对应 Intel）的 dmg 安装包。", "拖入 Applications 并打开，如遇未验证提示请在“系统设置 → 隐私与安全性”点击仍要打开。", "导入机场订阅并开启系统代理，浏览器即可正常访问。", "终端用户可复制客户端提供的 export https_proxy 命令或直接开启 TUN 模式。"]],
  ["clash-rules", "机场订阅与 Clash 分流规则教程：直连、代理与广告拦截｜VPNCat", "订阅与分流规则教程：如何实现国内外流量智能分流", "深入理解 Clash / Mihomo 分流规则：区分 DIRECT 直连、PROXY 代理与 REJECT 拦截，避免浪费流量。", "合理配置分流规则既能保证国内网站直连秒开，又能避免国内下载流量误走节点。", ["Rule（规则模式）为日常首选，根据域名与 GeoIP 自动分流。", "Global（全局模式）强制所有流量走选定节点，仅作排查问题时临时使用。", "Direct（直连模式）完全不经过代理转发。", "使用 AI 工具时建议单独设置规则组并固定绑定美/新节点。"]],
  ["windows-v2rayn-detail", "Windows v2rayN 进阶配置与路由分流设置教程｜VPNCat", "Windows v2rayN 进阶教程：内核切换、路由规则与端口设置", "详解 Windows v2rayN 客户端如何切换 Xray/Sing-box 内核、配置绕过大陆地址与自定义端口。", "v2rayN 轻量直观，支持同时挂载 Xray 与 sing-box 双核心，适合喜欢极简界面的 Windows 用户。", ["下载包含 Core 的 v2rayN 压缩包并解压至非中文路径。", "在“订阅分组”中添加机场订阅 URL 并点击更新全部订阅。", "底部路由模式选择“绕过大陆”或导入自定义规则集。", "按需在参数设置中开启本地 HTTP/SOCKS5 监听端口供其他软件调用。"]],
  ["windows-tun-mode", "Windows TUN 虚拟网卡模式开启与常见问题排查教程｜VPNCat", "Windows TUN 模式教程：让终端、游戏与 UWP 应用全走分流", "解决 Windows 系统代理无法接管终端、Docker、部分桌面客户端流量的问题。", "系统代理仅对遵循 HTTP 代理设置的软件生效，TUN 模式通过创建虚拟网卡接管三层网络流量。", ["以管理员身份运行 Clash Verge Rev 或 v2rayN。", "首次开启前在设置中安装 Service Mode（服务模式）或 WinTun 驱动。", "打开 TUN 模式开关，并确认 DNS 设置已启用 Fake-IP 或兼容模式。", "开启后无需再在终端手动 export 代理变量即可正常 git clone。"]],
  ["macos-surge-basics", "macOS Surge 基础配置、策略组与模块入门教程｜VPNCat", "macOS Surge 入门教程：托管配置、策略组测速与增强模式", "针对 macOS 进阶用户，介绍 Surge 的配置文件结构、托管订阅更新与策略组切换。", "Surge 是 macOS 生态中稳定性极高的付费网络工具，支持托管配置与精细化流量审计。", ["在 Surge 菜单栏选择“配置 → 从 URL 下载配置”导入机场提供的 Surge 托管链接。", "打开“设为系统代理”即可接管浏览器流量，需要接管终端时开启“增强模式”。", "在策略组界面可对香港、新加坡、美国等分组进行延迟测速与节点切换。", "通过 Dashboard 流量监测面板可实时查看每个应用走直连还是代理。"]],
  ["macos-terminal-proxy", "macOS / Linux 终端代理配置指南（Git / npm / pip / Brew）｜VPNCat", "终端代理教程：一键配置 Git、npm、pip 与 Homebrew 走代理", "详细演示如何在 zsh / bash 中配置临时与快捷终端代理命令，解决命令行拉取超时。", "即使浏览器可以正常上网，终端命令默认通常不读取系统代理，需要设置环境变量或开启 TUN。", ["在 ~/.zshrc 中添加快捷别名 alias proxy='export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897'。", "添加取消代理别名 alias unproxy='unset https_proxy http_proxy all_proxy'。", "执行 source ~/.zshrc 使配置生效，需要时输入 proxy 即可。", "注意核对端口号（Clash Verge 默认通常为 7897，v2rayN 默认为 10808/10809）。"]],
  ["ios-apple-id-guide", "外区 Apple ID 注册、安全维护与防锁机注意事项教程｜VPNCat", "外区 Apple ID 教程：安全下载 Shadowrocket 的正确操作姿势", "指导 iOS 用户如何安全获取与使用美区/港区 Apple ID，严格避免在系统设置登录导致的锁机风险。", "使用外区 Apple ID 的核心安全铁律是：只能在 App Store 登录，绝对不要在系统“设置”顶部登录 iCloud。", ["打开 App Store 点击右上角头像滑到底部退出当前国区账号。", "登录外区 Apple ID，若提示 Apple ID 安全弹窗点击“其他选项 → 不升级”。", "搜索并下载 Shadowrocket 或 Stash 等所需工具。", "下载完成后退出外区账号，重新登录自己的国区账号，已下载 App 可正常使用。"]],
  ["ios-stash-rules", "iOS Stash 规则覆写与流媒体策略组配置教程｜VPNCat", "iOS Stash 教程：Clash 兼容配置、覆写脚本与流媒体分流", "Stash 完全兼容 Clash 配置文件格式，本教程讲解如何在 iOS 上配置覆写与策略组。", "Stash 界面现代且原生支持 Clash 订阅，非常适合习惯桌面端 Clash 规则体系的苹果用户。", ["在 Stash 首页点击“配置文件 → 从 URL 下载”导入机场的 Clash 订阅。", "进入规则覆写（Overrides）可按需追加自定义直连或 AI 分流域名。", "点击主页启动按钮并在系统弹窗中允许添加 VPN 描述文件。", "在策略界面可为流媒体或 AI 分组单独指定稳定节点。"]],
  ["ios-quantumult-x", "iOS Quantumult X（圈 X）基础订阅与分流配置教程｜VPNCat", "Quantumult X 教程：节点资源导入、分流引用与策略切换", "介绍 iOS 经典网络工具 Quantumult X 的节点订阅添加、分流规则引用与基础排错。", "Quantumult X 功能强大，适合愿意花几分钟了解分流引用结构的进阶 iOS 用户。", ["打开 Quantumult X 点击右下角风车图标进入设置。", "在“节点 → 节点资源”中添加机场订阅链接并开启自动更新。", "在“分流 → 分流资源”中引用常用国内外分流列表。", "返回首页将运行模式切换为“分流模式”后开启右上角开关。"]],
  ["android-v2rayng-setup", "Android v2rayNG 订阅导入与自定义路由规则教程｜VPNCat", "Android v2rayNG 教程：轻量化配置、绕过局域网及大陆地址", "v2rayNG 体积小巧省电，本教程演示如何在安卓设备上快速完成订阅与分流设置。", "v2rayNG 适合只需要简单连接、不希望配置复杂 YAML 规则的安卓用户。", ["点击左上角菜单进入“订阅分组设置”，点击 + 号粘贴机场通用订阅链接。", "返回主界面点击右上角三点菜单选择“更新订阅”。", "进入“设置 → 路由设置”，将预定义规则选为“绕过局域网及大陆地址”。", "选中列表中的目标节点，点击右下角 V 字按钮即可连接。"]],
  ["android-nekobox", "Android NekoBox / sing-box 客户端配置指南｜VPNCat", "Android NekoBox 教程：支持 Reality / Hysteria2 的全协议客户端", "当机场提供 VLESS Reality 或 Hysteria2 节点时，使用基于 sing-box 的 NekoBox 可获得极佳兼容性。", "NekoBox 原生支持最新代理协议栈，且在安卓后台耗电控制方面表现优秀。", ["从官方 GitHub 下载安装 NekoBox for Android。", "在“分组”页面新建订阅分组，填入机场提供的订阅或 sing-box 订阅链接。", "在设置中确认开启“绕过中国大陆”路由选项。", "长按或点击节点列表测速后，点击底部启动图标连接。"]],
  ["linux-clash-mihomo", "Linux 桌面与无头服务器 Clash / Mihomo 部署教程｜VPNCat", "Linux Mihomo 教程：命令行运行、Systemd 托管与 Web 面板管理", "面向 Ubuntu、Debian、Arch 等 Linux 用户，讲解如何部署 Mihomo 内核并通过浏览器面板管理节点。", "Linux 下通常直接运行 mihomo 二进制文件配合 Metacubexd/Yacd 网页控制台进行管理。", ["从 GitHub Releases 下载对应架构（amd64/arm64）的 mihomo 核心并赋予执行权限。", "下载机场提供的 config.yaml 放置于 /etc/mihomo/config.yaml。", "配置 systemd 服务实现开机自启与守护进程托管。", "通过 external-controller 配置的本地端口在浏览器打开面板切换节点。"]],
  ["openwrt-passwall", "OpenWrt 软路由 PassWall 基础配置与分流教程｜VPNCat", "OpenWrt PassWall 教程：局域网透明代理与节点负载均衡", "在 OpenWrt 路由器上配置 PassWall，让家中电视、游戏机与多设备无需单独安装客户端即可分流。", "路由器透明代理适合家庭多设备共享，但建议仅在性能足够的 x86 或 ARM64 软路由上运行。", ["进入 OpenWrt 管理后台，在“服务 → PassWall”中找到节点订阅标签。", "添加机场订阅链接，勾选自动更新并手动触发一次“手动订阅”。", "在基本设置中选择主节点，TCP/UDP 代理模式建议选“中国列表以外”。", "保存并应用后，检查底部运行状态与百度/Google 连通性测试。"]],
  ["openwrt-openclash", "OpenWrt OpenClash 安装与 Fake-IP / Redir-Host 模式教程｜VPNCat", "OpenClash 教程：内核配置、订阅托管与模式选择建议", "介绍 OpenClash 的核心运行模式差异及常见 DNS 解析冲突的避免方法。", "OpenClash 直接复用 Clash 生态规则，是目前软路由上规则最精细的方案之一。", ["在 OpenClash 全局设置中确认 Meta 内核已正确安装。", "进入“配置订阅”添加机场 Clash 订阅并设置定时更新。", "新手推荐优先使用 Fake-IP（增强）模式以减少 DNS 泄漏与解析延迟。", "启动 OpenClash 后可在 Yacd 控制面板实时查看局域网各设备连接。"]],
  ["apple-tv-proxy", "Apple TV（tvOS）配合 Stash / 软路由看 4K 流媒体教程｜VPNCat", "Apple TV 代理教程：tvOS 原生客户端与旁路由方案对比", "解决 Apple TV 看 Netflix、Disney+、YouTube 4K 时的网络配置问题。", "tvOS 升级至 17+ 后已原生支持 VPN 框架，可直接安装 Stash 或 Shadowrocket tvOS 版，也可由旁路由接管。", ["方法一（原生客户端）：外区 Apple ID 在 Apple TV 商店下载 Stash，通过手机扫码或局域网同步订阅。", "方法二（旁路由）：在 Apple TV 网络设置中手动指定网关与 DNS 为家中 OpenWrt 旁路由 IP。", "观看 4K HDR 时建议优先选择带宽充足的香港、新加坡或台湾节点。"]],
  ["android-tv-clash", "安卓电视与电视盒子 Clash 客户端遥控器适配教程｜VPNCat", "安卓电视代理教程：TV 版客户端安装与大屏观看配置", "针对智能电视与外贸电视盒子（如 Shield TV / Google TV），演示如何安装 TV 适配版客户端。", "普通手机版客户端在电视上可能无法用遥控器聚焦按钮，需选用专门适配 TV 端 UI 的版本。", ["准备 U 盘或通过局域网工具将 Clash for Android TV 版 / NekoBox TV APK 传至电视安装。", "利用手机扫码或局域网网页后台输入机场订阅链接，避免用遥控器输入长网址。", "在分应用代理中可设置仅让 YouTube、Netflix 等海外 TV 应用走代理。"]],
  ["switch-ps5-proxy", "Switch / PS5 游戏主机通过局域网代理加速下载与联机教程｜VPNCat", "游戏主机代理教程：利用电脑客户端“允许局域网连接”加速主机", "无需额外购买硬件，直接使用电脑端 Clash / v2rayN 共享局域网 HTTP 代理给 Switch 或 PS5。", "当只需要加速主机商店浏览或游戏更新下载时，电脑局域网代理是最零成本的方案。", ["在电脑端 Clash Verge Rev 开启“允许局域网连接（Allow LAN）”，记下电脑内网 IP 与端口（如 7897）。", "确保电脑与游戏主机连接在同一个路由器 Wi-Fi 下。", "在 Switch 或 PS5 网络设置中手动配置代理服务器，填入电脑 IP 与端口号。", "测试连接后即可加速商店下载；如玩高对抗联机游戏建议配合软路由转发 UDP。"]],
  ["chrome-switchyomega", "Chrome / Edge 浏览器 SwitchyOmega 精细化分流教程｜VPNCat", "SwitchyOmega 教程：仅让指定浏览器或网页走代理的轻量方案", "不想开启全系统代理影响其他软件时，使用浏览器扩展接管特定标签页流量是最佳方案。", "配合 SwitchyOmega（或 ZeroOmega）可实现“工作浏览器直连、海外资料浏览器走代理”的完美隔离。", ["在 Chrome/Edge 扩展商店安装 ZeroOmega / Proxy SwitchyOmega。", "新建情景模式（如 Proxy），协议选 HTTP 或 SOCKS5，服务器填 127.0.0.1，端口填客户端端口。", "新建“自动切换”模式，添加常用海外域名规则走 Proxy，其余默认直连。", "将客户端设为不接管系统代理，仅由浏览器插件按需转发。"]],
  ["sing-box-quickstart", "sing-box 多平台配置文件结构与快速入门教程｜VPNCat", "sing-box 入门教程：理解 route、outbounds 与 dns 模块", "sing-box 是目前多平台统一且性能极佳的新一代代理内核，本教程带你快速看懂其配置逻辑。", "相比传统客户端，sing-box 将入站、出站、路由与 DNS 高度模块化，官方客户端覆盖 iOS/Android/macOS。", ["在机场后台查看是否提供专属 sing-box JSON 订阅链接，或使用支持转换的客户端。", "了解核心四大块：inbounds（本地监听）、outbounds（机场节点）、route（分流）、dns。", "移动端用户可直接下载官方 SFI (iOS) 或 SFA (Android) 导入配置文件使用。"]],
  ["dns-fakeip-vs-redir", "Clash Fake-IP 与 Redir-Host 模式原理解析与切换教程｜VPNCat", "Fake-IP vs Redir-Host 教程：两种 DNS 工作模式怎么选", "解释 Clash 客户端设置中常见的 Fake-IP 与 Redir-Host 两种模式差异及排错方法。", "日常使用建议默认 Fake-IP 以获得更快的域名解析响应；仅在部分特殊内网或软件冲突时切回 Redir-Host。", ["Fake-IP 模式下客户端会立即返回 198.18.0.x 虚拟地址，减少本地等待真实 DNS 解析的时间。", "Redir-Host 模式先等待 DNS 返回真实 IP 再决定直连或代理，兼容性高但略慢半拍。", "若在公司内网遇到域名解析异常，可在配置文件 dns.enhanced-mode 中切换模式测试。"]],
  ["dns-leak-test-fix", "DNS 泄漏检测方法与客户端远端 DNS 修复教程｜VPNCat", "DNS 泄漏检测与修复教程：确保浏览器不暴露本地运营商 DNS", "教你使用公开检测页检查是否存在 DNS 泄漏，并在客户端配置文件中开启远端安全 DNS 解析。", "如果代理已连接但 DNS 请求仍由本地宽带运营商解析，不仅存在隐私暴露，还可能导致流媒体解锁失败。", ["连接机场节点后，访问公开 DNS Leak Test 工具查看检测出的 DNS 服务器归属地。", "若出现国内运营商 IP，检查客户端是否启用了 DNS 覆写与 DoH/DoT 远端解析。", "确保代理域名匹配规则由远端节点完成解析，而非本地直连 DNS。"]],
  ["subscription-converter", "机场订阅链接转换（Subconverter）使用与安全注意事项教程｜VPNCat", "订阅转换使用教程：何时需要转换及如何保护订阅隐私", "当机场只提供通用节点链接而你的客户端需要 Clash/Surge 格式时，如何使用订阅转换并避免密钥泄露。", "订阅链接包含你的账户凭证，切勿将订阅地址随便粘贴进来源不明的公网在线转换网站。", ["优先使用机场后台自带的专属订阅链接（如“一键复制 Clash 订阅”）。", "若必须使用转换工具，优先使用客户端内置转换功能或在本地 Docker 自建 Subconverter。", "如果不小心在不可信网站使用过转换，请立即去机场面板重置订阅链接。"]],
  ["ai-rule-grouping", "为 ChatGPT / Claude / Gemini 单独配置 AI 策略组教程｜VPNCat", "AI 策略组配置教程：固定美/新节点防止频繁切换地区封号", "演示如何在 Clash 客户端中让常规网页走香港低延迟节点，同时让 AI 工具自动固定走新加坡或美国节点。", "将 AI 流量与日常浏览隔离，是避免香港节点报错“地区不支持”和防止账号风控的最佳实践。", ["在客户端覆写规则中为 openai.com、anthropic.com、claude.ai、gemini.google.com 指定 AI 策略组。", "将该 AI 策略组手动固定在机场的新加坡或美国低风控节点上，不要设为自动测速切换。", "开启服务后刷新浏览器缓存，确认访问 AI 平台时页面正常无地区提示。"]],
  ["streaming-rule-grouping", "为 Netflix / Disney+ / YouTube 配置流媒体策略组教程｜VPNCat", "流媒体策略组教程：灵活切换港/台/新/日区服片库", "学会将流媒体平台与日常网页分开路由，看剧时一键切换特定地区节点而不影响其他应用。", "不同地区的 Netflix 与 Disney+ 片库差异很大，独立策略组能让你秒切台湾或日本区服。", ["在规则模式中定位 Streaming / Netflix / YouTube 策略组。", "根据你想看的片库将其手动指定为台湾、香港、日本或新加坡解锁节点。", "YouTube 若仅追求 4K 流畅度，可绑定延迟最低、带宽最稳的香港或新加坡节点。"]],
  ["latency-test-methods", "正确测试节点延迟与单线程吞吐的方法（避开 ICMP 假延迟）｜VPNCat", "节点真实测速教程：TCPing / URL-Test 与单线程下载实测", "为什么客户端里显示的 30ms 绿字打开网页还是慢？教你区分真实握手延迟与虚假 ICMP Ping。", "真正有参考价值的测速是在目标客户端里测试 HTTPS URL-Test 延迟，以及在晚高峰测试 4K 视频单线程吞吐。", ["在客户端中使用“测速（URL-Test）”功能，它测量的是实际经过代理握手到达目标网站的耗时。", "不要只看系统 cmd ping，中转入口的 ICMP 延迟不代表海外落地真实可用性。", "在晚上 20:00–23:00 打开 YouTube 4K 视频，开启统计信息（Stats for nerds）观察真实 Connection Speed。"]],
  ["custom-direct-rules", "自定义直连规则（公司内网、NAS、校园网与国内服务）教程｜VPNCat", "自定义直连规则教程：避免内网地址、NAS 与网盘误走代理", "手动添加 DOMAIN-SUFFIX 与 IP-CIDR 直连规则，保护私有网络访问与节省机场流量。", "合理的直连白名单能彻底解决开启代理后打不开路由器后台、公司 OA 或 NAS 变慢的问题。", ["确保 RFC1918 私有网段（192.168.0.0/16、10.0.0.0/8、172.16.0.0/12）位于规则最顶部并设为 DIRECT。", "将公司内网域名（如 *.company.internal）与个人 NAS 域名加入直连规则。", "若某些国内网盘或视频客户端走错了代理，在连接日志中找到对应域名并添加 DIRECT 规则。"]],
  ["troubleshooting-checklist", "机场连不上、打不开网页与订阅更新失败 10 步排查手册｜VPNCat", "机场故障排查手册：10 步快速定位断连、超时与订阅失败", "遇到节点全红、有流量但打不开网页或订阅更新报错时的系统化自助排查清单。", "90% 的连接异常并非机场跑路，而是本地时间误差、端口冲突或订阅未更新导致的。", ["1. 核对设备系统时间是否自动同步（误差超过 60 秒会导致 TLS/VMess 握手失败）。", "2. 检查是否同时开启了其他 VPN、杀毒软件网络防火墙或浏览器代理插件造成冲突。", "3. 先关闭代理尝试更新一次订阅，或切换手机 4G/5G 热点更新订阅。", "4. 查看机场官网面板套餐是否过期、流量是否耗尽或设备数超限。", "5. 切换不同地区节点（如从香港切至新加坡）及切换 Rule/Global 模式对比测试。"]]
];

export const GUIDES_LIST = RAW_GUIDES.map(([slug, title, h1, desc, lead, steps]) => ({
  slug,
  title,
  h1,
  desc,
  lead,
  steps
}));
