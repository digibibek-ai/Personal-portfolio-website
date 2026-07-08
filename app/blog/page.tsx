import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { SectionHeader } from "@/components/SectionHeader";
import { posts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI marketing, automation, SEO, AI tools, and business growth insights from DIGIBIBEK."
};

export default function BlogPage() {
  const featured = posts.filter((post) => post.featured);

  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeader eyebrow="Blog" title="AI Marketing Insights" description="Practical articles on AI marketing, digital growth, SEO, automation, and smarter business systems." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((post) => (
            <article key={post.slug} className="rounded-[1.75rem] border border-sky-100 bg-gradient-to-br from-white to-sky-50 p-7 shadow-sm">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">Featured · {post.category}</span>
              <h2 className="mt-5 text-2xl font-black text-navy">{post.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{post.excerpt}</p>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <BlogExplorer />
        </div>
      </div>
    </section>
  );
}
