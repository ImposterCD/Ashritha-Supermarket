import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_METADATA } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Draft privacy notice explaining that the Ashritha Supermarket website is static, informational, and collects no personal data.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="eyebrow mb-2">Privacy notice</p>
      <h1 className="mb-4 font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.6rem]">
        Privacy & static-site disclosure
      </h1>

      <div className="mb-8 flex items-start gap-2.5 rounded-card border border-mango/50 bg-mango-soft p-4 text-[0.9rem] text-ink">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-mango-deep" aria-hidden="true" />
        <p>
          <strong>Draft notice:</strong> An approved corporate privacy policy will replace this
          placeholder disclosure before live publication.
        </p>
      </div>

      <div className="space-y-5 rounded-card border border-line bg-cream-pure p-7 text-[0.98rem] leading-relaxed text-ink-muted shadow-card">
        <section>
          <h2 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
            Informational and static website
          </h2>
          <p>
            The <strong className="text-ink">{SITE_METADATA.brandName}</strong> website (
            {SITE_METADATA.groupIdentity}) is a static, frontend-only corporate brand website
            created to share editorial brand information, department overviews, and sample store
            directory entries.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
            No personal data collection
          </h2>
          <p>
            This website does not include account registration, login, lead-submission forms,
            checkout flows, or backend APIs. No personal information is collected, stored, or
            transmitted by this site.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
            No local storage, tracking, or analytics
          </h2>
          <p>
            No shopping-list state, browser <code>localStorage</code> persistence, advertising
            cookies, third-party trackers, or analytics scripts are used on this website. Store
            directory search and area filtering run temporarily in memory inside your browser and
            reset on page refresh.
          </p>
        </section>
      </div>
    </section>
  );
}
