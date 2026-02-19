import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Article ${id} | Dev Piexels`,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="article-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6 -ml-2">
          <Link href="/articles">← Back to Articles</Link>
        </Button>
        <h1
          id="article-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Individual article – {id}
        </h1>
        <p className="mt-4 text-muted-foreground">
          Article content shell – to be implemented.
        </p>
      </div>
    </section>
  );
}
