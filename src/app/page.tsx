import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { FeatureIcon, Check, Arrow } from "@/components/icons";
import { features, plans, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,white,transparent_75%)]" />
          <div className="absolute inset-0 bg-radial-brand" />
          <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 text-center sm:pt-28">
            <div className="animate-fade-up mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Now with cohort retention &amp; alerts
            </div>
            <h1 className="animate-fade-up mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Every metric that matters,{" "}
              <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">on one screen</span>
            </h1>
            <p className="animate-fade-up mx-auto mt-5 max-w-xl text-pretty text-lg text-muted">
              {site.description} Stop stitching together spreadsheets — Pulse gives your whole team a
              single source of truth for growth.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/dashboard" className="w-full rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition hover:bg-brand-600 sm:w-auto">
                Open the live dashboard →
              </Link>
              <a href="#features" className="w-full rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-surface sm:w-auto">
                See features
              </a>
            </div>
            <p className="animate-fade-up mt-3 text-xs text-muted">Live demo · No login required</p>

            {/* Dashboard preview mock */}
            <div className="animate-fade-up mx-auto mt-14 max-w-4xl">
              <div className="glow overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-danger/70" />
                  <span className="h-3 w-3 rounded-full bg-warn/70" />
                  <span className="h-3 w-3 rounded-full bg-brand/70" />
                  <span className="ml-3 text-xs text-muted">app.pulse.io / overview</span>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { l: "MRR", v: "$48.2k", d: "+12.4%" },
                      { l: "Users", v: "12,847", d: "+8.1%" },
                      { l: "Churn", v: "2.3%", d: "-0.4%" },
                      { l: "ARPU", v: "$37.50", d: "+3.2%" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-xl border border-border bg-elevated p-3 text-left">
                        <p className="text-[11px] text-muted">{s.l}</p>
                        <p className="mt-1 text-lg font-semibold">{s.v}</p>
                        <p className="inline-flex items-center gap-0.5 text-[11px] font-medium text-brand">
                          <Arrow className="h-3 w-3" /> {s.d}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex h-40 items-end gap-1.5 rounded-xl border border-border bg-elevated p-4">
                    {[40, 52, 47, 61, 55, 70, 66, 78, 84, 80, 92, 100].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/30 to-brand" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social proof */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-6 text-sm font-medium text-muted">
            <span className="text-xs uppercase tracking-widest">Trusted by data-driven teams</span>
            {["Acme", "Northwind", "Lumen", "Cedar", "Harbor"].map((b) => (
              <span key={b} className="text-foreground/60">{b}</span>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Built for teams that run on data</h2>
            <p className="mt-3 text-muted">From first signup to enterprise expansion — Pulse keeps everyone looking at the same numbers.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 transition hover:border-brand/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <FeatureIcon name={f.icon} />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Live in an afternoon</h2>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { n: "01", t: "Connect", d: "Drop in a snippet or sync your warehouse. Pulse starts collecting events immediately." },
                { n: "02", t: "Explore", d: "Revenue, retention, and funnels populate automatically — no dashboard-building required." },
                { n: "03", t: "Act", d: "Set alerts, share board-ready reports, and ship the change your data points to." },
              ].map((s) => (
                <div key={s.n} className="rounded-2xl border border-border bg-surface p-6">
                  <span className="font-mono text-sm font-semibold text-brand">{s.n}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pricing that scales with you</h2>
            <p className="mt-3 text-muted">Start free. Pay only when Pulse is driving real decisions.</p>
          </div>
          <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`relative rounded-2xl border p-7 ${p.featured ? "border-brand bg-surface glow" : "border-border bg-card"}`}>
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">Most popular</span>
                )}
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.blurb}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                  <span className="text-sm text-muted">{p.period}</span>
                </div>
                <Link href="/dashboard" className={`mt-5 block rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition ${p.featured ? "bg-brand text-brand-foreground hover:bg-brand-600" : "border border-border hover:bg-surface"}`}>
                  {p.cta}
                </Link>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-brand"><Check /></span>
                      <span className="text-muted">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-surface to-card px-8 py-16 text-center">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">See your growth clearly</h2>
              <p className="mx-auto mt-3 max-w-md text-muted">Open the live dashboard and explore real-looking analytics right now.</p>
              <Link href="/dashboard" className="mt-7 inline-block rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition hover:bg-brand-600">
                Open the Pulse dashboard →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
