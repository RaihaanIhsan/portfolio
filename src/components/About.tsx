import { profile } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-12">
      <SectionHeading index="01" title="About" />
      <p className="max-w-xl leading-relaxed">{profile.bio}</p>
    </section>
  );
}

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-mono-accent text-sm text-[var(--accent)]">{index}.</span>
      <h3 className="text-2xl font-semibold text-[var(--text-primary)]">{title}</h3>
      <span className="hidden sm:block h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}