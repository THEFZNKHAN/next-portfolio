"use client";

import { useEffect, useState } from "react";
import { person } from "@/data/profile";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // A section counts as current while it crosses the band 30–40% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    const targets = ["top", ...sections.map((s) => s.id), "achievements"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-bg/75 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="text-sm font-medium text-fg">
          {person.name}
        </a>
        <ul className="flex items-center gap-1 text-sm">
          {sections.map((s) => (
            <li key={s.id} className={s.id === "contact" ? "" : "hidden sm:block"}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`relative rounded-md px-3 py-2 transition-colors hover:text-fg ${
                  active === s.id ? "text-fg" : "text-muted"
                }`}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-px h-px bg-fg transition-opacity duration-300 ${
                    active === s.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            </li>
          ))}
          {person.resume && (
            <li>
              <a
                href={person.resume}
                download
                className="ml-2 inline-flex h-9 items-center rounded-full bg-fg px-4 font-medium text-bg transition-colors hover:bg-white"
              >
                Resume
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
