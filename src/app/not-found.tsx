import type { Metadata } from "next";
import Link from "next/link";
import { MapBackdrop } from "@/components/MapBackdrop";
import { person } from "@/data/profile";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative isolate min-h-svh">
      <MapBackdrop />
      <header className="mx-auto flex h-16 max-w-5xl items-center px-6">
        <Link href="/" className="text-sm font-medium text-fg">
          {person.name}
        </Link>
      </header>

      <main className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-end px-6 pb-24 short:min-h-0 short:justify-start short:pt-12 short:pb-12">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="mt-4 text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.03em] text-fg">
          Page not found
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          This address doesn&rsquo;t exist. The link may have a typo, or the page has moved.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-colors hover:bg-white"
          >
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
