"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import { PRIMARY_NAV_LINKS, SITE_METADATA } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-cream/95 backdrop-blur-sm">
      {/* Subtle group identity bar */}
      <div className="border-b border-leaf/10 bg-leaf text-cream">
        <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-4 py-1.5 text-[0.78rem] font-medium sm:px-6 lg:px-8">
          <span className="truncate">{SITE_METADATA.groupIdentity}</span>
          <span className="hidden text-cream/90 sm:inline">
            Fresh everyday essentials, close to home
          </span>
        </div>
      </div>

      {/* Main header row */}
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex min-h-[44px] shrink-0 items-center">
          <BrandLogo />
        </Link>

        {/* Desktop primary navigation (6 links exact) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href.slice(0, -1));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 font-heading text-[0.94rem] font-bold transition-colors ${
                  isActive
                    ? "bg-leaf-tint text-leaf"
                    : "text-ink/85 hover:bg-cream-soft hover:text-leaf"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile shortcut + accessible menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/stores/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-leaf/30 bg-cream-pure px-4 py-2 font-heading text-[0.88rem] font-bold text-leaf transition-colors hover:bg-leaf-tint"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Stores</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream-pure text-leaf transition-colors hover:bg-leaf-tint"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-line bg-cream px-4 pb-5 pt-3 shadow-subtle lg:hidden"
        >
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href.slice(0, -1));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-ctl px-4 py-2.5 font-heading text-[0.96rem] font-bold transition-colors ${
                      isActive
                        ? "bg-leaf text-cream"
                        : "bg-cream-pure text-ink hover:bg-leaf-tint hover:text-leaf"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
