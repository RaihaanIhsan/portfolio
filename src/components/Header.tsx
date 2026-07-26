// import Link from "next/link";
// import { profile } from "@/data/content";

// const navItems = [
//   { label: "About", href: "#about" },
//   { label: "Projects", href: "#projects" },
//   { label: "Research", href: "#research" },
//   { label: "Contact", href: "#contact" },
// ];

// export default function Header() {
//   return (
//     <header className="lg:sticky lg:top-0 lg:h-screen lg:w-1/3 lg:max-w-md flex flex-col justify-between px-6 py-12 lg:py-24">
//       <div>
//         <h1 className="text-3xl font-bold text-[var(--text-primary)]">
//           {profile.displayName}
//         </h1>
//         <h2 className="mt-2 text-lg text-[var(--text-secondary)]">
//           {profile.role}
//         </h2>
//         <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
//           {profile.tagline}
//         </p>

//         <nav className="mt-12 hidden lg:block">
//           <ul className="space-y-4">
//             {navItems.map((item) => (
//               <li key={item.href}>
//                 <Link
//                   href={item.href}
//                   className="group flex items-center text-xs font-mono-accent uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
//                 >
//                   <span className="mr-3 h-px w-8 bg-[var(--border)] group-hover:w-14 group-hover:bg-[var(--accent)] transition-all" />
//                   {item.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>

//       <div className="mt-12 flex gap-5 text-[var(--text-secondary)]">
//         <Link href={profile.github} target="_blank" className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
//           GitHub
//         </Link>
//         <Link href={profile.linkedin} target="_blank" className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
//           LinkedIn
//         </Link>
//         <Link href={`mailto:${profile.email}`} className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
//           Email
//         </Link>
//       </div>
//     </header>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/content";

const navItems = [
  { label: "About", href: "about" },
  { label: "Projects", href: "projects" },
  { label: "Contact", href: "contact" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Triggers when a section crosses the vertical middle of the viewport
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:h-screen lg:w-1/3 lg:max-w-md flex flex-col justify-between px-6 py-12 lg:py-24">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          {profile.displayName}
        </h1>
        <h2 className="mt-2 text-lg text-[var(--text-secondary)]">
          {profile.role}
        </h2>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
          {profile.tagline}
        </p>

        <nav className="mt-12 hidden lg:block">
          <ul className="space-y-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={`#${item.href}`}
                    className={`group flex items-center text-xs font-mono-accent uppercase tracking-widest transition-colors ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--accent)]"
                    }`}
                  >
                    <span
                      className={`mr-3 h-px transition-all ${
                        isActive
                          ? "w-14 bg-[var(--accent)]"
                          : "w-8 bg-[var(--border)] group-hover:w-14 group-hover:bg-[var(--accent)]"
                      }`}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-12 flex gap-5 text-[var(--text-secondary)]">
        <Link href={profile.github} target="_blank" className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
          GitHub
        </Link>
        <Link href={profile.linkedin} target="_blank" className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
          LinkedIn
        </Link>
        <Link href={`mailto:${profile.email}`} className="hover:text-[var(--accent)] transition-colors text-sm font-mono-accent">
          Email
        </Link>
      </div>
    </header>
  );
}