"use client";

import { profile } from "../data/profile";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[980px] items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-2.5 font-['Space_Grotesk'] text-[13px] font-bold tracking-wide">
          <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
          {profile.name.toUpperCase()}
          <span className="font-medium text-[var(--muted)]">
            &nbsp;· {profile.role.toUpperCase()}
          </span>
        </div>
        <nav className="flex items-center gap-5 text-xs text-[var(--muted)]">
          <a href="#summary" className="hidden hover:text-[var(--accent)] sm:inline">
            Summary
          </a>
          <a href="#skills" className="hidden hover:text-[var(--accent)] sm:inline">
            Skills
          </a>
          <a href="#experience" className="hidden hover:text-[var(--accent)] sm:inline">
            Experience
          </a>
          <a href="#projects" className="hidden hover:text-[var(--accent)] sm:inline">
            Projects
          </a>
          <a
            href="#contact"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--accent-dim)] px-3.5 py-2 font-semibold text-[var(--accent)]"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
