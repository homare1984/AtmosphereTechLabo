"use client";

import { CharReveal } from "./char-reveal";
import { GeometricField } from "./geometric-field";
import { LineReveal } from "./line-reveal";
import { Reveal } from "./reveal";
import { useLang } from "./language-provider";

export function Hero() {
  const { lang, t } = useLang();

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden border-b border-line"
    >
      <GeometricField />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_80%,rgba(43,75,255,0.08),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent"
      />

      {/* geometric corner ticks */}
      <span aria-hidden className="absolute left-5 top-20 font-mono text-xs text-faint/60 md:left-8">+</span>
      <span aria-hidden className="absolute right-5 top-20 font-mono text-xs text-faint/60 md:right-8">+</span>
      <span aria-hidden className="absolute bottom-6 left-5 font-mono text-xs text-faint/60 md:left-8">+</span>
      <span aria-hidden className="absolute bottom-6 right-5 font-mono text-xs text-faint/60 md:right-8">+</span>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 md:px-8">
        <Reveal>
          <p className="mb-8 font-mono text-[11px] tracking-[0.3em] text-signal/90">
            <CharReveal text={t.hero.kicker} step={10} delay={100} />
          </p>
        </Reveal>
        <h1
          className={`max-w-5xl font-medium leading-[1.05] tracking-[-0.03em] text-ink ${
            lang === "ja"
              ? "text-[clamp(1.9rem,5vw,4.3rem)]"
              : "text-[clamp(2.3rem,6.2vw,5.2rem)]"
          }`}
        >
          <CharReveal text={t.hero.title[0]} step={24} delay={200} />
          <br />
          <LineReveal delay={600}>
            <span className="bg-gradient-to-r from-accent via-[#6d8bff] to-signal bg-clip-text text-transparent">
              {t.hero.title[1]}
            </span>
          </LineReveal>
        </h1>
        <Reveal delay={240}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {t.hero.body}
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:mt-24 md:grid-cols-4">
            {t.hero.meta.map((m, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.25em] text-faint">
                  {m.label || "\u00A0"}
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-muted">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
