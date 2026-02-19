import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News | Epic",
};

export default function NewsPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="news-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 id="news-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          News
        </h1>
        <p className="mt-4 text-muted-foreground">Page – to be implemented.</p>
      </div>
    </section>
  );
}
