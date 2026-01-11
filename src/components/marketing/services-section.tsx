"use client";

import { motion } from "framer-motion";
import type { Service } from "@/types/database";

interface ServicesSectionProps {
  services: Service[];
}

const defaultServices = [
  {
    id: "1",
    name: "Web Development",
    description:
      "Modern, responsive web applications built with Next.js and React. From marketing sites to complex web apps.",
    icon: "🌐",
  },
  {
    id: "2",
    name: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    icon: "📱",
  },
  {
    id: "3",
    name: "MVP Development",
    description:
      "Rapid prototyping and MVP development to validate your ideas and get to market faster.",
    icon: "🚀",
  },
  {
    id: "4",
    name: "Workflow Automation",
    description:
      "Custom automation solutions using n8n to streamline your operations and reduce manual work.",
    icon: "⚡",
  },
];

export function ServicesSection({ services }: ServicesSectionProps) {
  const displayServices =
    services.length > 0
      ? services.map((s) => ({
          id: s.id,
          name: s.name,
          description: s.description ?? "",
          icon: s.icon ?? "•",
        }))
      : defaultServices;

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Services
          </h2>
          <p className="mt-4 text-muted-foreground">
            End-to-end development services to bring your digital products to
            life.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-border bg-background p-6 transition-all hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
            >
              <span className="text-3xl">{service.icon}</span>
              <h3 className="mt-4 text-lg font-medium">{service.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
