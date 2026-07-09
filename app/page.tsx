import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroVisual } from "@/components/HeroVisual";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/lib/constants";
import { expertise, services } from "@/lib/data/services";

const why = ["AI First Approach", "Data Driven Strategy", "Customized Solutions", "Business Growth Focus"];
const process = ["Discovery", "Strategy Development", "AI Implementation", "Optimization", "Growth"];
const testimonials = [
  "DIGIBIBEK helped us understand how AI can support real marketing growth.",
  "The strategy was clear, practical, and built around measurable outcomes.",
  "A polished consulting experience for teams ready to modernize marketing."
];

export default function Home() {
  return (
    <>
      <section className="hero-ai-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(14,165,233,0.24),transparent_32rem)]" />
        <div className="container-page grid min-h-[calc(100vh-76px)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10">
            <p className="mb-5 inline-flex rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-sm font-bold text-sky-100">AI Marketing Expert & Consultant</p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">Build Your Brand. Generate More Leads. Grow with AI</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sky-100/80">I help businesses grow using artificial intelligence, automation, and data-driven marketing strategies.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Book a Consultation</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore Services</ButtonLink>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {["Strategy", "Automation", "Growth"].map((item) => (
                <div key={item} className="rounded-2xl border border-sky-300/20 bg-slate-950/55 p-4 text-center">
                  <p className="text-sm font-bold text-sky-50">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative z-10">
            <HeroVisual />
          </div>
        </div>
      </section>

      <AnimatedSection className="section-pad">
        <div className="container-page grid gap-10 rounded-[2rem] border border-sky-400/20 bg-slate-950/70 p-8 shadow-glow backdrop-blur md:grid-cols-[.8fr_1.2fr] md:p-12">
          <SectionHeader eyebrow="About" title="Meet Bibek Bhandari" align="left" />
          <p className="text-lg leading-9 text-slate-600">Bibek Bhandari is the consultant behind {siteConfig.brand}, helping businesses adopt artificial intelligence, automation, and modern marketing strategies to increase visibility, improve customer engagement, and achieve sustainable growth.</p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad bg-sky-50/65">
        <div className="container-page">
          <SectionHeader eyebrow="Expertise" title="AI Marketing Expertise" description="Focused consulting across the highest-impact AI marketing capabilities for modern businesses." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {expertise.map(({ title, description, icon: Icon }) => (
              <div key={title} className="card">
                <Icon className="mb-5 text-sky-500" size={30} />
                <h3 className="text-xl font-black text-navy">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad">
        <div className="container-page">
          <SectionHeader eyebrow="Services" title="Premium AI Marketing Services" description="Strategic, practical services for businesses ready to use AI as a growth advantage." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map(({ title, description, slug, icon: Icon }) => (
              <div key={slug} className="card">
                <Icon className="mb-5 text-sky-500" size={30} />
                <h3 className="text-xl font-black text-navy">{title}</h3>
                <p className="mt-3 min-h-20 leading-7 text-slate-600">{description}</p>
                <Link href={`/services/${slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-600">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad bg-navy text-white">
        <div className="container-page">
          <SectionHeader eyebrow="Why choose DIGIBIBEK" title="Built For Trust, Innovation, And Growth" description="Consulting designed for business clarity, not AI hype." />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {why.map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <CheckCircle2 className="mb-4 text-emerald-300" />
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad">
        <div className="container-page">
          <SectionHeader eyebrow="Process" title="A Clear Path From Strategy To Growth" />
          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {process.map((step, index) => (
              <div key={step} className="card">
                <span className="text-sm font-black text-sky-500">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-black text-navy">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-pad bg-sky-50/70">
        <div className="container-page">
          <SectionHeader eyebrow="Testimonials" title="Client Review Placeholders" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((quote, index) => (
              <blockquote key={quote} className="card">
                <p className="leading-8 text-slate-600">"{quote}"</p>
                <footer className="mt-5 font-bold text-navy">Client {index + 1}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="section-pad">
        <div className="container-page">
          <div className="rounded-[2rem] border border-sky-300/20 bg-gradient-to-r from-black via-sky-950 to-sky-700 p-8 text-center text-white shadow-glow md:p-14">
            <h2 className="text-3xl font-black md:text-5xl">Ready to Grow Your Business With AI?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sky-50">Build a smarter marketing system with strategy, automation, and AI-powered execution.</p>
            <div className="mt-8">
              <ButtonLink href="/contact">Book a Consultation</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
