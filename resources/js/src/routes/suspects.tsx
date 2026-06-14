import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { suspects } from "@/lib/mock-data";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/suspects")({
  head: () => ({
    meta: [
      { title: "Suspects — Detective Case Files" },
      { name: "description", content: "Profiles of all suspects across active investigations." },
    ],
  }),
  component: SuspectsPage,
});

function SuspectsPage() {
  return (
    <AppLayout title="Suspects" subtitle="Persons of interest across all cases">
      <div className="mb-5 flex justify-end">
        <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Plus className="h-4 w-4" /> Add Suspect
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {suspects.map((s) => (
          <Link key={s.id} to="/suspects/$id" params={{ id: s.id }}
            className="group overflow-hidden rounded-xl border border-border bg-card shadow-noir transition hover:border-gold hover:shadow-gold hover:-translate-y-0.5">
            <div className="relative h-48 overflow-hidden">
              <img src={s.image} alt={s.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/80 to-transparent p-3">
                <div className="text-lg font-bold">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.occupation} · Age {s.age}</div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-muted-foreground">Suspicion</span>
                <span className="font-bold text-destructive">{s.suspicion}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full" style={{ width: `${s.suspicion}%`, background: "linear-gradient(90deg, var(--warning), var(--destructive))" }} />
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {s.traits.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">{t}</span>
                ))}
              </div>
              <div className="mt-3 inline-flex rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-bold text-gold">{s.status}</div>
            </div>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
