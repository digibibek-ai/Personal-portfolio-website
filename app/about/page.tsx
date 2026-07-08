import type { Metadata } from "next";
import { Award, Target, UserRound } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Bibek Bhandari",
  description: "Learn about Bibek Bhandari, AI Marketing Expert and Consultant behind DIGIBIBEK."
};

const skills = ["AI Marketing", "Prompt Engineering", "Marketing Automation", "SEO Strategy", "Content Marketing", "Digital Advertising", "Data Analytics", "Growth Strategy"];

export default function AboutPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-100 via-white to-cyan-200 p-8 shadow-glow">
            <div className="grid h-full place-items-center rounded-[1.5rem] border border-white/70 bg-white/50">
              <div className="text-center">
                <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-navy text-white">
                  <UserRound size={50} />
                </div>
                <p className="mt-6 text-2xl font-black text-navy">{siteConfig.name}</p>
                <p className="mt-2 font-semibold text-sky-700">{siteConfig.role}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">About Me</p>
            <h1 className="text-4xl font-black text-navy md:text-6xl">AI marketing strategy for modern business growth.</h1>
            <p className="mt-6 text-lg leading-9 text-slate-600">Bibek Bhandari is an AI Marketing Expert and Consultant helping businesses adopt artificial intelligence, automation, and modern marketing strategies to increase visibility, improve customer engagement, and achieve sustainable growth.</p>
          </div>
        </div>
      </section>

      <AnimatedSection className="section-pad bg-sky-50/70">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="card">
            <Target className="mb-5 text-sky-500" size={32} />
            <h2 className="text-2xl font-black text-navy">Mission</h2>
            <p className="mt-4 leading-8 text-slate-600">Helping businesses use AI technology to create smarter marketing systems that are practical, measurable, and built for sustainable growth.</p>
          </div>
          <div className="card">
            <Award className="mb-5 text-emerald-500" size={32} />
            <h2 className="text-2xl font-black text-navy">Consulting Focus</h2>
            <p className="mt-4 leading-8 text-slate-600">Combining AI tools, marketing strategy, SEO, automation, and growth planning into a clear business advantage.</p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad">
        <div className="container-page">
          <SectionHeader eyebrow="Skills" title="AI Marketing Capabilities" />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-sky-100 bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
