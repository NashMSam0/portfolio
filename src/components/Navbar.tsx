"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAdmin } from "@/lib/admin-auth";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { unlocked } = useAdmin();
  return (
    <header className="sticky top-0 z-50 border-b border-brand-navy/10 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.logoMark}
            alt={`${siteConfig.brandName} logo`}
            className="h-10 w-10 object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight text-brand-navy sm:text-lg">
              NASH <span className="text-brand-royal">TECH</span>
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-brand-navy/45">
              Nyasha Samson
            </span>
          </span>
        </Link>
        <div className="hidden items-center gap-5 text-sm text-brand-navy/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-brand-blue">
              {l.label}
            </a>
          ))}
          {unlocked && (
            <Link
              href="/admin"
              className="rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-1.5 font-semibold text-white shadow-lg shadow-brand-blue/20 transition hover:brightness-110"
            >
              + Add project
            </Link>
          )}
        </div>
        <button
          className="text-brand-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 border-t border-brand-navy/10 bg-white/95 px-4 py-3 text-sm md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2 text-brand-navy/75 hover:bg-brand-cyan/10 hover:text-brand-blue"
            >
              {l.label}
            </a>
          ))}
          {unlocked && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-2 text-center font-semibold text-white"
            >
              + Add project
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
