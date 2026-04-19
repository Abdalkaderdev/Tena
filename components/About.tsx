import Image from "next/image";
import { site } from "@/content/site";

export function About({ variant = "full" }: { variant?: "full" | "teaser" }) {
  const paragraphs = variant === "teaser" ? site.bio.slice(0, 1) : site.bio;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-content px-6 py-20 md:py-28 lg:px-10"
    >
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-start md:gap-16">
        {variant === "full" && (
          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-sea-soft/50 via-cream/40 to-sand/40 blur-xl" />
            <div className="relative overflow-hidden rounded-[1rem] border border-white/40 bg-white/30 p-2 shadow-xl shadow-sea-deep/20 backdrop-blur-sm">
              <Image
                src="/tena-portrait.jpg"
                alt="Portrait of Tena Marshall"
                width={500}
                height={500}
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
          </div>
        )}

        <div className={variant === "teaser" ? "md:col-span-2" : ""}>
          <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/70">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-serif text-4xl text-ink md:text-5xl"
          >
            Behind the pages
          </h2>
          <div className="divider !mx-0" />

          <div className="mt-6 space-y-5">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="max-w-prose font-serif text-lg leading-relaxed text-ink/85 md:text-xl"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
