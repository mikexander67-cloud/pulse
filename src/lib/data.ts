// Deterministic demo analytics data so the dashboard looks alive without a backend.

export const kpis = [
  { label: "MRR", value: "$48,210", delta: "+12.4%", trend: "up", spark: [22, 24, 23, 27, 29, 31, 34, 36, 40, 43, 46, 48] },
  { label: "Active users", value: "12,847", delta: "+8.1%", trend: "up", spark: [80, 82, 81, 85, 88, 90, 95, 98, 103, 110, 119, 128] },
  { label: "Churn", value: "2.3%", delta: "-0.4%", trend: "up", spark: [38, 36, 35, 34, 33, 31, 30, 29, 28, 26, 25, 23] },
  { label: "Avg. revenue / user", value: "$37.50", delta: "+3.2%", trend: "up", spark: [30, 31, 31, 32, 33, 33, 34, 35, 35, 36, 37, 38] },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const revenueSeries = months.map((m, i) => ({
  month: m,
  mrr: Math.round(22000 + i * 2300 + Math.sin(i) * 1400),
  expansion: Math.round(3000 + i * 480 + Math.cos(i) * 700),
}));

export const signupsSeries = months.map((m, i) => ({
  month: m,
  signups: Math.round(420 + i * 55 + Math.sin(i * 1.3) * 90),
  activated: Math.round(260 + i * 42 + Math.cos(i * 1.1) * 60),
}));

export const channelSplit = [
  { name: "Organic", value: 38, color: "#34d399" },
  { name: "Referral", value: 24, color: "#38bdf8" },
  { name: "Paid", value: 21, color: "#a78bfa" },
  { name: "Social", value: 17, color: "#fbbf24" },
];

export const retention = [
  // % retained by week, per signup cohort
  { cohort: "Week of Apr 1", w0: 100, w1: 64, w2: 52, w3: 47, w4: 44 },
  { cohort: "Week of Apr 8", w0: 100, w1: 68, w2: 55, w3: 49, w4: 46 },
  { cohort: "Week of Apr 15", w0: 100, w1: 71, w2: 58, w3: 53, w4: 50 },
  { cohort: "Week of Apr 22", w0: 100, w1: 73, w2: 61, w3: 55, w4: 52 },
  { cohort: "Week of Apr 29", w0: 100, w1: 76, w2: 64, w3: 58, w4: 0 },
];

export const funnel = [
  { step: "Visited", value: 18400, pct: 100 },
  { step: "Signed up", value: 5240, pct: 28 },
  { step: "Activated", value: 3110, pct: 17 },
  { step: "Subscribed", value: 1290, pct: 7 },
];

export type Customer = {
  name: string;
  email: string;
  plan: "Starter" | "Growth" | "Scale";
  mrr: number;
  status: "Active" | "Trialing" | "Past due";
  joined: string;
};

export const customers: Customer[] = [
  { name: "Acme Inc.", email: "ops@acme.io", plan: "Scale", mrr: 199, status: "Active", joined: "Mar 2, 2026" },
  { name: "Northwind", email: "team@northwind.co", plan: "Growth", mrr: 49, status: "Active", joined: "Mar 8, 2026" },
  { name: "Lumen Labs", email: "hi@lumen.dev", plan: "Growth", mrr: 49, status: "Trialing", joined: "Apr 1, 2026" },
  { name: "Cedar & Co", email: "billing@cedar.com", plan: "Scale", mrr: 199, status: "Active", joined: "Jan 19, 2026" },
  { name: "Orbit", email: "founders@orbit.app", plan: "Starter", mrr: 0, status: "Active", joined: "Apr 22, 2026" },
  { name: "Bloom", email: "kate@bloom.io", plan: "Growth", mrr: 49, status: "Past due", joined: "Feb 11, 2026" },
  { name: "Vertex", email: "ar@vertex.com", plan: "Growth", mrr: 49, status: "Active", joined: "Mar 30, 2026" },
  { name: "Harbor", email: "ops@harbor.so", plan: "Scale", mrr: 199, status: "Active", joined: "Dec 9, 2025" },
];
