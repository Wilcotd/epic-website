import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles | Dev Piexels",
  description: "Browse our articles and guides.",
};

export default function ArticlesArchivePage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="articles-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="articles-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Articles
        </h1>
        <p className="mt-4 text-muted-foreground">
          Articles archive – to be implemented.
        </p>
      </div>
    </section>
  );
}
