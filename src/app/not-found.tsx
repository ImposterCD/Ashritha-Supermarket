import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="eyebrow mb-3 justify-center">Error 404</p>
      <h1 className="font-heading text-[2.4rem] font-black leading-tight text-leaf sm:text-[3rem]">
        Page not found
      </h1>
      <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to the
        Ashritha Supermarket homepage or browse our store directory.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link href="/stores/" className="btn-secondary">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Find a Store
        </Link>
      </div>
    </section>
  );
}
