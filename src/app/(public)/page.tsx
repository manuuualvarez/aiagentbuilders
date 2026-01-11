import { createClient } from "@/lib/supabase/server";
import { HeroSection } from "@/components/marketing/hero-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { CompaniesSection } from "@/components/marketing/companies-section";
import { CTASection } from "@/components/marketing/cta-section";

async function getHomeData() {
  const supabase = await createClient();

  const [{ data: services }, { data: companies }] = await Promise.all([
    supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("sort_order"),
    supabase.from("companies").select("*").order("sort_order"),
  ]);

  return {
    services: services ?? [],
    companies: companies ?? [],
  };
}

export default async function HomePage() {
  const { services, companies } = await getHomeData();

  return (
    <>
      <HeroSection />
      <ServicesSection services={services} />
      {companies.length > 0 && <CompaniesSection companies={companies} />}
      <CTASection />
    </>
  );
}
