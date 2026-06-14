import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { FileText, FileSearch, Users, Clock, FileBarChart, Download } from "lucide-react";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — Detective Case Files" }, { name: "description", content: "Generate case, evidence, suspect, and timeline reports." }] }),
  component: ReportsPage,
});

const reports = [
  { icon: FileText, title: "Case Summary", desc: "Complete investigation report", count: "Generate a summary" },
  { icon: FileSearch, title: "Evidence Report", desc: "All collected evidence", count: "26 items" },
  { icon: Users, title: "Suspect Report", desc: "All identified suspects", count: "8 suspects" },
  { icon: Clock, title: "Timeline Report", desc: "Chronological export", count: "Export timeline" },
  { icon: FileBarChart, title: "Custom Report", desc: "Build your own", count: "Create new report" },
];

function ReportsPage() {
  return (
    <AppLayout title="Reports" subtitle="Generate and export investigation documents">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {reports.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.title} className="group rounded-xl border border-border bg-card p-5 shadow-noir transition hover:border-gold hover:-translate-y-1 hover:shadow-gold">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-gold text-gold-foreground shadow-gold mb-3">
                <Icon className="h-6 w-6" />
              </div>
              <div className="font-bold">{r.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{r.desc}</div>
              <div className="mt-3 text-[11px] text-gold">{r.count}</div>
              <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-secondary py-2 text-xs hover:bg-accent">
                <Download className="h-3.5 w-3.5" /> Export PDF
              </button>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}
