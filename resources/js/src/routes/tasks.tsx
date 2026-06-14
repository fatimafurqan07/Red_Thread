import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { tasks, cases } from "@/lib/mock-data";
import { useState } from "react";
import { Check, Plus } from "lucide-react";

export const Route = createFileRoute("/tasks")({
  head: () => ({ meta: [{ title: "Tasks — Detective Case Files" }, { name: "description", content: "All open and completed investigation tasks." }] }),
  component: TasksPage,
});

function TasksPage() {
  const [items, setItems] = useState(tasks);
  const toggle = (id: string) => setItems((arr) => arr.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <AppLayout title="Tasks" subtitle="Every action on the way to the truth">
      <div className="mb-4 flex justify-end">
        <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Plus className="h-4 w-4" /> New Task
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-noir overflow-hidden">
        <ul className="divide-y divide-border">
          {items.map((t) => {
            const c = cases.find((x) => x.id === t.caseId);
            return (
              <li key={t.id} className="flex items-center gap-4 p-4 hover:bg-secondary/40">
                <button onClick={() => toggle(t.id)}
                  className={`grid h-6 w-6 place-items-center rounded border transition ${t.done ? "border-success bg-success/20 text-success" : "border-border hover:border-gold"}`}>
                  {t.done && <Check className="h-4 w-4" />}
                </button>
                <div className="flex-1">
                  <div className={`text-sm ${t.done ? "line-through text-muted-foreground" : ""}`}>{t.title}</div>
                  <div className="text-xs text-muted-foreground">{c?.title}</div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${t.done ? "bg-success/20 text-success" : "bg-gold/10 text-gold"}`}>
                  {t.done ? "DONE" : "PENDING"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </AppLayout>
  );
}
