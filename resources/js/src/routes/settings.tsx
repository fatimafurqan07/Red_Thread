import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — Detective Case Files" }, { name: "description", content: "Account, notifications, and preferences." }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppLayout title="Settings" subtitle="Tune the department to your taste">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Profile">
          <Field label="Display Name" defaultValue="Detective Alex" />
          <Field label="Badge Number" defaultValue="DET-2147" />
          <Field label="Email" defaultValue="alex@dept.gov" />
        </Card>
        <Card title="Notifications">
          <Toggle label="New evidence uploads" defaultChecked />
          <Toggle label="Suspect interview reminders" defaultChecked />
          <Toggle label="Lab report ready alerts" defaultChecked />
          <Toggle label="Weekly case summary" />
        </Card>
        <Card title="Appearance">
          <Toggle label="High-contrast noir theme" defaultChecked />
          <Toggle label="Reduced motion" />
        </Card>
        <Card title="Security">
          <Field label="Two-factor authentication" defaultValue="Enabled" />
          <button className="mt-2 rounded-lg bg-destructive px-3 py-2 text-sm text-destructive-foreground">Sign out of all sessions</button>
        </Card>
      </div>
    </AppLayout>
  );
}

function Card({ title, children }: any) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
      <h3 className="font-bold mb-4">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Field({ label, defaultValue }: any) {
  return (
    <div>
      <label className="block text-xs text-muted-foreground mb-1">{label}</label>
      <input defaultValue={defaultValue} className="w-full rounded-lg border border-input bg-secondary py-2 px-3 text-sm outline-none focus:border-gold" />
    </div>
  );
}
function Toggle({ label, defaultChecked }: any) {
  return (
    <label className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <input type="checkbox" defaultChecked={defaultChecked} className="accent-[--gold]" />
    </label>
  );
}
