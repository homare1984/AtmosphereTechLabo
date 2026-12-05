"use client";

import Link from "next/link";
import { useLang } from "./language-provider";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 font-mono text-[10px] tracking-[0.2em] text-faint md:flex-row md:items-center md:justify-between md:px-8">
        <span>{t.footer.copyright}</span>
        <span className="hidden md:inline">{t.footer.note}</span>
        <span className="flex items-center gap-5">
          <Link
            href="/privacy"
            className="transition-colors hover:text-signal"
          >
            {t.footer.privacy}
          </Link>
          <a
            href="#top"
            className="text-muted transition-colors hover:text-signal"
          >
            {t.footer.top}
          </a>
        </span>
      </div>
    </footer>
  );
}
