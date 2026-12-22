import Link from "next/link";
import { ArrowRight, Compass, Info, Leaf, MapPin, Store } from "lucide-react";
import {
  ASSISTANCE_CALLOUT,
  BRAND_INTRO,
  HERO_CONTENT,
  SITE_METADATA,
} from "@/data/site";
import { CORE_DEPARTMENTS } from "@/data/departments";
import { EXPERIENCE_PILLARS, KITCHEN_STORIES } from "@/data/experience";
import { SAMPLE_STORES } from "@/data/stores";

export default function HomePage() {
  return (
    <>
      {/* 1. Brand-first Corporate Hero */}
      <section className="border-b border-line bg-cream-soft">
        <div className="mx-auto grid max-w-site items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <span className="eyebrow mb-4 rounded-full border border-leaf/20 bg-cream-pure px-3.5 py-1.5">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_METADATA.groupIdentity}
            </span>

            <h1 className="font-heading text-[2.3rem] font-black leading-[1.08] tracking-tight text-leaf sm:text-[3.1rem] lg:text-[3.45rem]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-muted sm:text-[1.12rem]">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href={HERO_CONTENT.primaryCta.href} className="btn-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {HERO_CONTENT.primaryCta.label}
              </Link>
              <Link href={HERO_CONTENT.secondaryCta.href} className="btn-secondary">
                {HERO_CONTENT.secondaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-cream-pure shadow-subtle">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={HERO_CONTENT.imageSrc}
                  alt={HERO_CONTENT.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Corporate Introduction & Ashritha Group Identity */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-2">{BRAND_INTRO.eyebrow}</p>
            <h2 className="font-heading text-[2rem] font-extrabold leading-tight text-leaf sm:text-[2.3rem]">
              {BRAND_INTRO.heading}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-muted">{BRAND_INTRO.body}</p>
            <div className="mt-6">
              <Link
                href="/about/"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.95rem] font-extrabold text-leaf hover:underline"
              >
                About Ashritha Supermarket
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {BRAND_INTRO.highlights.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-card border border-line bg-cream-pure p-5 shadow-card"
              >
                <span className="mb-3 inline-flex font-heading text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
                  0{idx + 1}
                </span>
                <h3 className="mb-2 font-heading text-[1.1rem] font-extrabold text-leaf">
                  {item.title}
                </h3>
                <p className="text-[0.9rem] leading-relaxed text-ink-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Departments Preview */}
      <section className="border-y border-line bg-cream-soft/65 py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-2">Six core departments</p>
              <h2 className="font-heading text-[2rem] font-extrabold leading-tight text-leaf sm:text-[2.3rem]">
                Everyday essentials under one calm roof
              </h2>
            </div>
            <Link
              href="/departments/"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.94rem] font-extrabold text-leaf hover:underline"
            >
              View all departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_DEPARTMENTS.map((dept) => (
              <Link
                key={dept.id}
                href={`/departments/#${dept.id}`}
                className="group flex flex-col overflow-hidden rounded-card border border-line bg-cream-pure shadow-card transition-colors duration-200 hover:border-leaf/40"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-cream-soft">
                  <img
                    src={dept.imageSrc}
                    alt={dept.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-heading text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
                      Department {dept.number}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-leaf transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-1.5 font-heading text-[1.25rem] font-extrabold text-leaf">
                    {dept.name}
                  </h3>
                  <p className="text-[0.92rem] leading-relaxed text-ink-muted">
                    {dept.shortSummary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. In-Store Experience Pillars */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">In-store experience</p>
            <h2 className="font-heading text-[2rem] font-extrabold leading-tight text-leaf sm:text-[2.3rem]">
              Calm aisles, warm welcome, everyday care
            </h2>
          </div>
          <Link
            href="/experience/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.94rem] font-extrabold text-leaf hover:underline"
          >
            Explore experience
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-card border border-line bg-cream-pure p-6 shadow-card"
            >
              <span className="mb-2 font-heading text-[0.76rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
                Pillar {pillar.number}
              </span>
              <h3 className="mb-2 font-heading text-[1.25rem] font-extrabold text-leaf">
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
      </section>

      {/* 5. Static Editorial Kitchen Inspiration */}
      <section className="border-y border-line bg-cream-soft/70 py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-2">Kitchen inspiration</p>
            <h2 className="font-heading text-[2rem] font-extrabold leading-tight text-leaf sm:text-[2.3rem]">
              Everyday dishes that inspire our aisles
            </h2>
            <p className="mt-2 text-[0.98rem] text-ink-muted">
              Editorial notes celebrating familiar home-cooked classics — no checklists, quantities,
              or shopping tools.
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
        </div>
      </section>

      {/* 6. Featured Sample Stores Preview */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Store directory preview</p>
            <h2 className="font-heading text-[2rem] font-extrabold leading-tight text-leaf sm:text-[2.3rem]">
              Featured sample locations
            </h2>
            <p className="mt-2 text-[0.96rem] text-ink-muted">
              Fictional sample entries shown for presentation until verified client store details
              are supplied.
            </p>
          </div>
          <Link
            href="/stores/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[0.94rem] font-extrabold text-leaf hover:underline"
          >
            Search store directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SAMPLE_STORES.map((store) => (
            <article
              key={store.id}
              className="flex flex-col rounded-card border border-line bg-cream-pure p-6 shadow-card"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-tint px-3 py-1 font-heading text-[0.78rem] font-extrabold text-leaf">
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  {store.area}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-mango-soft px-3 py-1 font-heading text-[0.74rem] font-extrabold uppercase tracking-wider text-ink">
                  <Info className="h-3.5 w-3.5 text-mango-deep" aria-hidden="true" />
                  {store.sampleBadge}
                </span>
              </div>
              <h3 className="mb-2 font-heading text-[1.4rem] font-extrabold text-leaf">
                {store.name}
              </h3>
              <p className="mb-4 text-[0.94rem] leading-relaxed text-ink-muted">{store.summary}</p>
              <p className="mt-auto inline-flex items-center gap-2 text-[0.86rem] font-medium text-ink-muted">
                <Compass className="h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>{store.addressStatus}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Visit Us & Customer Assistance Callout */}
      <section className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] bg-leaf px-6 py-10 text-cream sm:px-10 md:flex md:items-center md:justify-between md:gap-8">
          <div className="max-w-xl">
            <p className="mb-2 font-heading text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-mango">
              {ASSISTANCE_CALLOUT.eyebrow}
            </p>
            <h2 className="font-heading text-[1.8rem] font-extrabold leading-tight text-cream sm:text-[2.1rem]">
              {ASSISTANCE_CALLOUT.heading}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-cream/85">
              {ASSISTANCE_CALLOUT.description}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
            <Link href={ASSISTANCE_CALLOUT.primaryCta.href} className="btn-mango">
              {ASSISTANCE_CALLOUT.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={ASSISTANCE_CALLOUT.secondaryCta.href}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-cream/35 px-6 py-3 font-heading text-[0.95rem] font-bold text-cream transition-colors hover:bg-cream/10"
            >
              {ASSISTANCE_CALLOUT.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
