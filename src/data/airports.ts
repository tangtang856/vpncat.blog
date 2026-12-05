export interface Plan {
  name: string;
  billingCycle: "monthly" | "quarterly" | "yearly" | "one-time";
  price: number | null;
  currency: string;
  trafficGB: number | null;
  multiplierNote: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;
  officialUrl?: string;
  affiliateUrl?: string;
  startingPrice?: number;
  currency?: string;
  plans: Plan[];
  protocols: string[];
  regions: string[];
  deviceLimit?: string;
  aiSupport?: string[];
  streamingSupport?: string[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  sources: string[];
  lastVerified?: string;
  testStatus: "tested" | "official-data" | "unverified";
  lineType: string;
  trafficSummary: string;
  priceSummary: string;
}

/**
 * 统一机场资料库（Canonical Data Source）
 * 注：根据编辑政策，未完成实测与官方核验的商业品牌价格与测速数据一律标注为“尚未核实”，不虚构任何具体数值。
 */
export const airports: Airport[] = [
  {
    id: "airport-value",
    name: "性价比月付型方案（待核实档案 #01）",
    slug: "airport-value",
    description:
      "面向日常网页浏览、社交媒体与轻量视频需求的中转节点架构方案，强调按月付费与可控流量成本。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "基础月付套餐（待核实）",
        billingCycle: "monthly",
        price: null,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "尚未核实（需确认是否存在 1x/2x 倍率）",
        verified: false,
      },
    ],
    protocols: ["Shadowsocks", "Trojan", "VLESS"],
    regions: ["香港", "新加坡", "日本", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实（建议优先选择新加坡/美国低风控节点）"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "支持月付试错，降低跑路与资金沉淀风险",
      "常见中转入口覆盖广，适合多运营商宽带环境",
      "兼容 Clash Verge Rev、v2rayN、Shadowrocket 等主流客户端",
    ],
    disadvantages: [
      "晚高峰高峰期可能出现局部带宽竞争",
      "部分低价节点可能存在共享 IP 导致 AI 工具风控提示",
      "当前档案价格与实测延迟尚未核实",
    ],
    suitableFor: ["预算有限的入门用户", "日常查阅资料与轻度视频用户", "先月付试用的谨慎型用户"],
    sources: ["编辑部架构评估标准", "协议公开技术规范"],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    lineType: "公网 BGP 中转（待核实）",
    trafficSummary: "尚未核实",
    priceSummary: "尚未核实",
  },
  {
    id: "airport-iepl",
    name: "IEPL 专线稳定型方案（待核实档案 #02）",
    slug: "airport-iepl",
    description:
      "采用跨境专线内网传输的高稳定性节点架构，重点解决晚高峰丢包、延迟抖动与远程办公连接中断问题。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "专线标准月付（待核实）",
        billingCycle: "monthly",
        price: null,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "尚未核实（部分专线会按 1.5x–3x 计费）",
        verified: false,
      },
    ],
    protocols: ["Trojan", "Shadowsocks (AEAD)", "VLESS"],
    regions: ["香港 IEPL", "新加坡 IEPL", "日本 IEPL", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实（需结合落地 IP 干净度判断）"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "跨境段不经过公网拥堵路由，晚高峰丢包率通常更低",
      "SSH、远程桌面、代码仓库同步与高清会议更稳定",
      "多入口冗余设计可减少单线故障影响",
    ],
    disadvantages: [
      "线路采购成本高，月付单价通常显著高于普通中转",
      "部分专线节点可能启用高于 1x 的流量倍率",
      "当前档案价格与实测延迟尚未核实",
    ],
    suitableFor: ["远程办公与跨境开发者", "对晚高峰稳定性要求极高的用户", "预算充足的长期主力需求"],
    sources: ["编辑部专线架构评估标准", "跨境网络路由公开资料"],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    lineType: "IEPL / IPLC 专线（待核实）",
    trafficSummary: "尚未核实",
    priceSummary: "尚未核实",
  },
  {
    id: "airport-beginner",
    name: "新手友好全端型方案（待核实档案 #03）",
    slug: "airport-beginner",
    description:
      "针对首次接触机场与 VPN 节点的新手设计，重点考察订阅导入便捷度、客户端文档完整度与基础客服响应。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "入门月付套餐（待核实）",
        billingCycle: "monthly",
        price: null,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "尚未核实",
        verified: false,
      },
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "新加坡", "日本", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "提供一键导入 Clash / Shadowrocket 订阅链接，配置门槛低",
      "配套新手教程清晰，减少客户端规则配置出错率",
      "支持主流桌面与移动端系统",
    ],
    disadvantages: [
      "部分面向新手的套餐每 GB 单价可能略高于极客型机场",
      "当前档案具体套餐与工单响应速度尚未核实",
    ],
    suitableFor: ["第一次使用机场的新手", "iOS / Android / Windows 多端切换用户", "希望减少折腾成本的人群"],
    sources: ["编辑部新手入门评估清单"],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    lineType: "混合中转线路（待核实）",
    trafficSummary: "尚未核实",
    priceSummary: "尚未核实",
  },
  {
    id: "airport-ai",
    name: "AI 与流媒体落地型方案（待核实档案 #04）",
    slug: "airport-ai",
    description:
      "侧重落地 IP 质量与地区解锁能力，面向需要稳定访问 ChatGPT、Claude、Gemini 及主流 4K 流媒体的用户。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "AI/流媒体月付（待核实）",
        billingCycle: "monthly",
        price: null,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "尚未核实",
        verified: false,
      },
    ],
    protocols: ["VLESS + Reality", "Trojan", "Shadowsocks"],
    regions: ["美国", "新加坡", "日本", "台湾", "英国"],
    deviceLimit: "尚未核实",
    aiSupport: ["ChatGPT（待实测）", "Claude（待实测）", "Gemini（待实测）"],
    streamingSupport: ["Netflix（待实测）", "YouTube 4K（待实测）", "Disney+（待实测）"],
    advantages: [
      "重点区分落地 IP 属性与地区可用性，降低 AI 账号降智或风控概率",
      "美、日、新、台多地区落地便于切换不同流媒体区服",
      "适合科研、编程辅助与内容创作者",
    ],
    disadvantages: [
      "原生 IP 或家宽落地成本较高，且解锁状态会随上游风控动态变化",
      "当前档案解锁实测结果尚未核实",
    ],
    suitableFor: ["高频使用 AI 工具的开发者与学生", "Netflix / Disney+ 多区观影用户", "需要固定地区出口的场景"],
    sources: ["编辑部 AI 与流媒体风控评估框架"],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    lineType: "中转 + 优质落地 IP（待核实）",
    trafficSummary: "尚未核实",
    priceSummary: "尚未核实",
  },
  {
    id: "airport-flex",
    name: "轻量按量不限时方案（待核实档案 #05）",
    slug: "airport-flex",
    description:
      "采用一次性购买固定流量、不按自然月清零的计费模式，适合作为主力机场的备用节点或极低频使用场景。",
    officialUrl: undefined,
    affiliateUrl: undefined,
    startingPrice: undefined,
    currency: "CNY",
    plans: [
      {
        name: "按量流量包（待核实）",
        billingCycle: "one-time",
        price: null,
        currency: "CNY",
        trafficGB: null,
        multiplierNote: "尚未核实（注意核对是否含有效期限制）",
        verified: false,
      },
    ],
    protocols: ["Shadowsocks", "Hysteria2", "VLESS"],
    regions: ["香港", "新加坡", "日本", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "流量不过期，适合每月用量不足 10GB 的低频用户",
      "适合作为主力专线机场的灾备线路",
      "不会因为单月出差或未开机造成月付流量浪费",
    ],
    disadvantages: [
      "不限时套餐不适合直接与月付套餐按月均价混为一谈",
      "需注意部分商家存在长期未登录回收或线路缩水风险",
      "当前档案具体流量包价格尚未核实",
    ],
    suitableFor: ["低频查阅资料的轻度用户", "需要第二条备用线路的稳健用户", "不希望每月固定扣费的人群"],
    sources: ["编辑部按量套餐核算规范"],
    lastVerified: "尚未核实",
    testStatus: "unverified",
    lineType: "公网中转 / 轻量直连（待核实）",
    trafficSummary: "尚未核实",
    priceSummary: "尚未核实",
  },
];
