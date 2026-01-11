import { createClient } from "@/lib/supabase/server";

async function getStats() {
  const supabase = await createClient();

  const [
    { count: leadsCount },
    { count: postsCount },
    { count: servicesCount },
    { count: companiesCount },
  ] = await Promise.all([
    supabase.from("leads").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("*", { count: "exact", head: true }),
    supabase.from("services").select("*", { count: "exact", head: true }),
    supabase.from("companies").select("*", { count: "exact", head: true }),
  ]);

  return {
    leads: leadsCount ?? 0,
    posts: postsCount ?? 0,
    services: servicesCount ?? 0,
    companies: companiesCount ?? 0,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    { label: "Total Leads", value: stats.leads, href: "/admin/leads" },
    { label: "Blog Posts", value: stats.posts, href: "/admin/blog" },
    { label: "Services", value: stats.services, href: "/admin/services" },
    { label: "Companies", value: stats.companies, href: "/admin/companies" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="mt-1 text-muted-foreground">
          Overview of your website content and leads.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <a
            key={card.label}
            href={card.href}
            className="rounded-lg border border-border bg-background p-6 transition-colors hover:bg-muted/50"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold">{card.value}</p>
          </a>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-4 text-lg font-medium">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <a
            href="/admin/blog?action=new"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent/90"
          >
            New Blog Post
          </a>
          <a
            href="/admin/services?action=new"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Add Service
          </a>
          <a
            href="/admin/leads"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            View Leads
          </a>
        </div>
      </div>
    </div>
  );
}
