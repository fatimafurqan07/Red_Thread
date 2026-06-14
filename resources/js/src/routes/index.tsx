import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import {
  cases, tasks, evidence, stats, notes, messages, achievements, Case
} from "@/lib/mock-data";

import {
  FolderOpen, FileSearch, Users, Trophy, ListChecks, Plus, ArrowRight,
  Check, Sparkles
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Detective Case Files" },
      { name: "description", content: "Active cases, today's tasks, recent evidence, and investigation status at a glance." },
      { property: "og:title", content: "Dashboard — Detective Case Files" },
    ],
  }),
  component: DashboardPage,
});

interface GeoResponse {
  ip?: string;
  city?: string;
  region?: string;
  country_name?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
}

function DashboardPage() {
  const [permissionStatus, setPermissionStatus] = useState<"prompt" | "granted" | "denied">(
    () => (localStorage.getItem("detective_geo_permission") as "prompt" | "granted" | "denied") || "prompt"
  );
  const [geoData, setGeoData] = useState<GeoResponse | null>(null);
  const [timeText, setTimeText] = useState("");
  const [greeting, setGreeting] = useState("Good morning");

  // Dynamic values based on cases
  const activeCasesCount = cases.filter((c) => c.status === "Active" || c.status === "New").length;
  const solvedCasesCount = cases.filter((c) => c.status === "Solved").length;

  const statCards = [
    { label: "Active Cases", value: activeCasesCount, icon: FolderOpen, accent: "text-gold" },
    { label: "Evidence Items", value: stats.evidenceItems, icon: FileSearch, accent: "text-info" },
    { label: "Suspects", value: stats.suspects, icon: Users, accent: "text-destructive" },
    { label: "Cases Solved", value: solvedCasesCount, icon: Trophy, accent: "text-success" },
    { label: "Tasks Pending", value: stats.tasksPending, icon: ListChecks, accent: "text-warning" },
  ];

  const caseStatusBreakdown = [
    { name: "Active", value: cases.filter((c) => c.status === "Active").length, color: "var(--gold)" },
    { name: "New", value: cases.filter((c) => c.status === "New").length, color: "var(--info)" },
    { name: "On Hold", value: cases.filter((c) => c.status === "On Hold").length, color: "var(--destructive)" },
    { name: "Solved", value: cases.filter((c) => c.status === "Solved").length, color: "var(--success)" },
  ];

  useEffect(() => {
    const updateGreetingFromTime = (tz?: string) => {
      try {
        const options: Intl.DateTimeFormatOptions = {
          hour: "numeric",
          hour12: false,
        };
        if (tz) {
          options.timeZone = tz;
        }
        const formatter = new Intl.DateTimeFormat("en-US", options);
        const parts = formatter.formatToParts(new Date());
        const hourPart = parts.find(p => p.type === 'hour');
        const hour = hourPart ? parseInt(hourPart.value, 10) : new Date().getHours();

        let greetStr = "Good morning";
        if (hour >= 12 && hour < 18) {
          greetStr = "Good afternoon";
        } else if (hour >= 18 && hour < 22) {
          greetStr = "Good evening";
        } else if (hour >= 22 || hour < 5) {
          greetStr = "Good night";
        }
        setGreeting(greetStr);
        
        const timeOptions: Intl.DateTimeFormatOptions = {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        };
        if (tz) {
          timeOptions.timeZone = tz;
        }
        setTimeText(new Intl.DateTimeFormat("en-US", timeOptions).format(new Date()));
      } catch (e) {
        console.error("Failed to update greeting", e);
      }
    };

    updateGreetingFromTime(geoData?.timezone);

    if (permissionStatus === "granted" && !geoData) {
      fetch("https://ipapi.co/json/")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch geo data");
          return res.json();
        })
        .then((data: GeoResponse) => {
          setGeoData(data);
          if (data.timezone) {
            updateGreetingFromTime(data.timezone);
          }
        })
        .catch((err) => {
          console.error("Geolocation API error:", err);
        });
    }

    const interval = setInterval(() => {
      updateGreetingFromTime(geoData?.timezone);
    }, 1000);

    return () => clearInterval(interval);
  }, [geoData, permissionStatus]);

  const handleAuthorize = () => {
    localStorage.setItem("detective_geo_permission", "granted");
    setPermissionStatus("granted");
  };

  const handleDecline = () => {
    localStorage.setItem("detective_geo_permission", "denied");
    setPermissionStatus("denied");
  };

  const activeCases = cases.filter((c) => c.status === "Active" || c.status === "New").slice(0, 4);
  const todayTasks = tasks.slice(0, 5);
  const recentEvidence = evidence.slice(0, 5);

  const displayGreeting = permissionStatus === "denied" ? "Hello" : greeting;

  return (
    <AppLayout title={`${displayGreeting}, Detective Alex`} subtitle="Every clue brings you closer to the truth.">
      {/* Geolocation / Satellite Status Panel */}
      {permissionStatus === "prompt" && (
        <div className="mb-6 rounded-xl border border-warning/40 bg-warning/5 p-4 shadow-noir">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-2 w-2 rounded-full bg-warning animate-pulse" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-warning font-mono">Satellite Uplink Request</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                HQ requires geolocation sync to establish a secure satellite downlink, calibrate terminal timeframes, and pinpoint localized active cases.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleDecline}
                className="px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-semibold text-muted-foreground transition-all"
              >
                Decline
              </button>
              <button
                onClick={handleAuthorize}
                className="px-3 py-1.5 rounded-lg bg-gold hover:bg-gold/90 text-gold-foreground text-xs font-bold transition-all shadow-gold"
              >
                Authorize Link
              </button>
            </div>
          </div>
        </div>
      )}

      {permissionStatus !== "prompt" && (
        <div className="mb-6 rounded-xl border border-border/80 bg-card/40 px-4 py-2.5 text-xs font-mono text-muted-foreground flex flex-wrap items-center justify-between gap-3 shadow-noir">
          {permissionStatus === "granted" && geoData ? (
            <>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">Satellite Link Established</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <span>
                  <span className="text-gold/80 font-semibold">HQ LOCATION:</span> {geoData.city}, {geoData.country_name}
                </span>
                <span>
                  <span className="text-gold/80 font-semibold">COORDINATES:</span> {geoData.latitude?.toFixed(4)}° N, {geoData.longitude?.toFixed(4)}° E
                </span>
                <span>
                  <span className="text-gold/80 font-semibold">TZ:</span> {geoData.timezone}
                </span>
                <span>
                  <span className="text-gold/80 font-semibold">LOCAL STATION TIME:</span> <span className="text-foreground font-semibold">{timeText}</span>
                </span>
              </div>
            </>
          ) : permissionStatus === "granted" ? (
            <>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-amber-400 font-bold uppercase tracking-wider text-[10px]">Establishing Satellite Link...</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <span>
                  <span className="text-gold/80 font-semibold">LOCAL TIME:</span> <span className="text-foreground font-semibold">{timeText || "..."}</span>
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/65" />
                <span className="text-destructive/80 font-bold uppercase tracking-wider text-[10px]">Satellite Link: Offline</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-muted-foreground/60">
                <span>Coordinates unavailable due to authorization restriction.</span>
              </div>
            </>
          )}
        </div>
      )}
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4 shadow-noir transition-transform hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <div className={`grid h-10 w-10 place-items-center rounded-lg bg-secondary ${s.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Cases + Tasks */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Active Cases</h2>
            <Link to="/cases" className="text-xs text-gold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {activeCases.map((c) => (
              <Link key={c.id} to="/cases/$id" params={{ id: c.id }}
                className="group block overflow-hidden rounded-lg border border-border bg-background/40 transition-all hover:border-gold hover:shadow-gold">
                <div className="relative h-28 overflow-hidden">
                  <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  <span className="absolute top-2 left-2 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-bold tracking-wider text-gold backdrop-blur">
                    {c.status.toUpperCase()}
                  </span>
                </div>
                <div className="p-3">
                  <div className="font-semibold text-sm truncate">{c.title}</div>
                  <div className="text-[11px] text-muted-foreground line-clamp-2">{c.description}</div>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>Progress</span><span className="text-gold font-bold">{c.progress}%</span>
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-gold" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Today's Tasks</h2>
            <Link to="/tasks" className="text-xs text-gold hover:underline">View all</Link>
          </div>
          <ul className="space-y-2.5">
            {todayTasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-lg border border-border/60 bg-background/40 p-2.5">
                <span className={`grid h-5 w-5 place-items-center rounded border ${t.done ? "border-success bg-success/20 text-success" : "border-border"}`}>
                  {t.done && <Check className="h-3 w-3" />}
                </span>
                <span className={`text-sm ${t.done ? "text-muted-foreground line-through" : ""}`}>{t.title}</span>
              </li>
            ))}
          </ul>
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-secondary/40 py-2 text-sm text-muted-foreground hover:border-gold hover:text-gold">
            <Plus className="h-4 w-4" /> New Task
          </button>
        </div>
      </div>

      {/* Recent Evidence + Case Status */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Evidence</h2>
            <Link to="/evidence" className="text-xs text-gold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {recentEvidence.map((e) => (
              <div key={e.id} className="group rounded-lg border border-border bg-background/40 p-2 hover:border-gold">
                <div className="aspect-square overflow-hidden rounded">
                  <img src={e.image} alt={e.title} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="mt-2 text-xs font-medium truncate">{e.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <h2 className="text-lg font-semibold mb-3">Case Status</h2>
          <div className="flex items-center gap-4">
            <div className="h-40 w-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={caseStatusBreakdown} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={3}>
                    {caseStatusBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex-1 space-y-2 text-sm">
              {caseStatusBreakdown.map((s) => (
                <li key={s.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-semibold">{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Messages + Achievements + Quick Actions */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Messages</h2>
            <Link to="/messages" className="text-xs text-gold hover:underline">View all</Link>
          </div>
          <ul className="space-y-3">
            {messages.slice(0, 4).map((m) => (
              <li key={m.id} className="flex items-start gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-gold text-gold-foreground text-xs font-bold">
                  {m.from.split(" ").map(p => p[0]).join("").slice(0,2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{m.from}</span>
                    {m.unread && <span className="rounded bg-gold px-1.5 py-0.5 text-[9px] font-bold text-gold-foreground">NEW</span>}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{m.body}</div>
                </div>
                <div className="text-[10px] text-muted-foreground whitespace-nowrap">{m.ago}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Achievements</h2>
            <Link to="/achievements" className="text-xs text-gold hover:underline">View all</Link>
          </div>
          <ul className="space-y-3">
            {achievements.slice(0, 4).map((a) => (
              <li key={a.id} className="rounded-lg border border-border/60 bg-background/40 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium"><Trophy className="h-4 w-4 text-gold" /> {a.title}</span>
                  <span className="text-xs text-muted-foreground">{a.progress}/{a.total}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-gradient-gold" style={{ width: `${(a.progress / a.total) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold" /> Quick Actions</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Add Evidence", to: "/evidence" },
              { label: "Add Suspect", to: "/suspects" },
              { label: "New Case", to: "/cases" },
              { label: "Write Note", to: "/notes" },
              { label: "Upload File", to: "/file-storage" },
              { label: "Record Interview", to: "/interrogation" },
            ].map((q) => (
              <Link key={q.label} to={q.to}
                className="group flex items-center justify-between rounded-lg border border-border bg-background/40 p-3 text-sm transition-all hover:border-gold hover:bg-gradient-noir">
                <span>{q.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Notes ribbon */}
      <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-noir">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Investigator Notes</h2>
          <Link to="/notes" className="text-xs text-gold hover:underline">All notes</Link>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {notes.slice(0, 3).map((n) => (
            <li key={n.id} className="rounded-lg border-l-4 border-gold bg-background/40 p-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="rounded bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">{n.category}</span>
                <span>{n.date}</span>
              </div>
              <div className="mt-1 font-semibold text-sm">{n.title}</div>
              <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{n.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </AppLayout>
  );
}
