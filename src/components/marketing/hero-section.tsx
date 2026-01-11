"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            We build digital products that{" "}
            <span className="text-accent">drive results</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            From MVPs to production-ready applications. Partner with an
            experienced development studio to bring your vision to life.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="rounded-full bg-accent px-8 py-3 font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Start a project
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-border px-8 py-3 font-medium transition-colors hover:bg-muted"
            >
              View services
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
