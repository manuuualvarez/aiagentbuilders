import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { BlogPost } from "@/types/database";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  return data as BlogPost | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const seoMetadata = post.seo_metadata as {
    title?: string;
    description?: string;
  } | null;

  return {
    title: seoMetadata?.title ?? post.title,
    description: seoMetadata?.description ?? post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <header className="text-center">
          <time className="text-sm text-muted-foreground">
            {post.published_at
              ? new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Draft"}
          </time>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          )}
        </header>

        <div className="prose prose-neutral mt-12 max-w-none dark:prose-invert">
          {/* Content would be rendered here - for now just raw text */}
          {post.content && (
            <div className="whitespace-pre-wrap">{post.content}</div>
          )}
        </div>
      </div>
    </article>
  );
}
