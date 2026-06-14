import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { notes } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Notes — Detective Case Files" },
      { name: "description", content: "Your private investigator's notebook." },
    ],
  }),
  component: NotesPage,
});

const cats = ["All", "Plan", "Interview", "Evidence", "Clue", "Background"] as const;

function NotesPage() {
  const [c, setC] = useState<(typeof cats)[number]>("All");
  const [q, setQ] = useState("");
  const items = notes.filter((n) => (c === "All" || n.category === c) && (!q || n.title.toLowerCase().includes(q.toLowerCase())));

  return (
    <AppLayout title="Notes" subtitle="Your private investigator's notebook">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes..."
            className="w-full rounded-lg border border-input bg-secondary py-2 pl-9 pr-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold" />
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Plus className="h-4 w-4" /> New Note
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {cats.map((x) => (
          <button key={x} onClick={() => setC(x)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${c === x ? "bg-gradient-gold text-gold-foreground shadow-gold" : "border border-border bg-secondary text-muted-foreground hover:text-foreground"}`}>
            {x}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((n) => (
          <article key={n.id} className="rounded-xl border-l-4 border-gold bg-card p-5 shadow-noir transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="rounded bg-secondary px-2 py-0.5 uppercase tracking-wider text-gold text-[10px]">{n.category}</span>
              <span className="text-muted-foreground">{n.date}</span>
            </div>
            <h3 className="font-bold mb-1">{n.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{n.body}</p>
          </article>
        ))}
      </div>
    </AppLayout>
  );
}
