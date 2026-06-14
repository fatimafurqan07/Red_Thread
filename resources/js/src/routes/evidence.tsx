import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { evidence } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence — Detective Case Files" },
      { name: "description", content: "All collected evidence across active investigations." },
    ],
  }),
  component: EvidencePage,
});

const types = ["All", "Weapon", "Document", "Object", "Video", "Sample", "Photo"] as const;

function EvidencePage() {
  const [t, setT] = useState<(typeof types)[number]>("All");
  const [q, setQ] = useState("");
  const items = evidence.filter((e) => (t === "All" || e.type === t) && (!q || e.title.toLowerCase().includes(q.toLowerCase())));

  return (
    <AppLayout title="Evidence" subtitle="Catalog of all collected items">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search evidence..."
            className="w-full rounded-lg border border-input bg-secondary py-2 pl-9 pr-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold" />
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Plus className="h-4 w-4" /> Add Evidence
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {types.map((x) => (
          <button key={x} onClick={() => setT(x)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${t === x ? "bg-gradient-gold text-gold-foreground shadow-gold" : "border border-border bg-secondary text-muted-foreground hover:text-foreground"}`}>
            {x}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((e) => (
          <div key={e.id} className="group overflow-hidden rounded-xl border border-border bg-card shadow-noir transition hover:border-gold hover:shadow-gold hover:-translate-y-1">
            <div className="aspect-square overflow-hidden">
              <img src={e.image} alt={e.title} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-110" />
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm truncate">{e.title}</span>
                <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-gold">{e.type}</span>
              </div>
              <div className="text-xs text-muted-foreground line-clamp-2">{e.description}</div>
              <div className="mt-2 text-[10px] text-muted-foreground">{e.collectedAt}</div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
