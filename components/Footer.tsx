import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";

const social = [
  { label: "LinkedIn", icon: Linkedin },
  { label: "Facebook", icon: Facebook },
  { label: "Instagram", icon: Instagram },
  { label: "YouTube", icon: Youtube }
];

export function Footer() {
  return (
    <footer className="border-t border-sky-100 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <div className="relative h-20 w-56 overflow-hidden rounded-2xl bg-black/40">
            <Image src="/images/digibibek-logo.png" alt={`${siteConfig.brand} logo`} fill className="object-contain p-2" sizes="224px" />
          </div>
          <p className="mt-3 max-w-md text-sky-100">{siteConfig.role}</p>
          <p className="mt-5 text-sm text-sky-200">{siteConfig.email} · {siteConfig.phone}</p>
        </div>
        <div>
          <p className="mb-4 font-bold">Links</p>
          <div className="grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-sky-100 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 font-bold">Social Media</p>
          <div className="flex gap-3">
            {social.map(({ label, icon: Icon }) => (
              <Link key={label} href="#" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-sky-100 transition hover:bg-white hover:text-navy">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-sky-100">© 2026 DIGIBIBEK. All Rights Reserved.</div>
    </footer>
  );
}
