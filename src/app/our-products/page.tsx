import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our products | Epic",
};

export default function OurProductsPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="products-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 id="products-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Our products
        </h1>
        <p className="mt-4 text-muted-foreground">Page – to be implemented.</p>
      </div>
    </section>
  );
}
