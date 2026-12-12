type Props = { id: string; title: string; children: React.ReactNode };

// Two-column section: the title stays pinned on the left while its content scrolls.
export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-10">
        <div>
          <h2 id={`${id}-title`} className="text-sm font-medium text-fg md:sticky md:top-24">
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
