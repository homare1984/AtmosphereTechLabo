"use client";

import { CharReveal } from "./char-reveal";
import { GeometricOrnament } from "./ornament";
import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const GLYPHS = [
  <svg key="tri" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
    <polygon points="8,2.5 14,13.5 2,13.5" stroke="rgba(56,189,248,0.6)" />
  </svg>,
  <svg key="sq" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
    <rect x="4" y="4" width="8" height="8" transform="rotate(45 8 8)" stroke="rgba(56,189,248,0.6)" />
  </svg>,
  <svg key="cir" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
    <circle cx="8" cy="8" r="5.5" stroke="rgba(56,189,248,0.6)" />
    <circle cx="8" cy="8" r="1.4" fill="rgba(56,189,248,0.6)" />
  </svg>,
];

export function Capabilities() {
  const { t } = useLang();
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-16 overflow-hidden border-b border-line"
    >
      <GeometricOrnament
        variant="orbit"
        className="pointer-events-none absolute -right-20 bottom-8 hidden h-[340px] w-[340px] opacity-60 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="02"
          kicker={t.capabilities.sec}
          title={t.capabilities.heading}
        />
        <div className="grid gap-12 md:grid-cols-3 md:gap-0">
          {t.capabilities.items.map((c, i) => (
            <Reveal
              key={c.index}
              delay={i * 120}
              className="md:border-l md:border-line md:py-1 md:pl-8 md:pr-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <div className="mb-8 flex items-center gap-3">
                {GLYPHS[i]}
                <span className="font-mono text-xs tracking-[0.2em] text-signal">
                  /{c.index}
                </span>
                <span aria-hidden className="h-px w-8 bg-line" />
              </div>
              <h3 className="text-lg font-medium tracking-tight text-ink md:text-xl">
                <CharReveal text={c.title} step={18} />
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {c.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
