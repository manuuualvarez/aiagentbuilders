import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import type { Service } from "@/types/database";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile apps, MVPs, and workflow automation services.",
};

async function getServices(): Promise<Service[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  return (data ?? []) as Service[];
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            End-to-end development services to bring your digital products to
            life.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.length > 0 ? (
            services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-border p-8"
              >
                <span className="text-3xl">{service.icon ?? "•"}</span>
                <h2 className="mt-4 text-2xl font-medium">{service.name}</h2>
                <p className="mt-2 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))
          ) : (
            <p className="col-span-2 text-center text-muted-foreground">
              Services coming soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
