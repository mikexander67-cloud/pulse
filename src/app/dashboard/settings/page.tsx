export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-sm text-muted">Manage your workspace, plan, and tracking.</p>

      <div className="mt-6 space-y-4">
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold">Workspace</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Workspace name" value="Acme Inc." />
            <Field label="Primary metric" value="MRR" />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Plan</h2>
              <p className="mt-1 text-sm text-muted">Growth — up to 50k tracked users.</p>
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand">Growth</span>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-semibold">Tracking snippet</h2>
          <p className="mt-1 text-sm text-muted">Paste this before &lt;/head&gt; to start collecting events.</p>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface p-4 text-xs text-muted">
{`<script
  src="https://cdn.pulse.io/p.js"
  data-workspace="acme-inc"
  defer
></script>`}
          </pre>
        </section>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        defaultValue={value}
        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-brand/50"
      />
    </label>
  );
}
