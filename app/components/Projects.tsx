import { profile } from "../data/profile";

const icons = [
  <path key="1" d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />,
  <path key="2" d="M13 2L3 14h8l-1 8 10-12h-8z" />,
  <>
    <path key="3a" d="M4 4h16v4H4z" />
    <path key="3b" d="M4 12h10M4 16h7M4 20h4" />
  </>,
  <>
    <path key="4a" d="M4 7h16M4 7a2 2 0 002 2h12a2 2 0 002-2M4 7l2-3h12l2 3" />
    <path key="4b" d="M9 12h6M9 16h6" />
  </>,
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[980px] border-b border-[var(--line)] px-5 py-16">
      <div className="mb-8">
        <span className="mb-2.5 block font-['DM_Mono'] text-[11px] tracking-[1.6px] text-[var(--accent)]">
          HANDS-ON WORK
        </span>
        <h2 className="text-[clamp(24px,3.4vw,32px)] tracking-[-0.8px]">Key projects</h2>
      </div>

      <div className="flex flex-col gap-3">
        {profile.projects.map((project, i) => (
          <div
            key={project.title}
            className="grid grid-cols-[44px_1fr] gap-4 rounded-[10px] border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-[var(--accent-dim)]"
          >
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[9px] border border-[var(--line)] bg-[var(--accent-dim)] text-[var(--accent)]">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {icons[i % icons.length]}
              </svg>
            </div>
            <div>
              <h3 className="mb-2 text-[16.5px]">{project.title}</h3>
              <p className="m-0 text-[12.5px] leading-[1.75] text-[var(--muted)]">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
