# Solar Source — Rooftop Solar Energy Website (Phase 1 Frontend)

A complete, responsive, conversion-focused React + TypeScript + Tailwind CSS frontend application for **Solar Source**, an Indian rooftop solar energy brand.

> **Phase 1 Scope:** Strictly frontend-only. All forms, calculators, projects, testimonials, and statistics run on local state, centralized configuration, mock data, and placeholder API services with no backend, database, or real network submission.

---

## Quick Start

### Prerequisites
- **Node.js** v20+
- **npm** v10+

### Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Type Check

```bash
npm run build
```

This runs TypeScript (`tsc -b`) and builds the production bundle into `dist/`.

To run TypeScript type checking alone:

```bash
npm run typecheck
```

---

## Dependencies Used

| Package | Purpose |
| --- | --- |
| `react` & `react-dom` | UI component framework |
| `react-router-dom` | Client-side routing across all pages |
| `lucide-react` | Crisp vector iconography |
| `tailwindcss`, `postcss`, `autoprefixer` | Utility-first styling & custom brand theme |
| `vite` & `@vitejs/plugin-react` | Fast development server and bundling |
| `typescript` | Static type safety across data, services, and UI |

---

## Project Folder Structure

```text
src/
├── assets/
│   └── images/               # Local bundled solar photography & asset index
├── components/
│   ├── calculator/           # SolarSavingsCalculator & CalculatorResults
│   ├── common/               # Logo, SectionHeader, DemoBadge, Modals, BackToTop
│   ├── forms/                # ConsultationForm & ContactForm with validation
│   ├── layout/               # Sticky Navbar & multi-column Footer
│   ├── navigation/           # DesktopNav (with dropdowns) & MobileMenu drawer
│   ├── sections/             # All 11 homepage content sections
│   └── ui/                   # Reusable Button, Card, Badge, Input, Select, Modal
├── constants/
│   ├── navigation.ts         # Nav items, footer links, contact placeholders
│   ├── solarConfig.ts        # Centralized pricing, tariffs, & city solar presets
│   └── subsidyConfig.ts      # Configurable government subsidy reference info
├── data/
│   ├── faqs.ts               # FAQ accordion content
│   ├── features.ts           # Why Choose Solar Source feature items
│   ├── processSteps.ts       # 4-step installation timeline
│   ├── projects.ts           # Sample/demo projects (explicitly flagged)
│   ├── solutions.ts          # 6 solar service offerings
│   ├── stats.ts              # Illustrative demo statistics
│   └── testimonials.ts       # Sample/demo customer reviews
├── hooks/                    # useScrollPosition, useAnimatedCounter, useReducedMotion, useDocumentTitle
├── layouts/                  # MainLayout wrapping Navbar, main, Footer, QuoteModal
├── pages/                    # Home, About, Residential, Commercial, Projects, Contact, Privacy, Terms, 404
├── routes/                   # AppRoutes router configuration
├── services/
│   ├── apiConfig.ts          # API base URL & endpoint configuration
│   └── solarService.ts       # Placeholder async service functions
└── utils/
    ├── formatters.ts         # INR currency & Indian number formatting
    ├── scroll.ts             # Smooth anchor scroll helper
    ├── solarCalculator.ts    # Pure solar sizing, generation, cost, & payback math
    └── validation.ts         # Form validation & Indian mobile number checks
```

---

## Replacing Demo Content & Configuration

1. **Pricing & Solar Assumptions (`src/constants/solarConfig.ts`):**
   Update `SOLAR_CONFIG.costPerKwByProperty`, `CITY_SOLAR_PRESETS`, and `SOLAR_CONFIG.defaults`. No pricing is hardcoded in UI components.
2. **Government Subsidy Info (`src/constants/subsidyConfig.ts`):**
   Update `SUBSIDY_CONFIG` tiers, eligibility notes, and official links as policies evolve.
3. **Contact Placeholders (`src/constants/navigation.ts`):**
   Replace `[Business Address]`, `[Business Phone]`, and `[Business Email]` in `CONTACT_PLACEHOLDERS`, and connect real social profile URLs in `Footer.tsx`.
4. **Projects, Testimonials & Stats (`src/data/projects.ts`, `src/data/testimonials.ts`, `src/data/stats.ts`):**
   Replace the demo entries and remove the `DemoBadge` indicators once verified company data is ready.

---

## Future Backend Integration Guide

UI components never perform direct `fetch` calls or hardcode data-fetching logic; they communicate exclusively through `src/services/solarService.ts`:

- `submitConsultationEnquiry(payload)`
- `submitContactEnquiry(payload)`
- `getSolarEstimate(input)`
- `getProjects(category)`
- `getTestimonials()`
- `getFAQs()`
- `getSolutions()`
- `getTrustStats()`

To connect a real backend API later:

1. Set `VITE_API_BASE_URL` in your `.env` file and update `API_CONFIG.useMockData` in `src/services/apiConfig.ts`.
2. Replace the mock returns in `src/services/solarService.ts` with `fetch` / HTTP client calls against `API_CONFIG.endpoints`.
3. Keep the TypeScript interfaces in `src/types/index.ts` consistent so all pages and components work seamlessly without structural rewrites.
