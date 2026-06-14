import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { timelineEvents } from "@/lib/mock-data";
import { Filter, Shield, Mic, Camera, AlertTriangle, FlaskConical } from "lucide-react";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Timeline — Detective Case Files" },
      { name: "description", content: "Chronological events for active investigations." },
    ],
  }),
  component: TimelinePage,
});

const iconFor = (t: string) =>
  t === "Security" ? Shield :
  t === "Statement" ? Mic :
  t === "Footage" ? Camera :
  t === "Discovery" ? AlertTriangle : FlaskConical;

function TimelinePage() {
  // group by date
  const grouped = timelineEvents.reduce<Record<string, typeof timelineEvents>>((acc, e) => {
    (acc[e.date] ??= []).push(e);
    return acc;
  }, {});

  return (
    <AppLayout title="Timeline" subtitle="Chronological reconstruction of events">
      <div className="mb-5 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">Case: <span className="text-gold font-semibold">The Black Inheritance</span></div>
        <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm hover:bg-accent">
          <Filter className="h-4 w-4" /> Filter
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-noir">
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date} className="mb-8 last:mb-0">
            <div className="mb-4 inline-block rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold text-gold-foreground">{date}</div>
            <ol className="relative border-l-2 border-border ml-3">
              {items.map((e) => {
                const Icon = iconFor(e.type);
                return (
                  <li key={e.id} className="mb-6 ml-6 last:mb-0">
                    <span className="absolute -left-[14px] grid h-7 w-7 place-items-center rounded-full bg-gradient-gold ring-4 ring-card text-gold-foreground">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-mono text-sm text-gold">{e.time}</span>
                      <span className="font-semibold">{e.title}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">({e.source})</div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
