import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/About";
import { Awards } from "@/components/Awards";
import { Press } from "@/components/Press";
import { site, featuredBook } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.authorDisplayName}, author of ${featuredBook.title}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={site.authorPenName}
        title="About Tena"
        subtitle={site.tagline}
      />
      <main>
        <About variant="full" />
        <Awards />
        <Press />
      </main>
    </>
  );
}
