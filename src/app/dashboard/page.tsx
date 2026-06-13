import { RevenueChart, SignupsChart, ChannelDonut, MiniSpark } from "@/components/charts";
import { Arrow } from "@/components/icons";
import { kpis, channelSplit } from "@/lib/data";

export default function Overview() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-muted">Your growth at a glance · updated just now</p>
        </div>
        <button className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition hover:bg-brand-600">
          Share report
        </button>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted">{k.label}</p>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
                <Arrow className="h-3 w-3" /> {k.delta}
              </span>
            </div>
            <p className="mt-1.5 text-2xl font-semibold tracking-tight">{k.value}</p>
            <div className="mt-2 -mx-1">
              <MiniSpark data={k.spark} />
            </div>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Recurring revenue</h2>
            <p className="text-sm text-muted">MRR vs. expansion revenue</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /> MRR</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> Expansion</span>
          </div>
        </div>
        <div className="mt-4">
          <RevenueChart />
        </div>
      </div>

      {/* Two-up */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Signups &amp; activation</h2>
          <p className="text-sm text-muted">New signups vs. activated users per month</p>
          <div className="mt-4">
            <SignupsChart />
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Acquisition channels</h2>
          <p className="text-sm text-muted">Share of new users</p>
          <div className="mt-4">
            <ChannelDonut />
          </div>
          <ul className="mt-2 space-y-1.5">
            {channelSplit.map((c) => (
              <li key={c.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} /> {c.name}
                </span>
                <span className="font-medium">{c.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
