# Pulse — Product Analytics Dashboard (SaaS)

Pulse turns product and revenue data into one clear dashboard — MRR, retention cohorts,
funnels, customers, and acquisition channels — so a team always knows the next move.

> Designed & built by **Michael Ojiemeke** with Claude Code. Next.js 16 · React 19 · TypeScript · Recharts · Tailwind v4.

**🔗 Live demo:** https://pulse-two-rosy-89.vercel.app
**💻 Source:** https://github.com/mikexander67-cloud/pulse

---

## Why this project exists

A polished analytics dashboard is the screen *every* SaaS eventually needs — and one of the most
common things clients ask for. Pulse is a portfolio build that shows I can design and ship a
data-dense, genuinely good-looking dashboard: real charts, sensible information hierarchy, and a
dark UI that stays readable.

## Features

- **Overview** — KPI cards with sparklines, an MRR vs. expansion area chart, a signups/activation
  bar chart, and an acquisition-channel donut.
- **Customers** — searchable table with plan, MRR, and status badges.
- **Reports** — a weekly **retention cohort heatmap** and an **activation funnel** visualization.
- **Settings** — workspace, plan, and a copy-ready tracking snippet.
- **Marketing site** — hero with a live dashboard preview, features, pricing, and CTA.
- **Auth screens** — sign in / sign up.

## Tech stack

| Layer     | Choice                                   |
|-----------|------------------------------------------|
| Framework | Next.js 16 (App Router, RSC)             |
| Charts    | Recharts (area, bar, donut, sparkline)   |
| Language  | TypeScript (strict)                      |
| UI        | Tailwind CSS v4, custom dark design system |
| Deploy    | Vercel (zero-config)                     |

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

No backend or API key required — the dashboard is driven by a typed, deterministic demo dataset
in `src/lib/data.ts`, so it always renders a realistic, populated product.

## Project structure

```
src/
├── app/
│   ├── page.tsx                 # marketing site
│   ├── login / signup           # auth screens
│   └── dashboard/
│       ├── page.tsx             # overview (charts + KPIs)
│       ├── customers/           # data table
│       ├── reports/             # retention heatmap + funnel
│       └── settings/
├── components/
│   ├── charts.tsx               # Recharts (client) components
│   ├── app-sidebar.tsx
│   └── site-chrome.tsx, icons.tsx, auth-card.tsx
└── lib/
    ├── data.ts                  # typed demo analytics dataset
    └── site.ts
```

## Deploy

Standard Next.js → deploys to Vercel in ~2 minutes. See [DEPLOY.md](DEPLOY.md).

---

© Pulse — a demo SaaS product by Michael Ojiemeke. Customer names shown are illustrative.
