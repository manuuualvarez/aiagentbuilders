"use client";

import { motion } from "framer-motion";
import type { Company } from "@/types/database";

interface CompaniesSectionProps {
  companies: Company[];
}

export function CompaniesSection({ companies }: CompaniesSectionProps) {
  return (
    <section className="border-y border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground"
        >
          Trusted by companies
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {companies.map((company) => (
            <div
              key={company.id}
              className="text-lg font-medium text-muted-foreground/60 transition-colors hover:text-foreground"
            >
              {company.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={company.logo_url}
                  alt={company.name}
                  className="h-8 w-auto opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                />
              ) : (
                company.name
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
