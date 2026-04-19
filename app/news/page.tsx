import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { NewsList } from "@/components/NewsList";
import { SubscribeForm } from "@/components/SubscribeForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "News",
  description: `Updates and news from ${site.authorDisplayName}.`,
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="News & Notes"
        subtitle="Occasional updates from Tena — new work, events, and the small moments in between."
      />
      <main>
        <NewsList variant="full" />
        <SubscribeForm />
      </main>
    </>
  );
}
