"use client";

import Link from "next/link";
import { LanguageProvider, useLang } from "./language-provider";
import { LangToggle } from "./lang-toggle";
import { GeometricOrnament } from "./ornament";
import { Reveal } from "./reveal";

function PrivacyContent() {
  const { t } = useLang();
  const p = t.privacy;

  return (
    <div className="relative min-h-svh bg-void font-sans text-ink">
      <div aria-hidden className="noise" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span aria-hidden className="relative block h-3.5 w-3.5">
              <span className="absolute inset-0 rotate-45 border border-signal/70" />
              <span className="absolute inset-[3.5px] rotate-45 bg-accent/90" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-ink">
              ATMOSPHERE <span className="text-muted">TECH LABO</span>
            </span>
          </Link>
          <LangToggle />
        </div>
      </header>

      <main className="relative mx-auto max-w-4xl px-5 pb-24 pt-36 md:px-8">
        <GeometricOrnament
          variant="orbit"
          className="pointer-events-none absolute -right-24 top-24 hidden h-[280px] w-[280px] opacity-50 lg:block"
        />
        <Reveal>
          <div className="mb-6 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.25em] text-signal">
              [ POLICY ]
            </span>
            <span className="font-mono text-[11px] tracking-[0.25em] text-faint">
              {p.updated}
            </span>
            <span aria-hidden className="reveal-x h-px flex-1 bg-line" />
          </div>
          <h1 className="text-3xl font-medium tracking-[-0.02em] text-ink md:text-5xl">
            {p.title}
          </h1>
        </Reveal>

        <div className="mt-16">
          {p.sections.map((s, i) => (
            <Reveal key={i} delay={i * 60}>
              <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[220px_1fr] md:gap-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-mono text-xs tracking-[0.15em] text-ink">
                    {s.heading}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-muted">{s.body}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Link
            href="/"
            className="group mt-14 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted transition-colors hover:text-signal"
          >
            {p.back}
          </Link>
        </Reveal>
      </main>
    </div>
  );
}

export function PrivacyView() {
  return (
    <LanguageProvider>
      <PrivacyContent />
    </LanguageProvider>
  );
}
