export type Lang = "en" | "ja";

// Set this to your form backend endpoint (e.g. Formspree / Web3Forms / your own API route).
// While empty, submissions surface the error state instead of sending.
export const FORM_ENDPOINT = "";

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
  nav: {
    products: string;
    capabilities: string;
    journal: string;
    lab: string;
  };
  status: string;
  hero: {
    kicker: string;
    title: [string, string];
    body: string;
    meta: { label: string; value: string }[];
  };
  products: { sec: string; heading: string; items: ProductItem[] };
  capabilities: { sec: string; heading: string; items: CapabilityItem[] };
  journal: {
    sec: string;
    heading: string;
    posts: { title: string; date: string; href: string }[];
  };
  lab: {
    sec: string;
    heading: string;
    body: string;
    founderLabel: string;
    founder: string;
    locationLabel: string;
    location: string;
    topics: string[];
    form: {
      topicPlaceholder: string;
      topicRequired: string;
      name: string;
      email: string;
      message: string;
      consentPre: string;
      privacyLink: string;
      consentPost: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  footer: { copyright: string; note: string; privacy: string; top: string };
  privacy: {
    title: string;
    updated: string;
    back: string;
    sections: { heading: string; body: string }[];
  };
}

export const copy: Record<Lang, Copy> = {
  en: {
    nav: {
      products: "Products",
      capabilities: "Capabilities",
      journal: "Journal",
      lab: "Lab",
    },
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
          title: "DX & Direction",
          description:
            "Web renewals spanning thousands of pages, AI adoption, and large-scale digital architecture.",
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
    journal: {
      sec: "SEC.03 — JOURNAL",
      heading: "Journal",
      posts: [
        {
          title: "Why we built a GEO & WebMCP diagnostic platform",
          date: "2025.11.20",
          href: "#",
        },
        {
          title: "Automating GitHub provisioning from on-chain payments",
          date: "2025.10.02",
          href: "#",
        },
        {
          title: "Spatial UX notes — designing atmosphere, not screens",
          date: "2025.08.14",
          href: "#",
        },
      ],
    },
    lab: {
      sec: "SEC.04 — CONTACT",
      heading: "Lab & Contact",
      body: "Atmosphere Tech Labo is an independent product lab founded by H. Sakaue in Osaka, Japan—exploring the intersection of spatial UX, AI agents, and autonomous software.",
      founderLabel: "FOUNDER",
      founder: "H. SAKAUE",
      locationLabel: "LOCATION",
      location: "OSAKA, JAPAN",
      topics: [
        "GENERAL INQUIRY",
        "PROJECT / WORK REQUEST",
        "COLLABORATION",
        "PRODUCT QUESTION",
        "OTHER",
      ],
      form: {
        topicPlaceholder: "— SELECT TOPIC —",
        topicRequired: "PLEASE SELECT A TOPIC",
        name: "NAME",
        email: "EMAIL",
        message: "MESSAGE",
        consentPre: "I agree to the ",
        privacyLink: "Privacy Policy",
        consentPost: "",
        submit: "SEND ↗",
        sending: "SENDING…",
        success: "MESSAGE SENT — THANK YOU",
        error: "FAILED TO SEND — PLEASE TRY AGAIN",
      },
    },
    footer: {
      copyright: "© 2026 ATMOSPHERE TECH LABO",
      note: "DESIGNED & ENGINEERED IN-HOUSE",
      privacy: "PRIVACY",
      top: "BACK TO TOP ↑",
    },
    privacy: {
      title: "Privacy Policy",
      updated: "LAST UPDATED — 2026.12.05",
      back: "← BACK TO LAB",
      sections: [
        {
          heading: "Information We Collect",
          body: "When you use the contact form, we collect the name, email address, and message content you submit. No other personal information is collected automatically.",
        },
        {
          heading: "Purpose of Use",
          body: "Collected information is used solely to respond to your inquiry and to provide related information about our products and services.",
        },
        {
          heading: "Third-Party Disclosure",
          body: "We do not disclose personal information to third parties except where required by law.",
        },
        {
          heading: "Cookies & Analytics",
          body: "This site does not use cookies or third-party analytics or tracking tools.",
        },
        {
          heading: "Data Retention",
          body: "Submitted information is retained only for the period necessary to handle your inquiry and is deleted thereafter.",
        },
        {
          heading: "Contact",
          body: "For questions regarding this policy, please reach out via the contact form on the top page.",
        },
        {
          heading: "Revisions",
          body: "This policy may be revised as needed. The latest version is always posted on this page.",
        },
      ],
    },
  },
  ja: {
    nav: {
      products: "プロダクト",
      capabilities: "強み",
      journal: "ジャーナル",
      lab: "ラボ",
    },
    status: "大阪 — 稼働中",
    hero: {
      kicker: "[ AIネイティブ・テックラボ ]",
      title: [
        "デジタルを設計し、",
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
          title: "DX・ディレクション",
          description:
            "数千ページ規模のWeb刷新、AI導入、デジタル基盤の全体設計。",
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
    journal: {
      sec: "SEC.03 — ジャーナル",
      heading: "ジャーナル",
      posts: [
        {
          title: "GEO・WebMCP診断プラットフォームを作った理由",
          date: "2025.11.20",
          href: "#",
        },
        {
          title: "オンチェーン決済からGitHub招待を自動化する仕組み",
          date: "2025.10.02",
          href: "#",
        },
        {
          title: "空間UXの設計メモ — 画面ではなく空気感をつくる",
          date: "2025.08.14",
          href: "#",
        },
      ],
    },
    lab: {
      sec: "SEC.04 — コンタクト",
      heading: "ラボ概要・お問い合わせ",
      body: "Atmosphere Tech Labo は、大阪を拠点とするインディー・テックラボです。大規模DXのディレクション経験とAI・自律システムの実装力を組み合わせ、プロダクトの企画から運用までを一貫して手がけています。",
      founderLabel: "FOUNDER",
      founder: "H. SAKAUE",
      locationLabel: "LOCATION",
      location: "大阪",
      topics: [
        "一般のお問い合わせ",
        "制作・開発のご依頼",
        "コラボレーション",
        "プロダクトについて",
        "その他",
      ],
      form: {
        topicPlaceholder: "— 要件を選択 —",
        topicRequired: "要件を選択してください",
        name: "お名前",
        email: "メールアドレス",
        message: "メッセージ",
        consentPre: "",
        privacyLink: "プライバシーポリシー",
        consentPost: "に同意する",
        submit: "送信 ↗",
        sending: "送信中…",
        success: "送信しました — ありがとうございます",
        error: "送信に失敗しました。もう一度お試しください",
      },
    },
    footer: {
      copyright: "© 2026 ATMOSPHERE TECH LABO",
      note: "企画・設計・実装まで一貫して内製",
      privacy: "プライバシー",
      top: "トップへ戻る ↑",
    },
    privacy: {
      title: "プライバシーポリシー",
      updated: "最終更新日 — 2026.12.05",
      back: "← ラボへ戻る",
      sections: [
        {
          heading: "収集する情報",
          body: "お問い合わせフォームをご利用の際、ご入力いただいた氏名・メールアドレス・お問い合わせ内容を収集します。その他の個人情報を自動で収集することはありません。",
        },
        {
          heading: "利用目的",
          body: "収集した情報は、お問い合わせへの回答および関連するご案内のためのみに使用します。",
        },
        {
          heading: "第三者提供",
          body: "法令に基づく場合を除き、個人情報を第三者に提供することはありません。",
        },
        {
          heading: "Cookie・アクセス解析",
          body: "当サイトではCookieや第三者のアクセス解析・トラッキングツールは使用していません。",
        },
        {
          heading: "データの保持",
          body: "送信いただいた情報は、お問い合わせ対応に必要な期間のみ保持し、その後削除します。",
        },
        {
          heading: "お問い合わせ",
          body: "本ポリシーに関するお問い合わせは、トップページのお問い合わせフォームよりご連絡ください。",
        },
        {
          heading: "改定",
          body: "本ポリシーは必要に応じて改定することがあります。最新版は常に本ページに掲載します。",
        },
      ],
    },
  },
};
