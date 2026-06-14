import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { suspects, evidence, cases } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/suspects/$id")({
  head: ({ params }) => {
    const s = suspects.find((x) => x.id === params.id);
    return { meta: [{ title: s ? `${s.name} — Suspect Profile` : "Suspect" }, { name: "description", content: s?.motive ?? "Suspect profile" }] };
  },
  loader: ({ params }) => {
    const s = suspects.find((x) => x.id === params.id);
    if (!s) throw notFound();
    return s;
  },
  component: SuspectDetail,
});

const TABS = ["Background", "Motive", "Alibi", "Connections", "Evidence Against"] as const;

function SuspectDetail() {
  const s = Route.useLoaderData();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Background");
  const c = cases.find((x) => x.id === s.caseId);
  const ev = evidence.filter((e) => e.caseId === s.caseId).slice(0, 4);

  return (
    <AppLayout title={s.name} subtitle={`${s.occupation} · ${s.status}`}>
      <Link to="/suspects" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Suspects
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-noir lg:col-span-1">
          <img src={s.image} alt={s.name} className="w-full rounded-lg object-cover aspect-[4/5]" />
          <div className="mt-4 space-y-2 text-sm">
            <Row label="Age">{s.age}</Row>
            <Row label="Occupation">{s.occupation}</Row>
            <Row label="Relationship">{s.relationship}</Row>
            <Row label="Status"><span className="text-gold font-semibold">{s.status}</span></Row>
            <Row label="Case">{c?.title}</Row>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Suspicion Meter</span>
              <span className="text-2xl font-bold text-destructive">{s.suspicion}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full" style={{ width: `${s.suspicion}%`, background: "linear-gradient(90deg, var(--warning), var(--destructive))" }} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1">
            {s.traits.map((t: string) => (
              <span key={t} className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[11px] text-gold">{t}</span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex flex-wrap gap-1 border-b border-border">
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition ${tab === t ? "border-gold text-gold" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {t}
              </button>
            ))}
          </div>

          <div className="pt-5 text-sm leading-relaxed text-foreground/90">
            {tab === "Background" && (
              <p>Born and raised in the city, {s.name} has spent the last 15 years as a {s.occupation.toLowerCase()}.
              Known for being {s.traits.join(", ").toLowerCase()}. Recent records show several confidential meetings near the time of the incident.</p>
            )}
            {tab === "Motive" && <p>{s.motive}</p>}
            {tab === "Alibi" && <p>{s.alibi}</p>}
            {tab === "Connections" && (
              <ul className="space-y-2">
                <li>· Co-owned business with the victim</li>
                <li>· Frequently visited the residence in the past month</li>
                <li>· Personal driver shared a witness statement</li>
              </ul>
            )}
            {tab === "Evidence Against" && (
              <div className="grid gap-3 md:grid-cols-2">
                {ev.map((e) => (
                  <div key={e.id} className="flex gap-3 rounded-lg border border-border bg-background/40 p-3">
                    <img src={e.image} alt={e.title} className="h-16 w-16 rounded object-cover" loading="lazy" />
                    <div>
                      <div className="font-semibold text-sm">{e.title}</div>
                      <div className="text-xs text-muted-foreground line-clamp-3">{e.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function Row({ label, children }: any) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="font-medium text-right">{children}</span>
    </div>
  );
}
