# Ashritha Supermarket — Brand Website
Live Website : https://ashritha-supermarket-cd.vercel.app/

A fresh, modern, responsive **brand-elevating corporate website** for **Ashritha Supermarket** (part of Ashritha Group), built with Next.js App Router, strict TypeScript, and Tailwind CSS.

> **Scope note (Blueprint v2.0):** This is a static, frontend-only editorial website (`output: "export"`). It contains **no** e-commerce, product SKU catalogue, pricing, shopping cart, shopping list, checkout, lead/contact forms, backend APIs, browser `localStorage`, tracking, or analytics.

## Routes

- `/` — Brand hero, corporate introduction, six core departments preview, in-store experience pillars, static kitchen inspiration stories, featured sample stores preview, and customer assistance callout.
- `/departments/` — Editorial overview of the six core departments (Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, Home care).
- `/experience/` — Store environment pillars, draft quality & freshness standards, and editorial kitchen inspiration stories (tomato pappu, lemon rice, vegetable upma).
- `/stores/` — Informational store directory with fictional sample entries (`Demo Market A` and `Demo Market B`), search, area filtering, and empty search state.
- `/about/` — Corporate introduction, Ashritha Group identity, and client inputs checklist pending verification.
- `/contact/` — Informational customer assistance topics and visit guidance (no backend contact form).
- `/privacy/` — Draft privacy notice and static-site disclosures.
- Custom `404` page (`src/app/not-found.tsx`).

## Design Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| Leaf | `#14583F` | Brand, headings, and primary buttons |
| Cream | `#FFFAEF` | Main background surface |
| Mango | `#FFBF38` | Warm highlights and editorial accents |
| Tomato | `#B63824` | Subtle accents and reset states |
| Ink | `#192E25` | Body text and high-contrast labels |

Typography: **Nunito** (headings) and **DM Sans** (body, minimum 16px) with local system fallbacks.

## Getting Started

```bash
npm install
```

### Development

```bash
npm run dev
```

### Typecheck, Lint & Unit Tests

```bash
npm run typecheck
npm run lint
npm test
```

### Static Production Build & Preview

```bash
npm run build
npm start
```

The static site exports to `out/`.

### Browser Smoke Tests (Playwright)

```bash
npm run test:e2e
```

## Screenshots

Desktop (`1440×900`) and mobile (`390×844`) preview screenshots are saved in `docs/screenshots/`:

- `desktop-home.png`, `desktop-departments.png`, `desktop-experience.png`, `desktop-stores.png`
- `mobile-home.png`, `mobile-departments.png`, `mobile-experience.png`, `mobile-stores.png`
