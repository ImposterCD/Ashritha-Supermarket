import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { BRAND_INTRO, CLIENT_INPUTS_CHECKLIST, SITE_METADATA } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Corporate introduction for Ashritha Supermarket, part of Ashritha Group — brand purpose, department overview, and publication readiness checklist.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-2">{BRAND_INTRO.eyebrow}</p>
          <h1 className="font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.75rem]">
            About {SITE_METADATA.brandName}
          </h1>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-muted">{BRAND_INTRO.body}</p>
          <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-muted">
            No unverified company history, awards, store statistics, certifications, or management
            details are published in this preview. Verified corporate copy will be inserted upon
            client approval.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/departments/" className="btn-primary">
              Explore departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/stores/" className="btn-secondary">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Find a store
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-cream-soft shadow-subtle lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src="/images/hero-supermarket.jpg"
              alt="Sunlit interior of an Ashritha Supermarket fresh produce section"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="mb-14 grid gap-5 md:grid-cols-3">
        {BRAND_INTRO.highlights.map((item, idx) => (
          <article
            key={item.title}
            className="rounded-card border border-line bg-cream-pure p-6 shadow-card"
          >
            <span className="mb-3 inline-flex font-heading text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
              0{idx + 1}
            </span>
            <h2 className="mb-2 font-heading text-[1.2rem] font-extrabold text-leaf">
              {item.title}
            </h2>
            <p className="text-[0.94rem] leading-relaxed text-ink-muted">{item.description}</p>
          </article>
        ))}
      </div>

      {/* Client Inputs Checklist */}
      <div className="rounded-[1.75rem] border border-line bg-cream-soft p-7 sm:p-10">
        <p className="eyebrow mb-2">Before publication</p>
        <h2 className="mb-4 font-heading text-[1.65rem] font-extrabold text-leaf">
          Client inputs pending verification
        </h2>
        <ul className="mb-7 grid gap-3 sm:grid-cols-2">
          {CLIENT_INPUTS_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-ctl border border-line bg-cream-pure p-4 text-[0.92rem] text-ink"
            >
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-leaf" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/" className="btn-secondary">
            Customer assistance
          </Link>
          <Link href="/privacy/" className="btn-secondary">
            Privacy notice
          </Link>
        </div>
      </div>
    </section>
  );
}
