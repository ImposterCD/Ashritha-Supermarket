import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, MapPin } from "lucide-react";
import { CONTACT_HELP_TOPICS } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Informational customer assistance and visit-guidance topics for Ashritha Supermarket. No backend contact or lead submission form is included.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow mb-2">Customer assistance</p>
        <h1 className="font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.75rem]">
          Visit guidance & store support
        </h1>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-muted">
          Use the informational topics below to navigate departments, store experience stories, and
          sample directory entries.
        </p>
      </div>

      {/* Informational-only notice */}
      <div className="mb-10 flex items-start gap-3 rounded-card border border-mango/50 bg-mango-soft p-5 text-[0.94rem] text-ink">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-mango-deep" aria-hidden="true" />
        <div>
          <p className="font-heading font-extrabold text-ink">
            Informational page only — verified contact details pending
          </p>
          <p className="mt-1 text-ink/90">
            This static website does not include a backend contact form, lead-submission workflow,
            or live chat. Verified customer assistance phone numbers, email addresses, and store
            directions links will be published here once supplied by Ashritha Supermarket.
          </p>
        </div>
      </div>

      {/* Help Topics grid */}
      <div className="mb-12 grid gap-5 md:grid-cols-2">
        {CONTACT_HELP_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className="flex flex-col rounded-card border border-line bg-cream-pure p-6 shadow-card"
          >
            <h2 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
              {topic.title}
            </h2>
            <p className="mb-5 flex-1 text-[0.94rem] leading-relaxed text-ink-muted">
              {topic.description}
            </p>
            <div>
              <Link
                href={topic.actionHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.92rem] font-extrabold text-leaf hover:underline"
              >
                {topic.actionLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-card bg-leaf p-7 text-cream sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-heading text-[1.45rem] font-extrabold text-cream">
            Looking for a neighbourhood store?
          </h2>
          <p className="mt-1 text-[0.94rem] text-cream/85">
            Search Demo Market A and Demo Market B in our sample store directory.
          </p>
        </div>
        <Link href="/stores/" className="btn-mango mt-4 shrink-0 sm:mt-0">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Open Store Directory
        </Link>
      </div>
    </section>
  );
}
