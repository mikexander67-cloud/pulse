import { retention, funnel } from "@/lib/data";

export default function ReportsPage() {
  const weeks = ["w0", "w1", "w2", "w3", "w4"] as const;
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
      <p className="mt-1 text-sm text-muted">Retention cohorts and your activation funnel.</p>

      {/* Retention heatmap */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Weekly retention by cohort</h2>
        <p className="text-sm text-muted">% of each signup cohort still active after N weeks</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-1 text-sm">
            <thead>
              <tr className="text-xs text-muted">
                <th className="px-3 py-2 text-left font-medium">Cohort</th>
                {weeks.map((w, i) => (
                  <th key={w} className="px-3 py-2 text-center font-medium">Week {i}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {retention.map((row) => (
                <tr key={row.cohort}>
                  <td className="px-3 py-2 text-muted">{row.cohort}</td>
                  {weeks.map((w) => {
                    const v = row[w];
                    return (
                      <td key={w} className="px-1 py-1">
                        <div
                          className={`flex h-9 items-center justify-center rounded-md text-xs font-medium ${v === 0 ? "bg-surface text-muted/40" : ""}`}
                          style={
                            v === 0
                              ? undefined
                              : {
                                  background: `rgba(52, 211, 153, ${Math.max(0.1, v / 100)})`,
                                  color: v > 55 ? "#04130d" : "#e9eaf2",
                                }
                          }
                        >
                          {v === 0 ? "—" : `${v}%`}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Funnel */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Activation funnel</h2>
        <p className="text-sm text-muted">Last 30 days · visitor → paying subscriber</p>
        <div className="mt-5 space-y-3">
          {funnel.map((f, i) => (
            <div key={f.step}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">{f.step}</span>
                <span className="text-muted">
                  {f.value.toLocaleString()} · <span className="text-foreground">{f.pct}%</span>
                </span>
              </div>
              <div className="h-9 overflow-hidden rounded-lg bg-surface">
                <div
                  className="flex h-full items-center rounded-lg bg-gradient-to-r from-brand to-accent px-3 text-xs font-semibold text-brand-foreground"
                  style={{ width: `${f.pct}%` }}
                >
                  {i > 0 && <span>{Math.round((f.value / funnel[i - 1].value) * 100)}% of prev</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
