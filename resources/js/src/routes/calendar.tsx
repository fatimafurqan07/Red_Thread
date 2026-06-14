import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { Calendar as CalendarIcon } from "lucide-react";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Calendar — Detective Case Files" }, { name: "description", content: "Schedule and upcoming interviews." }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const days = Array.from({ length: 35 }, (_, i) => i - 2);
  const events: Record<number, string[]> = { 3: ["Lab review"], 7: ["Interview Whitaker"], 12: ["Court hearing"], 18: ["Stakeout"], 24: ["Forensic sweep"] };
  return (
    <AppLayout title="Calendar" subtitle="Investigation schedule">
      <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
        <div className="flex items-center gap-2 mb-4">
          <CalendarIcon className="h-5 w-5 text-gold" />
          <h2 className="text-lg font-semibold">June 2026</h2>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-muted-foreground mb-2">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <div key={d}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d) => (
            <div key={d} className={`min-h-[80px] rounded-lg border border-border p-2 text-left text-sm ${d < 1 || d > 30 ? "opacity-30" : "bg-background/40 hover:border-gold"}`}>
              <div className="font-bold">{d > 0 && d <= 30 ? d : ""}</div>
              {events[d]?.map((e) => (
                <div key={e} className="mt-1 rounded bg-gradient-gold text-gold-foreground text-[10px] px-1 py-0.5 truncate">{e}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
