import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Who We Work With | Dev Piexels",
  description: "Our partners and collaborators.",
};

export default function WhoWeWorkWithPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="who-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="who-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Who We Work With
        </h1>
        <p className="mt-4 text-muted-foreground">
          Page shell – to be implemented.
        </p>
      </div>
    </section>
  );
}
