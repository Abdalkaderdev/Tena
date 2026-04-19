import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { WatercolorWash, WaveDivider } from "./WatercolorWash";

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden">
      <WatercolorWash variant="deep" />

      <div className="relative mx-auto grid max-w-content gap-10 px-6 pb-20 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pb-28 md:pt-16 lg:px-10">
        <div className="flex flex-col justify-center animate-fade-in-up">
          <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/80">
            {site.authorPenName}
          </p>
          <h1 className="mt-4 font-display text-6xl leading-none text-ink md:text-7xl lg:text-8xl">
            {site.authorDisplayName}
          </h1>
          <div className="divider !mx-0 !my-6" />
          <p className="font-serif text-xl italic text-sea-deep md:text-2xl">
            {site.tagline}
          </p>
          <p className="mt-6 max-w-prose font-sans text-base leading-relaxed text-ink/80 md:text-lg">
            {site.shortBio}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-sea-deep px-6 py-3 font-sans text-sm font-medium uppercase tracking-widest text-cream shadow-lg shadow-sea-deep/20 transition hover:-translate-y-0.5 hover:bg-ink hover:shadow-xl"
            >
              Read about the book
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#subscribe"
              className="inline-flex items-center gap-2 rounded-full border border-sea-deep/40 bg-white/60 px-6 py-3 font-sans text-sm font-medium uppercase tracking-widest text-sea-deep transition hover:border-sea-deep hover:bg-white"
            >
              Subscribe
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sea-soft/60 via-cream/40 to-sand/40 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/40 bg-white/30 p-2 shadow-2xl shadow-sea-deep/20 backdrop-blur-sm animate-drift">
            <Image
              src="/tena-portrait.jpg"
              alt="Tena Marshall on the beach, smiling at the camera"
              width={900}
              height={900}
              priority
              className="h-auto w-full rounded-[1rem] object-cover"
            />
          </div>
          <p
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cream/90 px-4 py-1 font-serif text-xs italic text-ink/70 shadow"
            aria-hidden="true"
          >
            est. somewhere by the sea
          </p>
        </div>
      </div>

      <WaveDivider />
    </header>
  );
}
