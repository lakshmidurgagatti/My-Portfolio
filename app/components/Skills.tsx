import { profile } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 py-16">
      <div className="mb-8">
        <span className="mb-2.5 block font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--accent)]">
          CAPABILITIES
        </span>
        <h2 className="text-[clamp(24px,3.4vw,32px)] tracking-[-0.8px]">Technical skills</h2>
        <p className="mt-2.5 max-w-[520px] text-[13px] leading-[1.7] text-[var(--muted)]">
          Grouped the way ServiceNow itself organizes platform work — application,
          scripting, integration, and security.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-[620px]:grid-cols-1">
        {profile.skillGroups.map((group) => (
          <div key={group.id} className="min-w-0 rounded-[10px] border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="mb-3.5 flex items-center justify-between">
              <h3 className="text-[14.5px] font-semibold">{group.title}</h3>
              <span className="rounded border border-[var(--line)] px-1.5 py-0.5 font-['DM_Mono'] text-[9px] text-[var(--muted)]">
                {group.id}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--line)] bg-[var(--panel-2)] px-2 py-1.5 text-[10px] text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
