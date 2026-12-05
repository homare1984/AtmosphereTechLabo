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
          index="04"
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
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
