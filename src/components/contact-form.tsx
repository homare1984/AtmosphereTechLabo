"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FORM_ENDPOINT } from "@/lib/i18n";
import { useLang } from "./language-provider";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");
  const f = t.lab.form;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORM_ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full border border-line bg-transparent px-3.5 py-3 font-mono text-base tracking-[0.06em] text-ink placeholder:text-faint/60 outline-none transition-colors duration-300 focus:border-signal/60 sm:text-xs";
  const label =
    "mb-2 block font-mono text-[10px] tracking-[0.25em] text-faint";

  return (
    <form onSubmit={onSubmit} className="mt-10">
      <div className="relative">
        <select
          name="topic"
          required
          defaultValue=""
          className="h-12 w-full appearance-none truncate border border-line bg-transparent px-3.5 pr-10 font-mono text-base leading-normal tracking-[0.1em] text-ink uppercase outline-none transition-colors duration-300 focus:border-signal/60 invalid:text-faint/60 sm:text-xs"
        >
          <option value="" disabled className="bg-panel text-faint normal-case">
            {f.topicPlaceholder}
          </option>
          {t.lab.topics.map((topic) => (
            <option key={topic} value={topic} className="bg-panel text-ink normal-case">
              {topic}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[10px] text-faint"
        >
          ▼
        </span>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            {f.name}
          </label>
          <input id="cf-name" name="name" type="text" required className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            {f.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            className={field}
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="cf-message" className={label}>
          {f.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
        />
      </div>
      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex cursor-pointer items-start gap-2.5 font-mono text-[11px] leading-relaxed text-muted">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer appearance-none border border-line bg-transparent transition-colors checked:border-signal checked:bg-signal/30"
          />
          <span>
            {f.consentPre}
            <Link
              href="/privacy"
              className="text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal"
            >
              {f.privacyLink}
            </Link>
            {f.consentPost}
          </span>
        </label>
        <button
          type="submit"
          disabled={status === "sending" || status === "sent"}
          className="group shrink-0 border border-line px-6 py-3 font-mono text-[11px] tracking-[0.2em] text-ink transition-all duration-300 hover:border-signal/60 hover:text-signal disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "sending" ? f.sending : f.submit}
        </button>
      </div>
      <div aria-live="polite" className="mt-4 min-h-4">
        {status === "sent" && (
          <p className="font-mono text-[11px] tracking-[0.15em] text-signal">
            {f.success}
          </p>
        )}
        {status === "error" && (
          <p className="font-mono text-[11px] tracking-[0.15em] text-[#ff7d7d]">
            {f.error}
          </p>
        )}
      </div>
    </form>
  );
}
