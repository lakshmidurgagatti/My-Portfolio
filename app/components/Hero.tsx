"use client";

import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 pb-16 pt-16">
      <div className="mb-5 flex items-center gap-2 font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--good)]">
        <i className="h-1.5 w-1.5 rounded-full bg-[var(--good)] shadow-[0_0_10px_var(--good)]" />
        OPEN TO NEW OPPORTUNITIES
      </div>

      <h1 className="mb-4 text-[clamp(34px,5.6vw,52px)] leading-[1.08] tracking-[-1.4px]">
        ServiceNow Developer
        <br />
        building{" "}
        <em className="bg-gradient-to-r from-[var(--accent)] to-[#f0d08a] bg-clip-text not-italic text-transparent">
          governance that scales.
        </em>
      </h1>

      <p className="max-w-[560px] text-[15px] leading-[1.75] text-[var(--muted)]">
        <b className="text-[var(--text)]">2.5 years</b> configuring IRM/GRC and ITSM
        applications — from Business Rules and Flow Designer workflows to REST
        integrations and Update Set migrations. Certified System Administrator with
        hands-on ownership of risk, compliance, and audit processes on the ServiceNow
        platform.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        {/* 👉 EMAIL: reads profile.email from app/data/profile.ts */}
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-2 rounded-lg bg-[var(--accent)] px-[18px] py-3 text-[12.5px] font-bold text-[#1a1205] transition-transform hover:-translate-y-0.5"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16v16H4z" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
          Get in touch
        </a>

        {/* 👉 LINKEDIN: only renders once profile.linkedin is filled in */}
        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-[var(--line)] px-[18px] py-3 text-[12.5px] font-bold text-[var(--text)] transition-transform hover:-translate-y-0.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
              <path d="M2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-[var(--muted)]">
        <span className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          {profile.company}
        </span>
        <span className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {profile.period}
        </span>
      </div>
    </section>
  );
}
