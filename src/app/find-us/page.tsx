import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Us | Dev Piexels",
  description: "Where to find us.",
};

export default function FindUsPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="find-us-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="find-us-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Find Us
        </h1>
        <p className="mt-4 text-muted-foreground">
          Page shell – to be implemented.
        </p>
      </div>
    </section>
  );
}
