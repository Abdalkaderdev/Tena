import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { BookSection } from "@/components/BookSection";
import { SubscribeForm } from "@/components/SubscribeForm";
import { site } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return site.books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = site.books.find((b) => b.slug === slug);
  if (!book) return {};
  return {
    title: book.title,
    description: book.teaser,
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const book = site.books.find((b) => b.slug === slug);
  if (!book) notFound();

  return (
    <>
      <PageHeader
        eyebrow={
          [book.bookNumber, book.series].filter(Boolean).join(" · ") || "A Novel"
        }
        title={book.title}
      />
      <main>
        <BookSection book={book} variant="full" />
        <div className="mx-auto max-w-content px-6 pb-16 text-center lg:px-10">
          <Link
            href="/books"
            className="font-sans text-xs uppercase tracking-widest text-sea-deep underline-offset-4 hover:underline"
          >
            ← All books
          </Link>
        </div>
        <SubscribeForm />
      </main>
    </>
  );
}
