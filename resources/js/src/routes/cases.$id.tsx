import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { cases, suspects, evidence, timelineEvents, notes, tasks } from "@/lib/mock-data";
import { useState } from "react";
import { ArrowLeft, Star, MapPin, Calendar, User, FileSearch, Users, Clock, StickyNote, Check, Tag } from "lucide-react";

export const Route = createFileRoute("/cases/$id")({
  head: ({ params }) => {
    const c = cases.find((x) => x.id === params.id);
    return {
      meta: [
        { title: c ? `${c.title} — Case Files` : "Case — Detective Case Files" },
        { name: "description", content: c?.description ?? "Case detail" },
        { property: "og:title", content: c?.title ?? "Case" },
        { property: "og:image", content: c?.image },
      ],
    };
  },
  loader: ({ params }) => {
    const c = cases.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  component: CaseDetailPage,
});

const TABS = ["Overview", "Evidence", "Suspects", "Notes", "Timeline"] as const;

function CaseDetailPage() {
  const c = Route.useLoaderData();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");

  const caseEvidence = evidence.filter((e) => e.caseId === c.id);
  const caseSuspects = suspects.filter((s) => s.caseId === c.id);
  const caseNotes = notes.filter((n) => n.caseId === c.id);
  const caseTimeline = timelineEvents.filter((t) => t.caseId === c.id);
  const caseTasks = tasks.filter((t) => t.caseId === c.id);

  return (
    <AppLayout title={c.title} subtitle={`Case ID: #${c.code}`}>
      <Link to="/cases" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Cases
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="relative overflow-hidden rounded-lg">
            <img src={c.image} alt={c.title} className="h-48 w-full object-cover" />
            <span className="absolute top-3 left-3 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-bold text-gold backdrop-blur">
              {c.status.toUpperCase()}
            </span>
          </div>

          {/* Tabs */}
          <div className="mt-4 flex flex-wrap gap-1 border-b border-border">
            {TABS.map((t) => {
              const count =
                t === "Evidence" ? caseEvidence.length :
                t === "Suspects" ? caseSuspects.length :
                t === "Notes" ? caseNotes.length : undefined;
              return (
                <button key={t} onClick={() => setTab(t)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
                    tab === t ? "border-gold text-gold" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}>
                  {t}{count !== undefined ? ` (${count})` : ""}
                </button>
              );
            })}
          </div>

          <div className="pt-5">
            {tab === "Overview" && <OverviewTab c={c} tasks={caseTasks} />}
            {tab === "Evidence" && <EvidenceTab items={caseEvidence} />}
            {tab === "Suspects" && <SuspectsTab items={caseSuspects} />}
            {tab === "Notes" && <NotesTab items={caseNotes} />}
            {tab === "Timeline" && <TimelineTab items={caseTimeline} />}
          </div>
        </div>

        {/* Right column - case meta */}
        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Case Information</h3>
            <dl className="space-y-3 text-sm">
              <Row icon={Tag} label="Case ID">{c.code}</Row>
              <Row icon={Calendar} label="Start Date">{c.startDate}</Row>
              <Row icon={MapPin} label="Location">{c.location}</Row>
              {c.victim && <Row icon={User} label="Victim">{c.victim}</Row>}
              <Row icon={FileSearch} label="Crime Type">{c.crimeType}</Row>
              <Row icon={Star} label="Difficulty">
                <span className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) =>
                  <Star key={i} className={`h-3 w-3 ${i < c.difficulty ? "fill-gold text-gold" : "text-muted"}`} />)}</span>
              </Row>
            </dl>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Progress</h3>
            <div className="text-3xl font-bold text-gold">{c.progress}%</div>
            <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-gradient-gold" style={{ width: `${c.progress}%` }} />
            </div>
            <div className="mt-3 text-xs text-muted-foreground">{caseTasks.filter(t => t.done).length} of {caseTasks.length} tasks complete</div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {["Murder", "Mystery", "Family", "Inheritance"].map((t) => (
                <span key={t} className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[11px] text-gold">{t}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}

function Row({ icon: Icon, label, children }: any) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-4 w-4 text-muted-foreground mt-0.5" />
      <div className="flex-1 flex items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">{label}</span>
        <span className="font-medium text-right">{children}</span>
      </div>
    </div>
  );
}

function OverviewTab({ c, tasks }: any) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <h4 className="font-semibold mb-2">Case Description</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {c.description} The investigation centers around suspicious circumstances at {c.location}.
          Multiple persons of interest have been identified and forensic teams have collected initial evidence.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Objectives</h4>
        <ul className="space-y-2">
          {[
            { t: "Find the murder weapon", done: false },
            { t: "Identify the killer", done: false },
            { t: "Find the motive", done: false },
            { t: "Make an arrest", done: false },
          ].map((o) => (
            <li key={o.t} className="flex items-center gap-2 text-sm">
              <span className={`grid h-5 w-5 place-items-center rounded border ${o.done ? "border-success bg-success/20 text-success" : "border-border"}`}>
                {o.done && <Check className="h-3 w-3" />}
              </span>
              <span className={o.done ? "line-through text-muted-foreground" : ""}>{o.t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="md:col-span-2">
        <h4 className="font-semibold mb-2">Tasks</h4>
        {tasks.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground text-xs border border-dashed border-border/80 rounded-lg bg-background/20 font-mono">
            NO ACTIVE TASKS REPORTED FOR THIS CASE FILE
          </div>
        ) : (
          <ul className="grid gap-2 md:grid-cols-2">
            {tasks.map((t: any) => (
              <li key={t.id} className="flex items-center gap-2 rounded-lg border border-border bg-background/40 p-2.5 text-sm">
                <span className={`grid h-5 w-5 place-items-center rounded border ${t.done ? "border-success bg-success/20 text-success" : "border-border"}`}>
                  {t.done && <Check className="h-3 w-3" />}
                </span>
                <span className={t.done ? "line-through text-muted-foreground" : ""}>{t.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function EvidenceTab({ items }: any) {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground text-xs border border-dashed border-border/80 rounded-lg bg-background/20 font-mono uppercase tracking-wider">
        No evidence files collected yet for this investigation.
      </div>
    );
  }
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((e: any) => (
        <div key={e.id} className="overflow-hidden rounded-lg border border-border bg-background/40 hover:border-gold transition">
          <img src={e.image} alt={e.title} className="h-32 w-full object-cover" loading="lazy" />
          <div className="p-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm">{e.title}</span>
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">{e.type}</span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{e.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SuspectsTab({ items }: any) {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground text-xs border border-dashed border-border/80 rounded-lg bg-background/20 font-mono uppercase tracking-wider">
        No suspects or persons of interest identified.
      </div>
    );
  }
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((s: any) => (
        <Link key={s.id} to="/suspects/$id" params={{ id: s.id }} className="flex gap-3 rounded-lg border border-border bg-background/40 p-3 hover:border-gold">
          <img src={s.image} alt={s.name} className="h-16 w-16 rounded object-cover" loading="lazy" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{s.name}</div>
              <span className="text-xs font-bold text-destructive">{s.suspicion}%</span>
            </div>
            <div className="text-xs text-muted-foreground">{s.occupation} · Age {s.age}</div>
            <div className="text-xs text-muted-foreground">{s.status}</div>
            <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-destructive" style={{ width: `${s.suspicion}%` }} />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function NotesTab({ items }: any) {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground text-xs border border-dashed border-border/80 rounded-lg bg-background/20 font-mono uppercase tracking-wider">
        No investigative notes recorded.
      </div>
    );
  }
  return (
    <ul className="space-y-2">
      {items.map((n: any) => (
        <li key={n.id} className="rounded-lg border-l-4 border-gold bg-background/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="rounded bg-secondary px-2 py-0.5 text-[10px] uppercase text-gold">{n.category}</span>
            <span className="text-muted-foreground">{n.date}</span>
          </div>
          <div className="mt-1 font-semibold">{n.title}</div>
          <div className="text-xs text-muted-foreground">{n.body}</div>
        </li>
      ))}
    </ul>
  );
}

function TimelineTab({ items }: any) {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground text-xs border border-dashed border-border/80 rounded-lg bg-background/20 font-mono uppercase tracking-wider">
        No chronological timeline events recorded.
      </div>
    );
  }
  return (
    <ol className="relative border-l-2 border-border ml-3">
      {items.map((e: any) => (
        <li key={e.id} className="mb-5 ml-5">
          <span className="absolute -left-2 h-4 w-4 rounded-full bg-gradient-gold ring-4 ring-background" />
          <div className="text-xs text-muted-foreground">{e.date} · {e.time}</div>
          <div className="font-semibold">{e.title}</div>
          <div className="text-xs text-muted-foreground">({e.source})</div>
        </li>
      ))}
    </ol>
  );
}
