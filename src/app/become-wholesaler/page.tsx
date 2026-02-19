import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Become a wholesaler | Epic",
};

export default function BecomeWholesalerPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="wholesaler-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1
          id="wholesaler-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Become a wholesaler
        </h1>
        <p className="mt-4 text-muted-foreground">
          Join our network of selected wholesalers. Together, let&apos;s make
          frozen food done right, the new standards.
        </p>
        <Button asChild className="mt-8">
          <Link href="/contact?topic=wholesaler">Let&apos;s discuss</Link>
        </Button>
      </div>
    </section>
  );
}
