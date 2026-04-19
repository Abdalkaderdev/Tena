import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BookCard } from "@/components/BookSection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Books",
  description: `Books by ${site.authorDisplayName}.`,
};

export default function BooksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Works"
        title="Books"
        subtitle="A growing shelf of stories."
      />
      <main className="mx-auto max-w-content px-6 py-16 md:py-20 lg:px-10">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {site.books.map((book) => (
            <li key={book.slug}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
