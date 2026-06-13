export const site = {
  name: "Pulse",
  tagline: "Product analytics, finally clear",
  description:
    "Pulse turns your product and revenue data into one clear dashboard — so the next move is obvious.",
  author: "Michael Ojiemeke",
  year: new Date().getFullYear(),
};

export const features = [
  { title: "Revenue at a glance", body: "MRR, ARR, expansion, and churn on one screen — no spreadsheet gymnastics.", icon: "trend" },
  { title: "Cohort retention", body: "See exactly which week new users drop off, and whether your fixes moved the curve.", icon: "grid" },
  { title: "Live funnels", body: "Track signup → activation → paid and find the step quietly leaking growth.", icon: "funnel" },
  { title: "Custom segments", body: "Slice every metric by plan, channel, or country with one click.", icon: "filter" },
  { title: "Alerts that matter", body: "Get pinged when churn spikes or a key metric breaks its trend — not for noise.", icon: "bell" },
  { title: "Shareable reports", body: "Send a board-ready snapshot in two clicks. No export, no PowerPoint.", icon: "share" },
];

export const plans = [
  { name: "Starter", price: "$0", period: "/mo", blurb: "For early-stage products finding fit.", cta: "Start free", featured: false,
    perks: ["Up to 1k tracked users", "Core revenue metrics", "7-day history", "1 teammate"] },
  { name: "Growth", price: "$49", period: "/mo", blurb: "For teams scaling past product-market fit.", cta: "Start 14-day trial", featured: true,
    perks: ["Up to 50k tracked users", "Cohorts, funnels & segments", "Unlimited history", "Alerts & shared reports", "Up to 10 teammates"] },
  { name: "Scale", price: "$199", period: "/mo", blurb: "For companies that run on data.", cta: "Talk to sales", featured: false,
    perks: ["Unlimited tracked users", "SSO & audit log", "API & warehouse sync", "Custom metrics", "Dedicated support"] },
];
