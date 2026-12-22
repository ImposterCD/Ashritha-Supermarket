import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CORE_DEPARTMENTS } from "@/data/departments";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Editorial overview of Ashritha Supermarket's six core grocery departments: Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.",
};

export default function DepartmentsPage() {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow mb-2">Six core departments</p>
        <h1 className="font-heading text-[2.2rem] font-black leading-tight text-leaf sm:text-[2.75rem]">
          Core grocery departments
        </h1>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-muted">
          Explore the six everyday departments that shape an Ashritha Supermarket visit. This
          editorial overview highlights store breadth only — no online catalogue, SKUs, pricing, or
          ordering features are included.
        </p>
      </div>

      <div className="space-y-8">
        {CORE_DEPARTMENTS.map((dept, index) => (
          <article
            key={dept.id}
            id={dept.id}
            className="scroll-mt-28 grid overflow-hidden rounded-[1.5rem] border border-line bg-cream-pure shadow-card lg:grid-cols-12"
          >
            <div
              className={`aspect-[16/10] bg-cream-soft lg:col-span-5 lg:aspect-auto ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <img
                src={dept.imageSrc}
                alt={dept.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <span className="mb-2 font-heading text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-mango-deep">
                Department {dept.number}
              </span>
              <h2 className="mb-3 font-heading text-[1.85rem] font-extrabold text-leaf">
                {dept.name}
              </h2>
              <p className="mb-5 text-[1rem] leading-relaxed text-ink-muted">
                {dept.editorialDescription}
              </p>

              <ul className="mb-7 flex flex-wrap gap-2">
                {dept.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full bg-leaf-tint px-3.5 py-1.5 text-[0.84rem] font-semibold text-leaf-dark"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>

              <div>
                <Link href="/stores/" className="btn-secondary">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Locate a physical store
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
