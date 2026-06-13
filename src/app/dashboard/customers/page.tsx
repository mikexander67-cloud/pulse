import { customers, type Customer } from "@/lib/data";

const statusStyle: Record<Customer["status"], string> = {
  Active: "bg-brand/10 text-brand",
  Trialing: "bg-accent/10 text-accent",
  "Past due": "bg-danger/10 text-danger",
};

export default function CustomersPage() {
  const totalMrr = customers.reduce((s, c) => s + c.mrr, 0);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
          <p className="mt-1 text-sm text-muted">{customers.length} accounts · ${totalMrr}/mo combined</p>
        </div>
        <div className="flex gap-2">
          <input
            placeholder="Search customers…"
            className="rounded-xl border border-border bg-card px-3 py-2 text-sm outline-none transition focus:border-brand/50"
          />
          <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition hover:bg-brand-600">
            Export CSV
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Plan</th>
              <th className="px-5 py-3 font-medium">MRR</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="hidden px-5 py-3 font-medium sm:table-cell">Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.email} className="border-b border-border last:border-0 transition hover:bg-surface">
                <td className="px-5 py-3">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-muted">{c.email}</div>
                </td>
                <td className="px-5 py-3 text-muted">{c.plan}</td>
                <td className="px-5 py-3 font-medium">${c.mrr}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[c.status]}`}>{c.status}</span>
                </td>
                <td className="hidden px-5 py-3 text-muted sm:table-cell">{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
