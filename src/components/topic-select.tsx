"use client";

import { useEffect, useRef, useState } from "react";

export function TopicSelect({
  options,
  placeholder,
  value,
  onSelect,
}: {
  options: string[];
  placeholder: string;
  value: string;
  onSelect: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name="topic" value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-12 w-full items-center justify-between border bg-transparent px-3.5 pr-4 text-left font-mono text-base tracking-[0.1em] uppercase outline-none transition-colors duration-300 focus:border-signal/60 sm:text-xs ${
          open ? "border-signal/60" : "border-line"
        } ${value ? "text-ink" : "text-faint/60"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <span
          aria-hidden
          className={`ml-4 shrink-0 text-[10px] text-faint transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={placeholder}
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-64 overflow-y-auto border border-line bg-panel shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
        >
          {options.map((opt) => (
            <li key={opt} role="option" aria-selected={opt === value}>
              <button
                type="button"
                onClick={() => {
                  onSelect(opt);
                  setOpen(false);
                }}
                className={`w-full border-b border-line/50 px-3.5 py-3.5 text-left font-mono text-xs tracking-[0.08em] transition-colors last:border-b-0 hover:bg-white/[0.04] focus:bg-white/[0.04] focus:outline-none ${
                  opt === value ? "text-signal" : "text-muted hover:text-ink"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
