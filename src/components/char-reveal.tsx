"use client";

import { Fragment, useEffect, useRef } from "react";

/**
 * Masked per-character slide-up reveal, triggered when scrolled into view.
 * Words are kept as unbreakable units so wrapping stays natural.
 */
export function CharReveal({
  text,
  className = "",
  step = 24,
  delay = 0,
}: {
  text: string;
  className?: string;
  step?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  let idx = 0;
  const words = text.split(" ");

  return (
    <span ref={ref} className={`char-reveal ${className}`}>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="cr-word">
              {w.split("").map((c, ci) => (
                <span key={ci} className="cr-mask">
                  <span
                    className="cr-char"
                    style={{ transitionDelay: `${delay + idx++ * step}ms` }}
                  >
                    {c}
                  </span>
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
