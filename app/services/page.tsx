import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "AI marketing consulting, content marketing, automation, SEO, social media, and growth consulting services from DIGIBIBEK."
};

export default function ServicesPage() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeader eyebrow="Services" title="AI Marketing Consulting Services" description="Choose a strategic service designed to help your business use artificial intelligence, automation, and data-driven marketing for growth." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, benefits, slug, icon: Icon }) => (
            <article key={slug} className="card">
              <Icon className="mb-5 text-sky-500" size={32} />
              <h2 className="text-2xl font-black text-navy">{title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{description}</p>
              <div className="mt-6 grid gap-3">
                {benefits.map((benefit) => (
                  <p key={benefit} className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <CheckCircle2 className="text-emerald-500" size={17} />
                    {benefit}
                  </p>
                ))}
              </div>
              <Link href={`/services/${slug}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600">
                Learn More <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
