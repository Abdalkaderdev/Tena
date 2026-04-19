import { site } from "@/content/site";
import { WatercolorWash } from "./WatercolorWash";

export function Press() {
  if (!site.press.length) return null;

  return (
    <section
      id="praise"
      aria-labelledby="praise-heading"
      className="relative isolate overflow-hidden py-20 md:py-24"
    >
      <WatercolorWash variant="soft" />
      <div className="relative mx-auto max-w-content px-6 lg:px-10">
        <p className="text-center font-sans text-xs uppercase tracking-widest text-sea-deep/70">
          Praise
        </p>
        <h2
          id="praise-heading"
          className="mt-3 text-center font-serif text-4xl text-ink md:text-5xl"
        >
          What readers are saying
        </h2>
        <div className="divider" />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.press.map((p, i) => (
            <figure
              key={i}
              className="rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm shadow-sea-deep/5 backdrop-blur-sm"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-sea-mid/60"
                aria-hidden="true"
              >
                <path d="M9 7H5a2 2 0 00-2 2v4a2 2 0 002 2h2v3a4 4 0 01-2 3.5l1 1.5a6 6 0 003-5V9a2 2 0 00-2-2zm10 0h-4a2 2 0 00-2 2v4a2 2 0 002 2h2v3a4 4 0 01-2 3.5l1 1.5a6 6 0 003-5V9a2 2 0 00-2-2z" />
              </svg>
              <blockquote className="mt-4 font-serif text-lg italic leading-relaxed text-ink/85">
                &ldquo;{p.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-sans text-xs uppercase tracking-widest text-sea-deep/80">
                — {p.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
