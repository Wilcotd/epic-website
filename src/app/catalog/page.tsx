import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Catalog | Epic",
};

export default function CatalogPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="catalog-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="catalog-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Catalog
        </h1>
        <p className="mt-4 text-muted-foreground">
          Explore our full product range. <Link href="/" className="underline hover:text-foreground">Back to home</Link>
        </p>
      </div>
    </section>
  );
}
