import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MannyDev | Product Development Studio",
    template: "%s | MannyDev",
  },
  description:
    "We build MVPs, web applications, mobile apps, and workflow automations. Partner with an experienced development studio to bring your digital product to life.",
  keywords: [
    "MVP development",
    "web development",
    "mobile apps",
    "workflow automation",
    "n8n",
    "product studio",
  ],
  authors: [{ name: "MannyDev" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MannyDev",
  },
};

function RootContent({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Check if Clerk is properly configured
  const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const isClerkConfigured = clerkKey && clerkKey.startsWith("pk_");

  if (!isClerkConfigured) {
    // Render without Clerk for development/build without credentials
    return <RootContent>{children}</RootContent>;
  }

  return (
    <ClerkProvider>
      <RootContent>{children}</RootContent>
    </ClerkProvider>
  );
}
