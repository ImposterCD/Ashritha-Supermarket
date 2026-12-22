import React from "react";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ inverted = false, compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ${
          inverted ? "bg-mango text-leaf-dark" : "bg-leaf text-cream"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M16 5C10.5 5 6.5 9.5 6.5 15.2C6.5 20.5 10.6 24.5 16 26.5C21.4 24.5 25.5 20.5 25.5 15.2C25.5 9.5 21.5 5 16 5Z"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path
            d="M9.5 18.5C11.5 11.5 17 8.5 22.5 8.5C21.5 15 17.5 20.5 11 22.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 23.5L17 15.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.15rem] font-extrabold tracking-tight ${
            inverted ? "text-cream" : "text-leaf"
          }`}
        >
          Ashritha
        </span>
        {!compact && (
          <span
            className={`text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${
              inverted ? "text-mango" : "text-ink-muted"
            }`}
          >
            Supermarket
          </span>
        )}
      </span>
    </span>
  );
}
