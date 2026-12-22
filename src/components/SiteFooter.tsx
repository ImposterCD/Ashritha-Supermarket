import React from "react";
import Link from "next/link";
import { FOOTER_NAV_LINKS, SITE_METADATA } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-leaf-dark/20 bg-leaf-dark text-cream">
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Group identity */}
          <div className="md:col-span-5">
            <Link href="/" className="mb-4 inline-flex min-h-[44px] items-center">
              <BrandLogo inverted />
            </Link>
            <p className="mb-2 font-heading text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-mango">
              {SITE_METADATA.groupIdentity}
            </p>
            <p className="max-w-md text-[0.92rem] leading-relaxed text-cream/85">
              A fresh, welcoming neighbourhood supermarket brand website created to showcase core
              departments, store experience, and informational store locations.
            </p>
          </div>

          {/* Footer navigation (6 links exact) */}
          <div className="md:col-span-4">
            <h2 className="mb-4 font-heading text-[0.88rem] font-extrabold uppercase tracking-[0.14em] text-mango">
              Explore
            </h2>
            <nav aria-label="Footer">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[0.92rem]">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-cream/90 transition-colors hover:text-mango"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Static informational note */}
          <div className="md:col-span-3">
            <h2 className="mb-4 font-heading text-[0.88rem] font-extrabold uppercase tracking-[0.14em] text-mango">
              Website Notice
            </h2>
            <p className="text-[0.86rem] leading-relaxed text-cream/80">
              Informational brand site only. No online ordering, accounts, pricing, tracking, or
              personal data collection is active.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-cream/15 pt-6 text-[0.82rem] text-cream/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_METADATA.brandName} · {SITE_METADATA.groupIdentity}.
          </p>
          <p className="max-w-xl text-cream/70">{SITE_METADATA.draftNotice}</p>
        </div>
      </div>
    </footer>
  );
}
