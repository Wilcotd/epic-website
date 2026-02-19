import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in the webshop | Epic",
};

export default function LoginPage() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="login-heading"
    >
      <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8">
        <h1
          id="login-heading"
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Log in the webshop
        </h1>
        <p className="mt-4 text-muted-foreground">
          Webshop login – to be implemented.
        </p>
      </div>
    </section>
  );
}
