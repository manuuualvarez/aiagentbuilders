import { ContactForm } from "@/components/marketing/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss your project.",
};

export default function ContactPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Let&apos;s talk
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us about your project and we&apos;ll get back to you within 24
            hours.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-xl">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
