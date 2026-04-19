import Image from "next/image";
import Link from "next/link";
import { featuredBook, type Book } from "@/content/site";
import { site } from "@/content/site";
import { WatercolorWash } from "./WatercolorWash";

export function BookSection({
  book = featuredBook,
  variant = "teaser",
}: {
  book?: Book;
  variant?: "teaser" | "full";
}) {
  const isFull = variant === "full";

  return (
    <section
      id="book"
      aria-labelledby={`book-heading-${book.slug}`}
      className="relative isolate overflow-hidden py-20 md:py-28"
    >
      <WatercolorWash variant="soft" />

      <div className="relative mx-auto grid max-w-content gap-12 px-6 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-16 lg:px-10">
        <div className="order-2 md:order-1">
          {book.coverImage ? (
            <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden rounded-lg shadow-2xl shadow-sea-deep/30">
              <Image
                src={book.coverImage}
                alt={`${book.title} cover`}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <CoverPlaceholder title={book.title} author={site.authorPenName} />
          )}
        </div>

        <div className="order-1 md:order-2">
          <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/70">
            {isFull ? "The Book" : "Featured"}
          </p>
          <h2
            id={`book-heading-${book.slug}`}
            className="mt-3 font-serif text-4xl leading-tight text-ink md:text-5xl"
          >
            {book.title}
          </h2>
          {(book.bookNumber || book.series) && (
            <p className="mt-3 font-sans text-sm uppercase tracking-widest text-sea-mid">
              {[book.bookNumber, book.series].filter(Boolean).join(" · ")}
            </p>
          )}
          <div className="divider !mx-0" />
          <p className="mt-6 max-w-prose font-serif text-lg leading-relaxed text-ink/85 md:text-xl">
            {book.teaser}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center rounded-full border border-sea-deep/30 bg-cream/70 px-4 py-1.5 font-sans text-xs uppercase tracking-widest text-sea-deep">
              {book.status}
            </span>
            <span className="font-sans text-xs uppercase tracking-widest text-ink/60">
              {book.releaseDate}
            </span>
            {book.preorderUrl && (
              <a
                href={book.preorderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-sans text-sm font-medium uppercase tracking-widest text-cream transition hover:bg-sea-deep"
              >
                Pre-order
                <span aria-hidden="true">→</span>
              </a>
            )}
            {!isFull && (
              <Link
                href={`/books/${book.slug}`}
                className="font-sans text-xs uppercase tracking-widest text-sea-deep underline-offset-4 hover:underline"
              >
                Read more →
              </Link>
            )}
          </div>
        </div>
      </div>

      {isFull && (
        <div className="relative mx-auto mt-16 max-w-3xl px-6 lg:px-10">
          <div className="divider" />
          {book.longDescription.map((para, i) => (
            <p
              key={i}
              className="mt-6 font-serif text-lg leading-relaxed text-ink/85 md:text-xl"
            >
              {para}
            </p>
          ))}

          {book.excerpt && (
            <figure className="mt-12 rounded-2xl border border-sea-mid/20 bg-white/60 p-8 backdrop-blur-sm">
              <p className="font-serif text-xl italic leading-relaxed text-ink/85">
                {book.excerpt}
              </p>
              <figcaption className="mt-4 font-sans text-xs uppercase tracking-widest text-sea-deep/70">
                — From {book.title}
              </figcaption>
            </figure>
          )}
        </div>
      )}
    </section>
  );
}

export function BookCard({ book }: { book: Book }) {
  return (
    <Link
      href={`/books/${book.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-sea-mid/20 bg-white/60 shadow-sm shadow-sea-deep/5 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[2/3] w-full">
        {book.coverImage ? (
          <Image
            src={book.coverImage}
            alt={`${book.title} cover`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0">
            <CoverPlaceholder title={book.title} author={site.authorPenName} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 p-6">
        <p className="font-sans text-xs uppercase tracking-widest text-sea-mid">
          {book.status}
          {book.releaseDate ? ` · ${book.releaseDate}` : ""}
        </p>
        <h3 className="font-serif text-2xl text-ink group-hover:text-sea-deep">
          {book.title}
        </h3>
        {(book.bookNumber || book.series) && (
          <p className="font-sans text-xs uppercase tracking-widest text-ink/60">
            {[book.bookNumber, book.series].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="mt-2 line-clamp-3 font-serif text-base leading-relaxed text-ink/75">
          {book.teaser}
        </p>
        <span className="mt-3 font-sans text-xs uppercase tracking-widest text-sea-deep">
          Read more →
        </span>
      </div>
    </Link>
  );
}

function CoverPlaceholder({ title, author }: { title: string; author: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden border border-white/50 shadow-2xl shadow-sea-deep/30">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #2c5f7c 0%, #6a9bb0 55%, #b8d8e3 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 30% 80%, rgba(255,255,255,0.5) 0%, transparent 60%)",
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/3 w-full"
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0,120 C80,160 160,80 240,120 C320,160 360,100 400,130 L400,200 L0,200 Z"
          fill="rgba(26, 58, 82, 0.55)"
        />
        <path
          d="M0,150 C80,180 160,120 240,150 C320,180 360,140 400,160 L400,200 L0,200 Z"
          fill="rgba(26, 58, 82, 0.7)"
        />
      </svg>
      <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
        <p className="font-sans text-[10px] uppercase tracking-widest text-cream/80">
          {author}
        </p>
        <h3 className="mt-3 font-serif text-xl italic leading-tight text-cream md:text-2xl">
          {title}
        </h3>
        <div className="my-3 h-px w-10 bg-cream/60" />
        <p className="font-sans text-[10px] uppercase tracking-widest text-cream/70">
          Cover Coming Soon
        </p>
      </div>
    </div>
  );
}
