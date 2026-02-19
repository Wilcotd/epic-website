import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = [
  { href: "/our-products", label: "Our products" },
  { href: "/who-we-serve", label: "Who we serve" },
  { href: "/find-us", label: "Find us" },
  { href: "/about-epic", label: "About Epic" },
  { href: "/news", label: "News" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold tracking-tight">
              Frozen food, done right
            </h3>
            <p className="mt-3 text-sm opacity-90">
              The world has changed, our standards didn&apos;t. Epic since 1970.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Links</h4>
            <nav className="mt-3 space-y-1">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm opacity-90 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-sm transition-opacity"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Contact</h4>
            <p className="mt-3 text-sm opacity-90">
              site@hottlet.be / +32 3 451 31 31
              <br />
              Monday to Friday: 8h - 12h &amp; 12h30 - 15h
            </p>
            <p className="mt-2 text-sm opacity-90">
              Industriezone Blauwe Steen
              <br />
              Heiveldekens 4
              <br />
              2550 Kontich
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Newsletter</h4>
            <form className="mt-3 flex flex-col gap-2 sm:flex-row" action="#" method="post">
              <Input
                type="email"
                placeholder="Email"
                className="border-primary-foreground/30 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button
                type="submit"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 shrink-0"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/20 pt-8 text-sm opacity-80">
          <span>Epic © Copyright {new Date().getFullYear()}</span>
          <div className="flex gap-6">
            <Link
              href="/cookies"
              className="hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-sm"
            >
              Cookies policy
            </Link>
            <Link
              href="/privacy"
              className="hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-sm"
            >
              Privacy policy
            </Link>
          </div>
          <span>BE0403.656.986</span>
        </div>
      </div>
    </footer>
  );
}
