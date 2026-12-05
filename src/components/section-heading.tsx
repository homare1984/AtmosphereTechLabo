"use client";

import { CharReveal } from "./char-reveal";
import { GeometricOrnament } from "./ornament";
import { Reveal } from "./reveal";

export function SectionHeading({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="mb-6 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.25em] text-signal">
          [ {index} ]
        </span>
        <span className="font-mono text-[11px] tracking-[0.25em] text-faint uppercase">
          {kicker}
        </span>
        <span aria-hidden className="reveal-x h-px flex-1 bg-line" />
        <GeometricOrnament variant="mark" className="h-4 w-4 shrink-0" />
      </div>
      <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.02em] text-ink md:text-5xl">
        <CharReveal text={title} delay={200} />
      </h2>
    </Reveal>
  );
}
