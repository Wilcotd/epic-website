import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assortment | Dev Piexels",
  description: "Our assortment and offerings.",
};

export default function AssortmentPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="assortment-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="assortment-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Assortment
        </h1>
        <p className="mt-4 text-muted-foreground">
          Page shell – to be implemented.
        </p>
      </div>
    </section>
  );
}
