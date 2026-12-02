import { profile } from "../data/profile";

export default function Education() {
  return (
    <section className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 py-16">
      <div className="grid grid-cols-[1.2fr_1fr] gap-10 max-[700px]:grid-cols-1">
        <div className="mb-4">
          <span className="mb-2.5 block font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--accent)]">
            BACKGROUND
          </span>
          <h2 className="text-[clamp(24px,3.4vw,32px)] tracking-[-0.8px]">
            Education &amp; certifications
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-[10px] border border-[var(--line)] bg-[var(--panel)] p-5">
            <h3 className="mb-1.5 text-sm font-semibold">{profile.education.degree}</h3>
            <p className="m-0 text-xs leading-[1.6] text-[var(--muted)]">{profile.education.school}</p>
          </div>

          <div className="rounded-[10px] border border-[var(--line)] bg-[var(--panel)] p-5">
            <h3 className="mb-1.5 text-sm font-semibold">{profile.certification.name}</h3>
            <p className="m-0 text-xs leading-[1.6] text-[var(--muted)]">{profile.certification.detail}</p>
            <span className="mt-3 flex items-center gap-1.5 font-['DM_Mono'] text-[10px] text-[var(--good)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              Active
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
