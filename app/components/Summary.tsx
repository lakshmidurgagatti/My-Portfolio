import { profile } from "../data/profile";

export default function Summary() {
  return (
    <section id="summary" className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 py-16">
      <div className="mb-8">
        <span className="mb-2.5 block font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--accent)]">
          PROFILE
        </span>
        <h2 className="text-[clamp(24px,3.4vw,32px)] tracking-[-0.8px]">
          Professional summary
        </h2>
      </div>

      <div className="grid grid-cols-[auto_1fr] items-start gap-5 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6 max-[560px]:grid-cols-1">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          className="mt-1 flex-shrink-0"
        >
          <path d="M9 12l2 2 4-4" />
          <circle cx="12" cy="12" r="10" />
        </svg>
        <p className="m-0 text-sm leading-[1.85] text-[var(--muted)]">{profile.summary}</p>
      </div>
    </section>
  );
}
