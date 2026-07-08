import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { services } from "@/lib/data/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <section className="section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">Service</p>
            <h1 className="text-4xl font-black text-navy md:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600">{service.description}</p>
            <div className="mt-8">
              <ButtonLink href="/contact">Book a Consultation</ButtonLink>
            </div>
          </div>
          <div className="rounded-[2rem] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-cyan-100 p-8 shadow-glow">
            <div className="grid aspect-square place-items-center rounded-[1.5rem] border border-white/80 bg-white/50">
              <Icon className="text-sky-500" size={92} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-sky-50/70">
        <div className="container-page grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeader eyebrow="Overview" title="What This Service Solves" align="left" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:col-span-2">
            {service.problems.map((problem) => (
              <div key={problem} className="card">
                <CheckCircle2 className="mb-4 text-emerald-500" />
                <p className="font-bold text-navy">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-2xl font-black text-navy">Benefits</h2>
            <div className="mt-6 grid gap-4">
              {service.benefits.map((benefit) => (
                <p key={benefit} className="flex items-center gap-3 font-semibold text-ink">
                  <CheckCircle2 className="text-sky-500" size={18} />
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <div className="card">
            <h2 className="text-2xl font-black text-navy">Tools And Technologies</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.tools.map((tool) => (
                <span key={tool} className="rounded-full bg-sky-50 px-4 py-2 text-sm font-bold text-ink">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="container-page">
          <SectionHeader eyebrow="Working Process" title="How We Work Together" />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {service.process.map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <span className="text-sm font-black text-sky-300">0{index + 1}</span>
                <p className="mt-4 font-bold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <SectionHeader eyebrow="FAQ" title="Common Questions" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="rounded-3xl border border-sky-100 bg-white p-6">
                <summary className="cursor-pointer font-bold text-navy">{faq.question}</summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/contact">Book a Consultation</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
