"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, posts } from "@/lib/data/blog";

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [category, query]);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-[1.5rem] border border-sky-100 bg-white/80 p-4 shadow-sm md:grid-cols-[1fr_auto]">
        <label className="relative">
          <span className="sr-only">Search blog posts</span>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="form-field pl-11" placeholder="Search AI marketing insights" />
        </label>
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-navy text-white" : "bg-sky-50 text-ink hover:bg-sky-100"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article key={post.slug} className="card group overflow-hidden">
            <div className="mb-6 aspect-[16/9] rounded-2xl bg-gradient-to-br from-sky-100 via-white to-cyan-200 p-5">
              <div className="flex h-full items-end rounded-xl border border-white/70 bg-white/40 p-4">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-sky-700">{post.category}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
              <span>{post.author}</span>
              <span>{new Date(post.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</span>
              <span>{post.readingTime}</span>
            </div>
            <h3 className="mt-3 text-xl font-black text-navy group-hover:text-sky-600">{post.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
