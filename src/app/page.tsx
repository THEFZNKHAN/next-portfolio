import { ArrowLink } from "@/components/ArrowLink";
import { MapBackdrop } from "@/components/MapBackdrop";
import { Nav } from "@/components/Nav";
import { Section } from "@/components/Section";
import { achievements, education, experience, person, projects, skills, stats } from "@/data/profile";

const btn =
  "inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors";
const btnPrimary = `${btn} bg-fg text-bg hover:bg-white`;
const btnGhost = `${btn} border border-line-strong text-fg hover:border-fg`;

const linkedin = person.links.find((l) => l.label === "LinkedIn")!.href;
const contactHref = person.email ? `mailto:${person.email}` : linkedin;
const contactExternal = !person.email;

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

function SocialLinks({ all = false }: { all?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      {person.links.filter((l) => all || l.primary).map((l) => (
        <ArrowLink key={l.href} href={l.href} me>
          {l.label}
        </ArrowLink>
      ))}
    </div>
  );
}

export default function Home() {

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      <div id="top" className="relative isolate">
        <MapBackdrop />
        <Nav />

        <main id="main" className="mx-auto max-w-5xl px-6">
          <section
            aria-label="Introduction"
            className="flex min-h-[calc(100svh-6.5rem)] flex-col justify-end pt-[22svh] pb-8 sm:min-h-[calc(100svh-4rem)] sm:pt-[46svh] sm:pb-10 md:pt-24 short:min-h-0 short:justify-start short:pt-8 short:pb-12"
          >
            <h1 className="text-[clamp(2.5rem,11vw,7.5rem)] leading-[0.92] font-semibold tracking-[-0.03em] text-fg min-[360px]:text-[clamp(3.25rem,11vw,7.5rem)]">
              {person.name}
              <span className="sr-only"> — {person.role}</span>
            </h1>

            <p className="rise mt-6 text-xl text-fg sm:text-2xl" style={delay(1)}>
              {person.headline}
            </p>

            <p className="rise mt-2 text-sm text-muted" style={delay(1)}>
              {person.location}
            </p>

            <p className="rise mt-4 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg" style={delay(2)}>
              {person.pitch}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-x-3 gap-y-5" style={delay(3)}>
              {person.resume ? (
                <a href={person.resume} download className={btnPrimary}>
                  Download resume
                </a>
              ) : (
                <a
                  href={contactHref}
                  {...(contactExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={btnPrimary}
                >
                  Get in touch
                </a>
              )}
              <a href="#projects" className={btnGhost}>
                See projects
              </a>
            </div>

            <div className="rise mt-6" style={delay(4)}>
              <SocialLinks />
            </div>

            <dl className="rise mt-8 grid grid-cols-3 gap-x-4 border-t border-line pt-6 sm:mt-12 sm:max-w-2xl sm:gap-x-6" style={delay(5)}>
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  <dd className="text-3xl font-medium tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Section id="experience" title="Experience">
            <ol className="space-y-14">
              {experience.map((job, j) => (
                <li key={job.company}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-lg font-medium">
                      {job.company}
                      {job.location && <span className="ml-2 text-sm font-normal text-muted">{job.location}</span>}
                    </h3>
                    <p className="shrink-0 font-mono text-xs text-muted">{job.span}</p>
                  </div>
                  {job.note && <p className="mt-1 text-sm text-subtle">{job.note}</p>}

                  <ol className="mt-6 space-y-8 border-l border-line pl-6">
                    {job.roles.map((r, i) => {
                      const current = j === 0 && i === 0;
                      return (
                        <li key={r.title + r.period} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute top-2 -left-7 size-2 rounded-full border ${
                              current ? "border-fg bg-fg" : "border-muted bg-bg"
                            }`}
                          />
                          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                            <p className="font-medium text-fg">{r.title}</p>
                            {job.roles.length > 1 && <p className="shrink-0 font-mono text-xs text-muted">{r.period}</p>}
                          </div>
                          <ul className="mt-2 space-y-1 text-[15px] leading-relaxed text-muted">
                            {r.points.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              ))}
            </ol>

            <div className="mt-16 border-t border-line pt-8">
              <h3 className="text-sm text-muted">Education</h3>
              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="text-lg font-medium">{education.school}</p>
                <p className="shrink-0 font-mono text-xs text-muted">{education.period}</p>
              </div>
              <p className="mt-1 text-[15px] text-muted">
                {education.degree}, {education.note}
              </p>
            </div>
          </Section>

          <Section id="projects" title="Projects">
            <ul>
              {projects.map((p) => (
                <li key={p.name} className="border-b border-line py-8 first:pt-0">
                  <article>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="text-lg font-medium text-fg">{p.name}</h3>
                        {p.badge && (
                          <span className="text-sm text-muted">{p.badge}</span>
                        )}
                      </div>
                      {p.links.length > 0 && (
                        <div className="flex shrink-0 gap-5 text-sm">
                          {p.links.map((l) => (
                            <ArrowLink key={l.href} href={l.href}>
                              {l.label}
                              <span className="sr-only"> — {p.name}</span>
                            </ArrowLink>
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="mt-2 max-w-[42rem] text-[15px] leading-relaxed text-muted">{p.summary}</p>
                    {p.stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-subtle" aria-label="Tech stack">
                        {p.stack.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">
              More work on{" "}
              <ArrowLink href={person.links[0].href} className="text-fg">
                GitHub
              </ArrowLink>
            </p>
          </Section>

          <Section id="skills" title="Skills">
            <dl className="divide-y divide-line">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="text-sm leading-6 text-muted">{s.group}</dt>
                  <dd className="text-[15px] leading-6 text-subtle">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="achievements" title="Achievements">
            <ul className="divide-y divide-line">
              {achievements.map((a) => (
                <li key={a.title} className="flex items-baseline justify-between gap-6 py-4 first:pt-0">
                  <div>
                    <p className="font-medium text-fg">{a.title}</p>
                    <p className="mt-1 text-[15px] text-muted">{a.detail}</p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-muted">{a.year}</p>
                </li>
              ))}
            </ul>
          </Section>

          <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-20 sm:py-32">
            <h2 id="contact-title" className="max-w-2xl text-4xl font-medium sm:text-6xl sm:tracking-[-0.03em]">
              Get in touch
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              For a role, a project or a hard problem, the fastest way to reach me is {person.email ? "email" : "LinkedIn"}
            </p>
            <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href={contactHref}
                {...(contactExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${btnPrimary} w-full sm:w-auto`}
              >
                {person.email ? person.email : "Message me on LinkedIn"}
              </a>
              {person.resume && (
                <a href={person.resume} download className={`${btnGhost} w-full sm:w-auto`}>
                  Download resume
                </a>
              )}
            </div>
            <div className="mt-6">
              <SocialLinks all />
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {person.name} ({person.handle.toLowerCase()})</p>
          <p className="text-xs">Map data © OpenStreetMap contributors</p>
          <a href="#top" className="transition-colors hover:text-fg">
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
