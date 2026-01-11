import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "grid" },
  { href: "/admin/pages", label: "Pages", icon: "file" },
  { href: "/admin/services", label: "Services", icon: "briefcase" },
  { href: "/admin/blog", label: "Blog", icon: "edit" },
  { href: "/admin/faqs", label: "FAQs", icon: "help" },
  { href: "/admin/companies", label: "Companies", icon: "building" },
  { href: "/admin/leads", label: "Leads", icon: "users" },
];

// Simple icon component - can be replaced with a proper icon library
function Icon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    grid: "▦",
    file: "📄",
    briefcase: "💼",
    edit: "✏️",
    help: "❓",
    building: "🏢",
    users: "👥",
  };
  return <span className="text-lg">{icons[name] || "•"}</span>;
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-muted/30">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Link href="/admin" className="text-xl font-semibold">
            MannyDev
          </Link>
        </div>
        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Icon name={item.icon} />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-border px-6">
          <h1 className="text-lg font-medium">Admin Panel</h1>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              View Site
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
