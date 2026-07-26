import { profile } from "@/data/content";
import { SectionHeading } from "@/components/About";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-12 pb-24">
      <SectionHeading index="03" title="Get In Touch" />
      <p className="max-w-md leading-relaxed">
        I&apos;m always open to discussing research collaborations, internships,
        or interesting engineering problems. Feel free to reach out.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-block rounded border border-[var(--accent)] px-6 py-3 font-mono-accent text-sm text-[var(--accent)] hover:bg-[var(--accent)]/10 transition-colors"
      >
        Say Hello
      </a>
    </section>
  );
}