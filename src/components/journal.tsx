"use client";

import { GeometricOrnament } from "./ornament";
import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Journal() {
  const { t } = useLang();
  return (
    <section id="journal" className="relative scroll-mt-16 overflow-hidden">
      <GeometricOrnament
        variant="orbit"
        className="pointer-events-none absolute -right-28 top-10 hidden h-[300px] w-[300px] opacity-50 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="03"
          kicker={t.journal.sec}
          title={t.journal.heading}
        />
        <Reveal>
          <ol>
            {t.journal.posts.map((post, i) => (
              <li key={post.title}>
                <a
                  href={post.href}
                  className="group -mx-2 grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-t border-line px-2 py-6 transition-colors last:border-b hover:bg-white/[0.025] md:gap-6 md:py-7"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-faint transition-colors group-hover:text-signal">
                    {String(i + 1).padStart(3, "0")}
                  </span>
                  <span className="text-base font-medium leading-snug text-ink transition-colors group-hover:text-signal md:text-xl">
                    {post.title}
                  </span>
                  <span className="flex items-baseline gap-3 md:gap-5">
                    <time className="font-mono text-[10px] tracking-[0.15em] text-faint md:text-[11px]">
                      {post.date}
                    </time>
                    <span
                      aria-hidden
                      className="font-mono text-xs text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-signal"
                    >
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
