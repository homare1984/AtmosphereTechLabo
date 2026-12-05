"use client";

import { LangToggle } from "./lang-toggle";
import { useLang } from "./language-provider";

export function Header() {
  const { t } = useLang();

  const navItems = [
    { href: "#products", index: "01", label: t.nav.products },
    { href: "#capabilities", index: "02", label: t.nav.capabilities },
    { href: "#journal", index: "03", label: t.nav.journal },
    { href: "#lab", index: "04", label: t.nav.lab },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span aria-hidden className="relative block h-3.5 w-3.5">
            <span className="absolute inset-0 rotate-45 border border-signal/70" />
            <span className="absolute inset-[3.5px] rotate-45 bg-accent/90" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-ink">
            ATMOSPHERE <span className="text-muted">TECH LABO</span>
          </span>
        </a>

        <div className="flex items-center gap-5 md:gap-7">
          <nav className="hidden items-center gap-6 sm:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-1.5 font-mono text-[11px] tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                <span className="text-[9px] text-faint transition-colors group-hover:text-signal">
                  {item.index}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-signal" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-faint">
              {t.status}
            </span>
          </div>

          <LangToggle />
        </div>
      </div>
    </header>
  );
}
