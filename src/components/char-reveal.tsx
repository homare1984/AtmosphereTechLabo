"use client";

import { Fragment, useEffect, useRef } from "react";

const CJK = /[぀-ヿ㐀-鿿-鿿豈-﫿]/;

/**
 * Masked per-character slide-up reveal, triggered when scrolled into
 * view. Latin words stay unbreakable; CJK text wraps per character.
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

  const words = text.split(" ");
  const starts = words.map((_, i) =>
    words.slice(0, i).reduce((acc, w) => acc + w.length + 1, 0),
  );

  return (
    <span ref={ref} className={`char-reveal ${className}`}>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className={CJK.test(w) ? undefined : "cr-word"}>
              {w.split("").map((c, ci) => (
                <span key={ci} className="cr-mask">
                  <span
                    className="cr-char"
                    style={{
                      transitionDelay: `${delay + (starts[wi] + ci) * step}ms`,
                    }}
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
