"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, siteConfig } from "@/lib/constants";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-sky-400/20 bg-slate-950/86 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative h-14 w-40 overflow-hidden rounded-2xl bg-black shadow-glow">
            <Image src="/images/digibibek-logo.png" alt={`${siteConfig.brand} logo`} fill priority className="object-contain p-1" sizes="160px" />
          </span>
          <span className="sr-only">{siteConfig.brand}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition hover:text-sky-300 ${pathname === link.href ? "text-sky-300" : "text-sky-100"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="hidden rounded-full bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-sky-400 md:inline-flex">
          Book a Consultation
        </Link>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-sky-400/30 text-sky-100 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-sky-400/20 bg-slate-950 px-5 py-4 shadow-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-semibold text-ink hover:bg-sky-50">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-full bg-sky-500 px-5 py-3 text-center font-bold text-white">
              Book a Consultation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
