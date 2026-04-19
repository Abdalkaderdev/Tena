import { site } from "@/content/site";

export function Awards() {
  if (!site.awards.length) return null;

  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="relative mx-auto max-w-content px-6 py-20 md:py-24 lg:px-10"
    >
      <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/70">
        Awards &amp; Recognition
      </p>
      <h2
        id="awards-heading"
        className="mt-3 font-serif text-4xl text-ink md:text-5xl"
      >
        Honored work
      </h2>
      <div className="divider !mx-0" />

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {site.awards.map((award, i) => (
          <li
            key={i}
            className="relative rounded-2xl border border-sea-mid/20 bg-white/60 p-6 shadow-sm shadow-sea-deep/5 backdrop-blur-sm md:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sea-deep/10 text-sea-deep">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 14.5L7 21l5-3 5 3-1.5-6.5" />
                </svg>
              </span>
              <div>
                <p className="font-sans text-xs uppercase tracking-widest text-sea-mid">
                  {award.year} · {award.organization}
                </p>
                <h3 className="mt-1 font-serif text-xl text-ink md:text-2xl">
                  {award.title}
                </h3>
                <p className="mt-3 font-serif text-base leading-relaxed text-ink/75">
                  {award.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
