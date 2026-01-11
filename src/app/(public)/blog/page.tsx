import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import type { Metadata } from "next";
import type { BlogPost } from "@/types/database";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, tutorials, and insights on development.",
};

async function getBlogPosts(): Promise<
  Pick<BlogPost, "id" | "slug" | "title" | "excerpt" | "published_at">[]
> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("id, slug, title, excerpt, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  return (data ?? []) as Pick<
    BlogPost,
    "id" | "slug" | "title" | "excerpt" | "published_at"
  >[];
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Technical articles, tutorials, and insights.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          {posts.length > 0 ? (
            <div className="space-y-12">
              {posts.map((post) => (
                <article key={post.id}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <time className="text-sm text-muted-foreground">
                      {post.published_at
                        ? new Date(post.published_at).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "Draft"}
                    </time>
                    <h2 className="mt-2 text-2xl font-medium transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mt-2 text-muted-foreground">
                        {post.excerpt}
                      </p>
                    )}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No posts yet. Check back soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
