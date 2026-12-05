// Deep, brand-specific editorial analysis for all 14 brands (factual, zero fabricated speed tests)
export const BRAND_DEEP_NOTES = {
  breezenet: {
    positioning: "微风网络 Breezenet 在本次收录的 14 家机场中属于“低门槛高流量 IEPL/IPLC 专线”代表。以 ¥8/月起提供 200GB 月度配额，折合单 GB 仅约 ¥0.04，在同价位段具备显著的流量成本优势。",
    protocolAnalysis: "微风网络采用 VLESS 协议体系。VLESS 相比传统 VMess 去除了冗余加密头，配合现代内核（Mihomo / sing-box / Xray）握手开销更低、连接响应更迅速；但需注意部分过旧的第三方客户端版本可能不兼容 VLESS，建议优先使用 Clash Verge Rev、v2rayN 或 Shadowrocket 最新版。",
    costMath: "按 ¥8/月起、200GB 标称流量计算，若主力节点为 1x 倍率，实际可用单价为 ¥0.04/GB；即便部分高成本专线节点启用 2x 倍率，折算单价也仅为 ¥0.08/GB，远低于 ¥0.16–¥0.20/GB 的行业常见水平。",
    ispAdvice: "电信与移动用户建议优先测试香港、新加坡方向的专线入口；联通用户可同步对比日本与新加坡节点。使用 ChatGPT 或 Claude 时，请在客户端规则中避开香港地区，固定绑定新加坡或美国落地。",
    peers: ["flycat", "flyv", "invisible"]
  },
  twilight: {
    positioning: "暮光网络定位于“均衡型专线节点服务”，¥20/月起提供 120GB 月度流量（折合 ¥0.167/GB），兼顾亚太与欧美多区域覆盖，适合追求日常稳定与多设备办公影音的用户。",
    protocolAnalysis: "全线采用 VLESS 协议架构，在抗协议特征识别与长连接稳定性方面表现良好。安装客户端时请确保使用支持 VLESS 的现代内核（如 Clash Verge Rev 内置 Mihomo、iOS Shadowrocket 或 Stash）。",
    costMath: "¥20/月配 120GB 流量属于标准主力档位，每日平均可用约 4GB，足够支撑全天远程办公、Git/代码同步与 1080p–4K 日常流媒体观看。",
    ispAdvice: "亚太区（港/台/新/日）适合低延迟网页与视频，欧美区落地则更适合海外业务后台与部分美区原生流媒体平台。建议先月付体验晚高峰 20:00–23:00 的连续性。",
    peers: ["kuajie", "globalcloud", "invisible"]
  },
  flycat: {
    positioning: "飞猫云主打“IEPL/IPLC 专线 + 优质中转混合调度”，¥7/月起即可获得 150GB 月度流量（单 GB 约 ¥0.047），配合优惠码 flycat888，在入门性价比梯队中竞争力突出。",
    protocolAnalysis: "同时支持 Shadowsocks、Trojan 与 VLESS 三大主流协议，客户端兼容性极广。若某运营商在特定时段对单一协议存在波动，可在客户端内灵活切换 Trojan 或 VLESS 节点作为冗余备份。",
    costMath: "¥7/月起 150GB 流量适合每月用量在 50–150GB 的学生党、AI 高频用户及轻中度流媒体观众。购买前请留意官网不同计费周期（月付/季付/年付）的对应单价与优惠码适用范围。",
    ispAdvice: "AI 工具重度使用者建议在飞猫云订阅中将 OpenAI / Anthropic 相关域名单独分流至新加坡或美国节点；日常浏览与 YouTube 4K 可优先使用香港或日本入口。",
    peers: ["breezenet", "flyv", "firefly"]
  },
  worryfree: {
    positioning: "无忧的核心卖点在于“20 元以内体验真实 IPLC 专线”，¥19/月起提供 100GB 均衡配额（¥0.19/GB），搭配优惠码 wuyou666，适合预算控制在 20 元左右且对晚高峰稳定性有要求的用户。",
    protocolAnalysis: "支持 Shadowsocks 与 V2Ray 协议体系，几乎兼容市面所有桌面与移动端开源客户端，包括轻量级的 v2rayN 与 v2rayNG，上手门槛极低。",
    costMath: "100GB 月度流量适合不进行大体积蓝光原盘下载的日常办公、学术检索与适度流媒体需求。若开启 4K 高码率视频频繁，建议关注官网更高流量档位。",
    ispAdvice: "电信宽带用户在晚高峰容易遇到公网 163 出口拥堵，无忧的 IPLC 专线链路能有效避开跨境公网拥堵段，建议重点测试其香港与新加坡专线节点。",
    peers: ["twilight", "kuajie", "lingdong"]
  },
  civet: {
    positioning: "灵猫定位于“稳健型 IPLC 专线主力机场”，¥25/月起提供 150GB 月度流量（¥0.167/GB），面向对网络连续性要求较高的白领、远程办公者与高清流媒体用户。",
    protocolAnalysis: "采用 V2Ray 与 Shadowsocks 双协议组合，兼顾老牌设备的稳定性与新客户端的规则分流能力。日常使用建议开启 Rule 规则模式，让国内流量直连以节省专线配额。",
    costMath: "相比 100GB/¥20 的方案，灵猫 ¥25/月给到 150GB，单 GB 成本保持在 ¥0.167/GB，同时提供了更充裕的月度余量，减少月底流量告急的概率。",
    ispAdvice: "远程桌面、SSH 长连接与跨国视频会议用户，可优先测试灵猫的新加坡与日本 IPLC 节点；高清观影用户可结合香港与台湾节点切换不同片库。",
    peers: ["flashleap", "invisible", "laddercloud"]
  },
  flashleap: {
    positioning: "闪跃 FlashLeap 主打“IPLC 纯专线骨干网络”，¥24/月起提供 150GB 大流量（¥0.16/GB），支持优惠码 shanyue，重点面向外服游戏加速与对延迟抖动极度敏感的人群。",
    protocolAnalysis: "提供 Shadowsocks、Trojan 与 V2Ray 三协议支持。其中 Trojan 与 Shadowsocks AEAD 在专线环境下转发开销极低，有利于降低实时交互与游戏数据包的处理延迟。",
    costMath: "¥24/月 150GB（¥0.16/GB）在纯专线阵营中处于较具竞争力的价位，使用优惠码 shanyue 后首单成本可进一步下探。",
    ispAdvice: "华南地区用户联机港服/亚服可重点测试香港 IPLC；华东与北方用户可重点测试日本与新加坡 IPLC 节点。建议开启客户端的 TUN 模式以完整接管游戏或终端 UDP/TCP 流量。",
    peers: ["invisible", "civet", "breezenet"]
  },
  firefly: {
    positioning: "萤火虫（Firefly）定位为“低门槛轻量入门方案”，¥8/月起提供 60GB 月度流量（¥0.133/GB），支持优惠码 firefly，适合作为日常查阅资料的轻度主力或第二条备用线路。",
    protocolAnalysis: "采用 VLESS 与 Trojan 现代加密协议组合，兼顾强伪装能力与较低的连接延迟，适合当前主流 Clash Verge Rev、Shadowrocket 与 NekoBox 客户端。",
    costMath: "60GB 流量平均每天约 2GB，完全够用日常网页检索、邮件、社交媒体与少量视频，但若频繁观看 4K 60fps 视频则建议选择更大流量档位或搭配不限时备用方案。",
    ispAdvice: "首次使用建议通过月付测试本地宽带连通性，并配置完善的国内外分流规则（如绕过国内网盘与国内视频站），避免 60GB 流量被无效消耗。",
    peers: ["flycat", "flyv", "breezenet"]
  },
  kuajie: {
    positioning: "跨界采用“全专线网络架构”，¥20/月起提供 120GB 月度配额（¥0.167/GB），面向跨境电商运营辅助、多任务跨设备办公及追求极简稳定连接的用户。",
    protocolAnalysis: "精简支持 Shadowsocks 与 Trojan 两大高成熟度协议，优势在于客户端适配极其广泛、长期运行稳定性高且几乎不会因协议冷门出现兼容报错。",
    costMath: "¥20/月 120GB 属于 20 元主力档位的中坚配置，单 GB 成本 ¥0.167，适合日常办公资料检索与适度流媒体需求。",
    ispAdvice: "注意：若涉及跨境电商店铺后台登录，请务必区分“普通查资料”与“固定独立住宅 IP 店铺运营”的合规边界，避免频繁切换不同国家节点登录同一商业账号。",
    peers: ["twilight", "globalcloud", "worryfree"]
  },
  invisible: {
    positioning: "隐形人主打“企业级 IEPL 纯专线架构”，¥24/月起提供 144GB 大流量（¥0.167/GB），支持优惠码 yxr888，适合对晚高峰抗丢包、AI 工具与流媒体解锁有高要求的用户。",
    protocolAnalysis: "除经典的 Shadowsocks 与 Trojan 外，隐形人还支持基于 QUIC 的 Hysteria2 协议。在校园网、酒店 Wi-Fi 或高丢包弱网环境下，Hysteria2 往往能表现出更强的吞吐韧性；若本地运营商对 UDP 限速，可随时切换回 Trojan。",
    costMath: "144GB 月度配额配合 IEPL 纯专线传输，结合优惠码 yxr888，在高端纯专线阵营中具备良好的性价比平衡。",
    ispAdvice: "AI 重度用户可优先将其新加坡或美国节点绑定至 OpenAI/Claude 策略组；使用 Hysteria2 节点时，请确保客户端内核为 Clash.Meta（Mihomo）或 sing-box 最新版。",
    peers: ["flashleap", "civet", "breezenet"]
  },
  flyv: {
    positioning: "飞V以“¥4.9/月超低起步价 + 罕见不限时流量包”为核心特色，入门月付提供 100GB 流量（¥0.049/GB），试错成本几乎为零，是极低预算用户与寻找灾备线路人群的热门选择。",
    protocolAnalysis: "支持 Trojan 与 V2Ray 协议，覆盖 Clash、v2rayN、Shadowrocket 等绝大多数客户端，导入订阅后即可快速使用。",
    costMath: "¥4.9/月 100GB 门槛极低；同时若你每月实际用量不足 15GB 或仅需作为主力专线的备用线路，可重点关注其不限时流量包（注意购买前核对流量包是否存在长期未登录回收条款）。",
    ispAdvice: "由于定位超低价优化线路，晚高峰 20:00–23:00 的体验可能受公网路由波动影响，建议在月付首月充分测试本地电信/联通/移动网络的实际表现后再决定用途定位。",
    peers: ["breezenet", "flycat", "firefly"]
  },
  laddercloud: {
    positioning: "梯子云 LadderCloud 采用“优化中转与专线结合”架构，¥25/月起提供 125GB 起步流量（高阶套餐可扩展至 500GB 弹性配额），适合大流量下载与重度影音用户。",
    protocolAnalysis: "全覆盖 Shadowsocks、Trojan 与 V2Ray 三大协议，无论桌面端还是移动路由器（OpenWrt PassWall/OpenClash）均能轻松适配。",
    costMath: "入门档 ¥25/月 125GB（¥0.20/GB），其核心优势在于高阶大流量档位（最高 500GB）能满足多设备家庭或重度 4K 观影的大配额需求。",
    ispAdvice: "大流量用户建议开启客户端的 Rule 规则分流，确保 Steam 游戏下载、系统更新与国内高清视频直连，把宝贵的高阶流量留给真正需要加速的海外服务。",
    peers: ["civet", "wavenet", "invisible"]
  },
  wavenet: {
    positioning: "浪网 WaveNet 主打“自研客户端 + 优化线路”，¥30/月起提供 150GB 月度流量（¥0.20/GB），降低纯新手配置第三方软件的学习门槛。",
    protocolAnalysis: "服务端采用 VLESS 与 Trojan 先进协议体系。若习惯使用 Clash Verge Rev 或 Shadowrocket 等开源/第三方客户端，购买前建议在官网或工单确认是否支持直接导出标准订阅链接。",
    costMath: "¥30/月 150GB 定价偏中高端，包含自研客户端运维与线路优化成本，适合预算充足且希望“下载即用、少折腾规则”的用户。",
    ispAdvice: "新手使用一体式客户端时，仍建议定期关注官方公告渠道的客户端版本更新，以获得最新的分流规则与协议安全补丁。",
    peers: ["laddercloud", "civet", "twilight"]
  },
  lingdong: {
    positioning: "灵动云定位于“均衡型优化节点服务”，¥20/月起提供 100GB 月度流量（¥0.20/GB），支持 Trojan 与 Shadowsocks 协议，适合日常网页检索与轻中度办公人群。",
    protocolAnalysis: "Trojan 与 Shadowsocks 的组合在长期运行稳定性和硬件资源占用方面表现温和，老旧手机或路由器也能流畅运行。",
    costMath: "¥20/月 100GB（¥0.20/GB）处于标准月付区间，适合月均流量稳定在 60–90GB 以内的用户。",
    ispAdvice: "建议优先测试其香港与新加坡节点在本地晚高峰的稳定性；如有 AI 工具需求，先用月付小额验证目标落地 IP 的可用性。",
    peers: ["worryfree", "globalcloud", "kuajie"]
  },
  globalcloud: {
    positioning: "全球云采用“深度优化中转架构”，¥20/月起提供 120GB 均衡套餐（¥0.167/GB），支持 VLESS 与 Trojan 双协议及专属优惠码 tt88。",
    protocolAnalysis: "VLESS 与 Trojan 双现代协议栈兼顾了高并发性能与 TLS 特征伪装，在多数宽带网络环境下具备良好的穿透与连接恢复速度。",
    costMath: "¥20/月 120GB（¥0.167/GB）配合优惠码 tt88，在 20 元中转优化档位中具备不错的性价比表现。",
    ispAdvice: "中转架构对本地宽带运营商较为敏感，建议分别测试电信、联通、移动在不同入口节点上的握手延迟，挑选最契合自身宽带的入口长期使用。",
    peers: ["twilight", "kuajie", "lingdong"]
  }
};
