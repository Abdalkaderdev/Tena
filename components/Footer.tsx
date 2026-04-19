import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-sea-mid/20 bg-cream/40">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-6 py-10 lg:px-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <p className="font-display text-3xl text-ink leading-none">
              {site.authorPenName}
            </p>
            <p className="mt-2 font-serif text-sm italic text-ink/70">
              {site.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-xs uppercase tracking-widest text-ink/70 transition-colors hover:text-sea-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-sea-mid/15 pt-6 font-sans text-xs text-ink/60 md:flex-row">
          <p>
            © {year} {site.authorDisplayName}. All rights reserved.
          </p>

          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 uppercase tracking-widest transition hover:text-sea-deep"
            aria-label={`${site.authorDisplayName} on Instagram`}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
