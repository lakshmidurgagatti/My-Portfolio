"use client";

import { useState } from "react";
import { profile } from "../data/profile";

function CopyChip({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--panel-2)] px-[15px] py-2.5 font-['DM_Mono'] text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)]"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="flex-shrink-0">
        <path d="M4 4h16v16H4z" />
        <path d="M22 6l-10 7L2 6" />
      </svg>
      {copied ? "Copied!" : text}
    </button>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[980px] px-5 py-16">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] px-8 py-11 text-center">
        <h2 className="mb-3.5 text-[clamp(26px,4vw,36px)]">Let&apos;s build the next workflow.</h2>
        <p className="mx-auto mb-6 max-w-[460px] text-[13.5px] leading-[1.7] text-[var(--muted)]">
          Open to ServiceNow developer and IRM/GRC roles. Reach out directly — happy to
          walk through any of the work above.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {/* 👉 EMAIL + PHONE: both come from app/data/profile.ts */}
          <CopyChip text={profile.email} />
          <CopyChip text={profile.phone} />
        </div>
      </div>
    </section>
  );
}
