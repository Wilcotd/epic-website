import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipes | Dev Piexels",
  description: "Browse our recipes.",
};

export default function RecipesArchivePage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="recipes-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="recipes-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Recipes
        </h1>
        <p className="mt-4 text-muted-foreground">
          Recipes archive – to be implemented.
        </p>
      </div>
    </section>
  );
}
