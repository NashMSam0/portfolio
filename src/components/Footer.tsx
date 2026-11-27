"use client";

import { OwnerOnly } from "@/lib/admin-auth";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-brand-navy/10 bg-white/60 py-8 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-xs text-brand-navy/55 sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.logoMark} alt="" aria-hidden="true" className="h-7 w-7 object-contain" />
          <span>
            © {new Date().getFullYear()} {siteConfig.name} ·{" "}
            <span className="font-semibold text-brand-navy">
              NASH <span className="text-brand-royal">TECH</span>
            </span>
          </span>
        </div>
        <span>
          Built with Next.js
          <OwnerOnly>
            {" "}·{" "}
            <a href="/admin" className="underline hover:text-brand-blue">
              Manage projects
            </a>
          </OwnerOnly>
        </span>
      </div>
    </footer>
  );
}
