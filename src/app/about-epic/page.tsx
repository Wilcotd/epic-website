import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Epic | Frozen food, done right",
};

export default function AboutEpicPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1
          id="about-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Great seafood runs in the family
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          We&apos;ve been doing frozen food, before frozen was cool. Three
          generations in and we&apos;re still setting the standard for frozen.
          Our (hi)story started in 1970, with Pierre Hottlet turning a trading
          company out of Antwerp into the leading European importer and
          distributor of frozen seafood from all over the world.
        </p>
      </div>
    </section>
  );
}
