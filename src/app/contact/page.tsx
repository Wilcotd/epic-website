"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

async function submitContactForm(payload: ContactFormPayload): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error ?? "Failed to send");
  }
}

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: ContactFormPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormPayload>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (field: keyof ContactFormPayload) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <>
      <section
        className="py-16 sm:py-20 lg:py-24"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h1
              id="contact-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Contact us
            </h1>
            <p className="mt-4 text-muted-foreground">
              Send us a message and we’ll get back to you as soon as we can.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
              noValidate
              aria-label="Contact form"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange("name")}
                    required
                    autoComplete="name"
                    disabled={status === "submitting"}
                    aria-required="true"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange("email")}
                    required
                    autoComplete="email"
                    disabled={status === "submitting"}
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  type="text"
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={handleChange("subject")}
                  disabled={status === "submitting"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={handleChange("message")}
                  required
                  disabled={status === "submitting"}
                  aria-required="true"
                  className={cn(
                    "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  )}
                />
              </div>

              {status === "success" && (
                <p
                  className="text-sm text-green-600 dark:text-green-400"
                  role="status"
                >
                  Message sent. We’ll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-destructive" role="alert">
                  Something went wrong. Please try again.
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
              >
                {status === "submitting" ? "Sending…" : "Send message"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
