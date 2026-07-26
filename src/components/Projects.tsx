import { featuredProjects, otherProjects, type Project } from "@/data/content";
import { SectionHeading } from "@/components/About";

function FeaturedCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--accent)]/40">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-accent text-xs uppercase tracking-widest text-[var(--accent)]">
          {project.category}
        </span>
      </div>
      <h4 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
        {project.title}
      </h4>
      <p className="mt-3 text-sm leading-relaxed">{project.description}</p>
      <ul className="mt-4 space-y-1.5">
        {project.details.map((d, i) => (
          <li key={i} className="text-xs leading-relaxed text-[var(--text-secondary)] pl-4 relative">
            <span className="absolute left-0 text-[var(--accent)]">▹</span>
            {d}
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono-accent text-xs text-[var(--text-secondary)]">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

function OtherCard({ project }: { project: Project }) {
  return (
    <div className="rounded-lg border border-[var(--border)] p-5 hover:border-[var(--accent)]/40 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-[var(--text-primary)]">{project.title}</h4>
        <span className="font-mono-accent text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
          {project.category}
        </span>
      </div>
      <p className="text-sm leading-relaxed">{project.description}</p>
      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono-accent text-xs text-[var(--text-secondary)]">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-12">
      <SectionHeading index="02" title="Featured Projects" />
      <div className="grid gap-6 sm:grid-cols-2">
        {featuredProjects.map((p) => (
          <FeaturedCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="mt-16">
        <h4 className="mb-6 font-mono-accent text-sm uppercase tracking-widest text-[var(--text-secondary)]">
          More Projects
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {otherProjects.map((p) => (
            <OtherCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}