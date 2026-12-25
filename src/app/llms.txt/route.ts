import { achievements, education, experience, person, projects, site, skills, stats } from "@/data/profile";

// Plain-text profile for AI search engines and assistants (llmstxt.org).
// Built from the same data as the page, so it never drifts.
export function GET() {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${site.description}`,
    "",
    `${person.pitch}.`,
    "",
    `- Role: ${person.headline}`,
    `- Based in: ${person.location}`,
    ...(person.email ? [`- Email: ${person.email}`] : []),
    ...stats.map((s) => `- ${s.label}: ${s.value}`),
    "",
    "## Links",
    "",
    `- [Website](${site.url})`,
    ...person.links.map((l) => `- [${l.label}](${l.href})`),
    "",
    "## Experience",
    "",
    ...experience.flatMap((job) =>
      job.roles.map(
        (r) => `- ${r.title}, ${job.company}${job.location ? ` (${job.location})` : ""}, ${r.period}: ${r.points.join("; ")}`,
      ),
    ),
    `- ${education.degree}, ${education.school}, ${education.period}, ${education.note}`,
    "",
    "## Projects",
    "",
    ...projects.map((p) => {
      const link = p.links[0];
      const name = link ? `[${p.name}](${link.href})` : p.name;
      const stack = p.stack.length > 0 ? ` Stack: ${p.stack.join(", ")}` : "";
      return `- ${name}: ${p.summary}.${stack}`;
    }),
    "",
    "## Skills",
    "",
    ...skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`),
    "",
    "## Achievements",
    "",
    ...achievements.map((a) => `- ${a.title} (${a.year}): ${a.detail}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
