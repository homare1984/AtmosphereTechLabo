"use client";

import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Capabilities() {
  const { t } = useLang();
  return (
    <section id="capabilities" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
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
                <span className="font-mono text-xs tracking-[0.2em] text-signal">
                  /{c.index}
                </span>
                <span aria-hidden className="h-px w-8 bg-line" />
              </div>
              <h3 className="text-lg font-medium tracking-tight text-ink md:text-xl">
                {c.title}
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
