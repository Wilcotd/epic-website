import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const recipes = [
  { name: "Cod with ovenbaked vegetables", href: "/recipes/cod-ovenbaked-vegetables" },
  { name: "Soba noodle salad", href: "/recipes/soba-noodle-salad" },
  { name: "Chipirones sandwich with chorizo mayo", href: "/recipes/chipirones-sandwich" },
];

const products = [
  { name: "PEELED SHRIMPS", href: "/products/peeled-shrimps", image: "/images/epic-bag-1.png" },
  { name: "ANILLAS A LA ROMANA", href: "/products/anillas-la-romana", image: "/images/epic-bag-4.png" },
  { name: "TILAPIA FILETS", href: "/products/tilapia-filets", image: "/images/epic-bag-5.png" },
];

export default function HomePage() {
  return (
    <>
      {/* Mobile-first hero - Epic on the label. Epic in your freezer. */}
      <section
        className="bg-primary px-4 py-12 text-primary-foreground md:py-16"
        aria-labelledby="hero-tagline"
      >
        <div className="mx-auto max-w-7xl">
          <h1
            id="hero-tagline"
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
          >
            Epic on the label.
            <br />
            Epic in your freezer.
          </h1>
          <p className="mt-4 text-base opacity-90 md:text-lg">
            The world has changed, our standards didn&apos;t. Epic since 1970.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href="/catalog">Search our catalog</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/contact">Company brochure</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hero 1 - Become a supplier */}
      <section
        className="relative min-h-[400px] overflow-hidden bg-[#D9D9D9] md:min-h-[480px]"
        aria-labelledby="hero-supplier"
      >
        <Image
          src="/images/hero-image-86.png"
          alt=""
          fill
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#D9D9D9]/50" aria-hidden />
        <div className="relative z-10 mx-auto flex min-h-[400px] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-16">
          <div className="max-w-xl">
            <h1
              id="hero-supplier"
              className="text-4xl font-bold leading-tight tracking-tight text-primary md:text-5xl lg:text-[3.5rem]"
            >
              Become
              <br />
              a supplier
            </h1>
            <p className="mt-4 text-base text-primary/90 md:text-lg">
              Want to join the Epic family and sell products under our banner?
              We&apos;re always looking for partners that share our values.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/contact?topic=supplier">Let&apos;s discuss</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why should you pick Epic */}
      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="why-epic"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="why-epic"
            className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
          >
            Why should
            <br />
            you pick Epic?
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            The preferred brand by professionals all across Europe, and there are
            good reasons.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="text-xl font-semibold text-primary">A large selection</h3>
              <p className="mt-2 text-muted-foreground opacity-90">
                Choose from over 350 products in seafood alone
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary">Worldwide sourcing</h3>
              <p className="mt-2 text-muted-foreground opacity-90">
                Access a global network of fisherman and farmers
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary">Reliable delivery</h3>
              <p className="mt-2 text-muted-foreground opacity-90">
                Delivering in 1 to 2 days everywhere in Europe
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero 2 - Become an epic seller */}
      <section
        className="relative min-h-[400px] overflow-hidden bg-[#D9D9D9] md:min-h-[480px]"
        aria-labelledby="hero-seller"
      >
        <Image
          src="/images/hero-image-89.png"
          alt=""
          fill
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#D9D9D9]/50" aria-hidden />
        <div className="relative z-10 mx-auto flex min-h-[400px] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-16">
          <div className="max-w-xl">
            <h2
              id="hero-seller"
              className="text-4xl font-bold leading-tight tracking-tight text-primary md:text-5xl lg:text-[3.5rem]"
            >
              Become an epic seller
            </h2>
            <p className="mt-4 text-base text-primary/90 md:text-lg">
              Join our network of selected wholesalers. Together, let&apos;s
              make frozen food done right, the new standards.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/catalog">Start selling Epic</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recipes */}
      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="recipes-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Recipes</p>
              <h2
                id="recipes-heading"
                className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
              >
                Let&apos;s get cooking
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/recipes">See more recipes</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-muted" />
                <div className="p-4">
                  <h3 className="font-semibold text-foreground group-hover:text-primary">
                    {r.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Great seafood runs in the family */}
      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="family-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2
                id="family-heading"
                className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
              >
                Great seafood runs
                <br />
                in the family
              </h2>
              <Button asChild variant="outline" className="mt-6">
                <Link href="/about-epic">Read our story</Link>
              </Button>
            </div>
            <div>
              <p className="text-muted-foreground leading-relaxed">
                We&apos;ve been doing frozen food, before frozen was cool. Three
                generations in and we&apos;re still setting the standard for
                frozen. Our (hi)story started in 1970, with Pierre Hottlet
                turning a trading company out of Antwerp into the leading
                European importer and distributor of frozen seafood from all
                over the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* We're certified */}
      <section
        className="bg-white py-16 sm:py-20"
        aria-labelledby="certified-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="certified-heading"
            className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
          >
            We&apos;re certified
          </h2>
          <div className="mt-8 flex flex-wrap gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex h-24 w-24 items-center justify-center rounded-lg border border-border bg-muted"
                aria-hidden
              >
                <span className="text-xs text-muted-foreground">Badge</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Epic best-sellers */}
      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="bestsellers-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="bestsellers-heading"
              className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              A look at our Epic best-sellers
            </h2>
            <Button asChild variant="outline">
              <Link href="/catalog">Explore all products</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold uppercase tracking-wide text-foreground group-hover:text-primary">
                    {p.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
