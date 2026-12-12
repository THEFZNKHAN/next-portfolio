type Props = { href: string; children: React.ReactNode; className?: string; me?: boolean };

// External link with a small ↗ that nudges on hover. `me` marks a link to one of
// the owner's own profiles (rel="me"), so search engines tie them to this site.
export function ArrowLink({ href, children, className = "", me = false }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: `${me ? "me " : ""}noopener noreferrer` } : {})}
      className={`group inline-flex items-center gap-1 text-subtle transition-colors hover:text-fg ${className}`}
    >
      {children}
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
