"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_/[]{}=+*^?#01▓░アイウエオカキクケコサシスセソ";

/**
 * Digital decode reveal — characters lock in from right to left,
 * flickering through random glyphs until they resolve. Pending cells
 * render as spaces so glyphs are painted in normal flow (keeps
 * background-clip:text gradients working).
 */
export function DecodeText({
  text,
  className = "",
  delay = 0,
  stagger = 30,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const [display, setDisplay] = useState("");
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let started = false;
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        io.disconnect();
        if (reduced) {
          setDisplay(text);
          return;
        }
        const len = text.length;
        const scrambleSpan = 150;
        const lockAt = (i: number) =>
          delay + (len - 1 - i) * stagger + scrambleSpan;
        const t0 = performance.now();

        const tick = (now: number) => {
          const t = now - t0;
          let out = "";
          let done = true;
          for (let i = 0; i < len; i++) {
            const at = delay + (len - 1 - i) * stagger;
            if (t >= lockAt(i)) {
              out += text[i];
              continue;
            }
            done = false;
            out +=
              t >= at && text[i] !== " "
                ? GLYPHS[(Math.random() * GLYPHS.length) | 0]
                : " ";
          }
          setDisplay(out);
          if (!done) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, delay, stagger]);

  // Global index across word/space boundaries so display[] lines up
  // with the original string (words are rendered space-separated).
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {words.map((w, wi) => {
          const start = words
            .slice(0, wi)
            .reduce((acc, x) => acc + x.length + 1, 0);
          return (
            <Fragment key={wi}>
              <span className="dc-word">
                {w.split("").map((c, ci) => {
                  const d = display[start + ci];
                  return <span key={ci}>{d === undefined || d === " " ? " " : d}</span>;
                })}
              </span>
              {wi < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
