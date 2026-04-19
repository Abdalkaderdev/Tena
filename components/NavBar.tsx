"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`sticky top-0 z-30 transition-colors ${
        scrolled
          ? "border-b border-sea-mid/20 bg-cream/85 backdrop-blur"
          : "bg-transparent"
      }`}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-6 px-6 py-3 lg:px-10">
        <Link
          href="/"
          className="font-display text-2xl text-ink leading-none"
          aria-label="Home"
        >
          {site.authorPenName}
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("#")[0]) &&
                  item.href !== "/#subscribe";
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`font-sans text-xs uppercase tracking-widest transition-colors ${
                    isActive
                      ? "text-sea-deep"
                      : "text-ink/70 hover:text-sea-deep"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="md:hidden p-2 text-ink"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <path d="M6 6L18 18" />
                <path d="M6 18L18 6" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <ul className="md:hidden border-t border-sea-mid/20 bg-cream/95 px-6 py-4 space-y-1 backdrop-blur">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-2 font-sans text-sm uppercase tracking-widest text-ink/80 hover:text-sea-deep"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
