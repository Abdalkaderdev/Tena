import Link from "next/link";
import { site } from "@/content/site";

function formatDate(iso: string) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function NewsList({
  variant = "full",
  limit,
}: {
  variant?: "full" | "teaser";
  limit?: number;
}) {
  const items = limit ? site.news.slice(0, limit) : site.news;
  if (!items.length) return null;

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="relative mx-auto max-w-content px-6 py-20 md:py-24 lg:px-10"
    >
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/70">
            News &amp; Updates
          </p>
          <h2
            id="news-heading"
            className="mt-3 font-serif text-4xl text-ink md:text-5xl"
          >
            From the desk
          </h2>
        </div>
        {variant === "teaser" && (
          <Link
            href="/news"
            className="hidden font-sans text-xs uppercase tracking-widest text-sea-deep underline-offset-4 hover:underline md:inline-block"
          >
            All news →
          </Link>
        )}
      </div>
      <div className="divider !mx-0" />

      <ol className="mt-10 space-y-10">
        {items.map((post) => (
          <li
            key={post.slug}
            className="rounded-2xl border border-sea-mid/15 bg-white/55 p-6 shadow-sm shadow-sea-deep/5 backdrop-blur-sm md:p-8"
          >
            <p className="font-sans text-xs uppercase tracking-widest text-sea-mid">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ink md:text-3xl">
              {post.title}
            </h3>
            <p className="mt-4 max-w-prose font-serif text-lg leading-relaxed text-ink/80">
              {post.excerpt}
            </p>
            {variant === "full" &&
              post.body.map((para, i) => (
                <p
                  key={i}
                  className="mt-4 max-w-prose font-serif text-base leading-relaxed text-ink/75"
                >
                  {para}
                </p>
              ))}
          </li>
        ))}
      </ol>
    </section>
  );
}
