"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-center md:px-16 md:py-24"
        >
          {/* Decorative gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-accent-foreground md:text-4xl">
              Ready to build something great?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-accent-foreground/80">
              Let&apos;s discuss your project and explore how we can help bring
              your vision to life.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-accent transition-colors hover:bg-white/90"
            >
              Get in touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
