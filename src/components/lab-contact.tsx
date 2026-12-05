"use client";

import { ContactForm } from "./contact-form";
import { GeometricOrnament } from "./ornament";
import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function LabContact() {
  const { t } = useLang();
  return (
    <section id="lab" className="relative scroll-mt-16 overflow-hidden">
      <GeometricOrnament
        variant="lens"
        className="pointer-events-none absolute -left-24 bottom-4 hidden h-[340px] w-[340px] opacity-50 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="03"
          kicker={t.lab.sec}
          title={t.lab.heading}
        />
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <Reveal>
            <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {t.lab.body}
            </p>
            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.25em] text-faint">
                  {t.lab.founderLabel}
                </dt>
                <dd className="mt-2 font-mono text-xs tracking-[0.15em] text-ink">
                  {t.lab.founder}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.25em] text-faint">
                  {t.lab.locationLabel}
                </dt>
                <dd className="mt-2 font-mono text-xs tracking-[0.15em] text-ink">
                  {t.lab.location}
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={150}>
            <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-faint uppercase">
              {t.lab.linksLabel}
            </p>
            <div>
              {t.lab.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="group -mx-2 flex items-center justify-between border-t border-line px-2 py-4 transition-colors last:border-b hover:bg-white/[0.025]"
                >
                  <span className="font-mono text-sm tracking-[0.15em] text-ink">
                    {l.label}
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-xs text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-signal"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <p className="mb-2 mt-12 font-mono text-[11px] tracking-[0.25em] text-faint uppercase">
              {t.lab.formTitle}
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
