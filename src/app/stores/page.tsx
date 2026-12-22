import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { STORE_DIRECTORY_META } from "@/data/stores";
import { StoreDirectoryClient } from "@/components/StoreDirectoryClient";

export const metadata: Metadata = {
  title: "Stores",
  description:
    "Informational store directory for Ashritha Supermarket. Search clearly marked fictional sample entries (Demo Market A and Demo Market B).",
};

export default function StoresPage() {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-2">{STORE_DIRECTORY_META.eyebrow}</p>
          <h1 className="font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.75rem]">
            {STORE_DIRECTORY_META.heading}
          </h1>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-muted">
            {STORE_DIRECTORY_META.description}
          </p>
          <div className="mt-5 flex items-start gap-2.5 rounded-card border border-mango/50 bg-mango-soft p-4 text-[0.9rem] text-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-mango-deep" aria-hidden="true" />
            <p>{STORE_DIRECTORY_META.sampleNotice}</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-cream-soft shadow-subtle lg:col-span-6">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={STORE_DIRECTORY_META.imageSrc}
              alt={STORE_DIRECTORY_META.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <StoreDirectoryClient />

      <div className="mt-10 rounded-card border border-line bg-cream-soft p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-heading text-[1.2rem] font-extrabold text-leaf">
            Need help planning an in-store visit?
          </h2>
          <p className="mt-1 text-[0.94rem] text-ink-muted">
            Explore our informational assistance topics on the Contact page.
          </p>
        </div>
        <Link href="/contact/" className="btn-secondary mt-4 shrink-0 sm:mt-0">
          Customer assistance
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
