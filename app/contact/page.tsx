import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with DIGIBIBEK and build your AI marketing strategy."
};

export default function ContactPage() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">{siteConfig.brand}</p>
          <h1 className="text-4xl font-black text-navy md:text-6xl">Let's Build Your AI Marketing Strategy</h1>
          <p className="mt-5 text-lg font-semibold text-sky-700">{siteConfig.role}</p>
          <div className="mt-9 grid gap-4">
            <a href={`mailto:${siteConfig.email}`} className="card flex items-center gap-4">
              <Mail className="text-sky-500" />
              <span className="font-bold text-ink">{siteConfig.email}</span>
            </a>
            <a href={`tel:${siteConfig.phone}`} className="card flex items-center gap-4">
              <Phone className="text-emerald-500" />
              <span className="font-bold text-ink">{siteConfig.phone}</span>
            </a>
            <div className="card flex items-center gap-4">
              <MapPin className="text-violet-500" />
              <span className="font-bold text-ink">{siteConfig.location}</span>
            </div>
          </div>
        </div>
        <ContactForm endpoint="/api/contact" />
      </div>
    </section>
  );
}
