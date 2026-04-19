import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { BookSection } from "@/components/BookSection";
import { Press } from "@/components/Press";
import { NewsList } from "@/components/NewsList";
import { SubscribeForm } from "@/components/SubscribeForm";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <About variant="teaser" />
        <BookSection variant="teaser" />
        <Press />
        <NewsList variant="teaser" limit={2} />
        <SubscribeForm />
      </main>
    </>
  );
}
