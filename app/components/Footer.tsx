import { profile } from "../data/profile";

export default function Footer() {
  return (
    <div className="mx-auto flex max-w-[980px] flex-wrap items-center justify-between gap-2.5 px-5 pb-8 pt-6 text-[11px] text-[var(--muted)]">
      <span>© 2026 {profile.name}</span>
      {/* 👉 LINKEDIN: only shows once profile.linkedin is filled in app/data/profile.ts */}
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          {profile.linkedin.replace(/^https?:\/\//, "")}
        </a>
      )}
    </div>
  );
}
