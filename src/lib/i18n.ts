export type Lang = "en" | "ja";

export interface ProductItem {
  index: string;
  name: string;
  url?: string;
  displayUrl?: string;
  description: string;
  meta: string;
  badge: string;
  badgeTone: "live" | "progress";
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
}

export interface Copy {
  nav: { products: string; capabilities: string; lab: string };
  status: string;
  hero: {
    kicker: string;
    title: [string, string];
    body: string;
    meta: { label: string; value: string }[];
  };
  products: { sec: string; heading: string; items: ProductItem[] };
  capabilities: { sec: string; heading: string; items: CapabilityItem[] };
  lab: {
    sec: string;
    heading: string;
    body: string;
    founderLabel: string;
    founder: string;
    locationLabel: string;
    location: string;
    linksLabel: string;
    // Placeholder URLs — replace with the real destinations later.
    links: { label: string; href: string }[];
  };
  footer: { copyright: string; note: string; top: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    nav: { products: "Products", capabilities: "Capabilities", lab: "Lab" },
    status: "OSAKA, JP — ACTIVE",
    hero: {
      kicker: "[ INDEPENDENT AI-NATIVE TECH LAB ]",
      title: [
        "Designing Digital Atmosphere.",
        "Engineering Autonomous Products.",
      ],
      body: "An AI-native tech lab bridging enterprise-scale digital direction and rapid 0-to-1 software engineering.",
      meta: [
        { label: "COORD", value: "34.6937°N / 135.5023°E" },
        { label: "STATUS", value: "ACTIVE" },
        { label: "FOCUS", value: "SPATIAL UX × AX (AI AGENTS)" },
        { label: "SCROLL", value: "EXPLORE ↓" },
      ],
    },
    products: {
      sec: "SEC.01 — INDEX",
      heading: "Selected Products",
      items: [
        {
          index: "01",
          name: "geocheck.tech",
          url: "https://geocheck.tech/",
          displayUrl: "geocheck.tech",
          description:
            "Generative Engine Optimization (GEO) & WebMCP diagnostic platform built for web agencies and digital teams.",
          meta: "GEO / WebMCP PLATFORM",
          badge: "LIVE",
          badgeTone: "live",
        },
        {
          index: "02",
          name: "suikit.dev",
          url: "https://suikit.dev/",
          displayUrl: "suikit.dev",
          description:
            "Developer toolkit and automated on-chain payment-to-GitHub provisioning infrastructure for Sui builders.",
          meta: "DEV TOOLING / WEB3",
          badge: "LIVE",
          badgeTone: "live",
        },
        {
          index: "03",
          name: "Next Release",
          description: "Consumer-facing micro-product currently in incubation.",
          meta: "INCUBATING",
          badge: "IN PROGRESS",
          badgeTone: "progress",
        },
      ],
    },
    capabilities: {
      sec: "SEC.02 — STACK",
      heading: "Capabilities",
      items: [
        {
          index: "01",
          title: "Enterprise DX & Direction",
          description:
            "Web renewals spanning thousands of pages, AI search integration, and large-scale digital architecture.",
        },
        {
          index: "02",
          title: "AI-Native Engineering",
          description:
            "Rapid end-to-end prototyping from concept to production using modern full-stack workflows.",
        },
        {
          index: "03",
          title: "Autonomous Operations",
          description:
            "Zero-touch payment verification, automated access provisioning, and quantitative data pipelines.",
        },
      ],
    },
    lab: {
      sec: "SEC.03 — CONTACT",
      heading: "Lab & Contact",
      body: "Atmosphere Tech Labo is an independent product lab founded by H. Sakaue in Osaka, Japan—exploring the intersection of spatial UX, AI agents, and autonomous software.",
      founderLabel: "FOUNDER",
      founder: "H. SAKAUE",
      locationLabel: "LOCATION",
      location: "OSAKA, JAPAN",
      linksLabel: "CHANNELS",
      links: [
        { label: "GitHub", href: "#" },
        { label: "X", href: "#" },
        { label: "Contact", href: "mailto:" },
      ],
    },
    footer: {
      copyright: "© 2026 ATMOSPHERE TECH LABO",
      note: "DESIGNED & ENGINEERED IN-HOUSE",
      top: "BACK TO TOP ↑",
    },
  },
  ja: {
    nav: { products: "プロダクト", capabilities: "強み", lab: "ラボ" },
    status: "大阪 — 稼働中",
    hero: {
      kicker: "[ インディー AIネイティブ・テックラボ ]",
      title: [
        "デジタルの空気感を設計し、",
        "自律するプロダクトを実装する。",
      ],
      body: "大規模DXのディレクション知見と、AI時代の高速な0→1開発を掛け合わせるインディー・テックラボです。",
      meta: [
        { label: "座標", value: "34.6937°N / 135.5023°E" },
        { label: "状態", value: "稼働中" },
        { label: "領域", value: "空間UX × AX（AIエージェント）" },
        { label: "", value: "スクロール ↓" },
      ],
    },
    products: {
      sec: "SEC.01 — 一覧",
      heading: "プロダクト一覧",
      items: [
        {
          index: "01",
          name: "geocheck.tech",
          url: "https://geocheck.tech/",
          displayUrl: "geocheck.tech",
          description:
            "Web制作会社・広告代理店向けのAI検索（GEO）＆WebMCP診断プラットフォーム。",
          meta: "GEO / WebMCP プラットフォーム",
          badge: "公開中",
          badgeTone: "live",
        },
        {
          index: "02",
          name: "suikit.dev",
          url: "https://suikit.dev/",
          displayUrl: "suikit.dev",
          description:
            "Suiエコシステム向けの開発者ツールキット、およびオンチェーン決済〜GitHubリポジトリ自動招待基盤。",
          meta: "開発者ツール / Web3",
          badge: "公開中",
          badgeTone: "live",
        },
        {
          index: "03",
          name: "Next Release",
          description: "コンシューマー向け新規マイクロプロダクトを企画・開発中。",
          meta: "インキュベーション中",
          badge: "開発中",
          badgeTone: "progress",
        },
      ],
    },
    capabilities: {
      sec: "SEC.02 — スタック",
      heading: "提供できる強み",
      items: [
        {
          index: "01",
          title: "エンタープライズDX・ディレクション",
          description:
            "数千ページ規模のWeb刷新、サイト内AI検索導入、デジタル基盤の全体設計。",
        },
        {
          index: "02",
          title: "AIネイティブ開発",
          description:
            "企画・設計から本番公開までを高速で形にするモダンなフルスタック実装。",
        },
        {
          index: "03",
          title: "自律運用・自動化",
          description:
            "決済検証から権限付与までの自動化、監視Bot、定量データパイプラインの構築。",
        },
      ],
    },
    lab: {
      sec: "SEC.03 — コンタクト",
      heading: "ラボ概要・お問い合わせ",
      body: "Atmosphere Tech Labo は、大阪を拠点とするインディー・テックラボです。大規模DXのディレクション経験とAI・自律システムの実装力を組み合わせ、プロダクトの企画から運用までを一貫して手がけています。",
      founderLabel: "FOUNDER",
      founder: "H. SAKAUE",
      locationLabel: "LOCATION",
      location: "大阪",
      linksLabel: "チャネル",
      links: [
        { label: "GitHub", href: "#" },
        { label: "X", href: "#" },
        { label: "Contact", href: "mailto:" },
      ],
    },
    footer: {
      copyright: "© 2026 ATMOSPHERE TECH LABO",
      note: "企画・設計・実装まで一貫して内製",
      top: "トップへ戻る ↑",
    },
  },
};
