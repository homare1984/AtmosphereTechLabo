"use client";

import { useLang } from "./language-provider";

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center gap-1.5 border border-line px-2 py-1 font-mono text-[11px] tracking-[0.1em]"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`transition-colors ${
          lang === "en" ? "text-signal" : "text-faint hover:text-ink"
        }`}
      >
        EN
      </button>
      <span className="text-faint/50">/</span>
      <button
        type="button"
        onClick={() => setLang("ja")}
        aria-pressed={lang === "ja"}
        className={`transition-colors ${
          lang === "ja" ? "text-signal" : "text-faint hover:text-ink"
        }`}
      >
        JA
      </button>
    </div>
  );
}
