import { profile } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 py-16">
      <div className="mb-8">
        <span className="mb-2.5 block font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--accent)]">
          TRACK RECORD
        </span>
        <h2 className="text-[clamp(24px,3.4vw,32px)] tracking-[-0.8px]">Professional experience</h2>
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-7">
        <div className="mb-1.5 flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-[19px]">{profile.role}</h3>
          <span className="whitespace-nowrap font-['DM_Mono'] text-[11px] text-[var(--accent)]">
            {profile.period.toUpperCase()}
          </span>
        </div>
        <div className="mb-5 text-[12.5px] text-[var(--muted)]">{profile.company}</div>

        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {profile.experienceBullets.map((bullet, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-[1.7] text-[var(--muted)]">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
