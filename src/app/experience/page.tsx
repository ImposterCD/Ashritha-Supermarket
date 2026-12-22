import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, MapPin } from "lucide-react";
import {
  EXPERIENCE_HERO,
  EXPERIENCE_PILLARS,
  KITCHEN_STORIES,
  QUALITY_STANDARDS_DRAFT,
} from "@/data/experience";

export const metadata: Metadata = {
  title: "In-Store Experience",
  description:
    "Explore Ashritha Supermarket's calm aisles, customer-first pillars, placeholder quality standards, and everyday kitchen inspiration stories.",
};

export default function ExperiencePage() {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      {/* Intro hero */}
      <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-2">{EXPERIENCE_HERO.eyebrow}</p>
          <h1 className="font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.75rem]">
            {EXPERIENCE_HERO.heading}
          </h1>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-muted">
            {EXPERIENCE_HERO.description}
          </p>
          <div className="mt-7">
            <Link href="/stores/" className="btn-primary">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Plan your store visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-cream-soft shadow-subtle lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src={EXPERIENCE_HERO.imageSrc}
              alt={EXPERIENCE_HERO.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Brand Pillars */}
      <div className="mb-16">
        <h2 className="mb-6 font-heading text-[1.85rem] font-extrabold text-leaf">
          Store environment pillars
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-card border border-line bg-cream-pure p-6 shadow-card"
            >
              <span className="font-heading text-[0.76rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
                Pillar {pillar.number}
              </span>
              <h3 className="mt-1 mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
                {pillar.title}
              </h3>
              <p className="flex-1 text-[0.94rem] leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
              <p className="mt-4 border-t border-line pt-3 text-[0.76rem] text-ink-muted/85">
                {pillar.statusNote}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Quality & Freshness Standards (Draft placeholder) */}
      <div className="mb-16 rounded-[1.75rem] border border-line bg-cream-soft p-7 sm:p-10">
        <div className="mb-6 max-w-3xl">
          <p className="eyebrow mb-2">{QUALITY_STANDARDS_DRAFT.eyebrow}</p>
          <h2 className="font-heading text-[1.85rem] font-extrabold text-leaf">
            {QUALITY_STANDARDS_DRAFT.heading}
          </h2>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mango-soft px-3 py-1 font-heading text-[0.76rem] font-extrabold text-ink">
            <Info className="h-3.5 w-3.5 text-mango-deep" aria-hidden="true" />
            {QUALITY_STANDARDS_DRAFT.draftLabel}
          </p>
          <div className="mt-4 space-y-3 text-[0.96rem] leading-relaxed text-ink-muted">
            {QUALITY_STANDARDS_DRAFT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {QUALITY_STANDARDS_DRAFT.focusAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-card border border-line bg-cream-pure p-5"
            >
              <h3 className="mb-1.5 font-heading text-[1.08rem] font-extrabold text-leaf">
                {area.title}
              </h3>
              <p className="text-[0.88rem] leading-relaxed text-ink-muted">{area.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Static Editorial Kitchen Stories */}
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Everyday kitchen inspiration</p>
        <h2 className="font-heading text-[1.85rem] font-extrabold text-leaf">
          Editorial food stories
        </h2>
        <p className="mt-2 text-[0.96rem] text-ink-muted">
          Celebrating familiar household meals connected to our core departments — presented purely
          as editorial reading with no checklists, quantities, or prices.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {KITCHEN_STORIES.map((story) => (
          <article
            key={story.id}
            className="flex flex-col overflow-hidden rounded-card border border-line bg-cream-pure shadow-card"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-cream-soft">
              <img
                src={story.imageSrc}
                alt={story.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[0.76rem] font-bold uppercase tracking-wider text-mango-deep">
                {story.subtitle}
              </p>
              <h3 className="mt-1 mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
                {story.title}
              </h3>
              <p className="mb-4 flex-1 text-[0.92rem] leading-relaxed text-ink-muted">
                {story.story}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {story.departmentConnections.map((dept) => (
                  <span
                    key={dept}
                    className="rounded-full bg-leaf-tint px-3 py-1 text-[0.76rem] font-bold text-leaf"
                  >
                    {dept}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
