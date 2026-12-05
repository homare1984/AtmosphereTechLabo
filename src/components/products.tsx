"use client";

import type { MouseEvent } from "react";
import type { ProductItem } from "@/lib/i18n";
import { CharReveal } from "./char-reveal";
import { GeometricOrnament } from "./ornament";
import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function CardBody({ p }: { p: ProductItem }) {
  return (
    <>
      <div aria-hidden className="spot-bg" />
      <div aria-hidden className="spot-border" />
      <span
        aria-hidden
        className="pointer-events-none absolute right-4 top-4 font-mono text-[10px] text-faint/50 transition-colors duration-300 group-hover:text-signal/70"
      >
        +
      </span>

      <div className="flex items-start justify-between">
        <span className="font-mono text-xs tracking-[0.2em] text-faint transition-colors duration-300 group-hover:text-signal">
          /{p.index}
        </span>
        <span
          className={`border px-2 py-1 font-mono text-[10px] tracking-[0.2em] ${
            p.badgeTone === "live"
              ? "border-signal/30 text-signal"
              : "border-accent/40 text-[#93a6ff]"
          }`}
        >
          {p.badge}
        </span>
      </div>

      <div className="mt-12">
        <h3 className="text-[1.35rem] font-medium tracking-tight text-ink">
          <CharReveal text={p.name} step={20} />
        </h3>
        <p className="mt-1 font-mono text-xs tracking-[0.08em] text-signal/80">
          {p.displayUrl ?? "—"}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {p.description}
        </p>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-line pt-4">
        <span className="font-mono text-[10px] tracking-[0.2em] text-faint">
          {p.meta}
        </span>
        <span
          aria-hidden
          className="font-mono text-sm text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
        >
          ↗
        </span>
      </div>
    </>
  );
}

function ProductCard({ p }: { p: ProductItem }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const cls =
    "spot-card group relative flex h-full min-h-[320px] flex-col justify-between bg-panel p-7 outline-none transition-colors duration-300 hover:bg-raised focus-visible:bg-raised md:min-h-[390px] md:p-8";

  if (p.url) {
    return (
      <a
        href={p.url}
        target="_blank"
        rel="noreferrer"
        onMouseMove={onMove}
        className={cls}
      >
        <CardBody p={p} />
      </a>
    );
  }
  return (
    <article onMouseMove={onMove} className={cls}>
      <CardBody p={p} />
    </article>
  );
}

export function Products() {
  const { t } = useLang();
  return (
    <section
      id="products"
      className="relative scroll-mt-16 overflow-hidden border-b border-line"
    >
      <GeometricOrnament
        variant="poly"
        className="pointer-events-none absolute -right-28 top-6 hidden h-[380px] w-[380px] opacity-60 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="01"
          kicker={t.products.sec}
          title={t.products.heading}
        />
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {t.products.items.map((p, i) => (
            <Reveal key={p.index} delay={i * 120} className="h-full">
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
