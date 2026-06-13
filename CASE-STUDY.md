# Case Study — Pulse: a Product Analytics Dashboard

**Role:** Product design & full-stack development
**Built with:** Claude Code · Next.js 16 · React 19 · TypeScript · Recharts · Tailwind v4
**Type:** Demo SaaS product (built to production standard)
**Live demo:** https://pulse-two-rosy-89.vercel.app · **Source:** https://github.com/mikexander67-cloud/pulse

---

## The problem this product solves

Founders and product teams drown in numbers spread across Stripe, their database, and three
different spreadsheets. By the time someone assembles the picture, it's a week old. Teams need a
**single screen** that answers: *Are we growing? Who's churning? Where do users drop off?*

**Pulse** is that screen — revenue, retention, funnels, and customers in one fast, readable
dashboard.

> Built as a portfolio product to demonstrate data-heavy UI work — the dashboard practically
> every SaaS needs, and one of the most requested client deliverables.

## What I built

- **Overview** — KPI cards with inline sparklines; an MRR-vs-expansion area chart; a
  signups/activation bar chart; and an acquisition-channel donut with a legend.
- **Customers** — a searchable accounts table with plan, MRR, and color-coded status badges.
- **Reports** — a **weekly retention cohort heatmap** (intensity-shaded cells) and an
  **activation funnel** showing step-to-step conversion.
- **Settings** — workspace config, plan, and an embeddable tracking snippet.
- **Marketing site + auth** — hero with a live dashboard preview, features, pricing, sign in/up.

## Design decisions worth noting

- **Dark, data-first UI.** A custom dark design system (tokens for surfaces, borders, brand,
  and semantic colors) keeps dense data readable and looks premium — deliberately different from
  my Quill build to show range.
- **Real charts, not screenshots.** Everything is rendered live with Recharts from a single typed
  dataset (`src/lib/data.ts`), so the product feels real and the code shows I can wire a charting
  library cleanly (client/server boundaries, responsive containers, custom tooltips).
- **Typed demo data layer.** Swapping the demo dataset for a real API/warehouse is a single,
  well-isolated change — exactly how I'd structure it for a paying client's MVP.

## How Claude Code accelerated the build

I used Claude Code to generate the design-system tokens, the chart components, and each dashboard
screen against a shared structure — keeping the whole app visually consistent and fully typed,
and getting from empty repo to a deployable, good-looking analytics product fast.

## The outcome

A polished, **deployable** analytics dashboard that looks and behaves like a real SaaS product,
with a clean, typed, extensible codebase and a clear path to wiring in live data.

## What this demonstrates for clients

If you need a dashboard, admin panel, or analytics view built — or an existing one made to
actually look good and load fast — Pulse shows I can deliver dense, attractive, production-ready
data UI.

---

*Pulse is a demonstration product designed and built by Michael Ojiemeke. Metrics and customer
names shown are illustrative sample data, not real figures.*
