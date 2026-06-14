import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FolderKanban, FileSearch, Users, Clock, StickyNote,
  FileBarChart, ListChecks, MessageSquare, Trophy, Map, Calendar,
  Contact, FolderArchive, Settings, Search, Bell, Mail, Cog, Shield,
  FlaskConical, Mic
} from "lucide-react";
import { useState, useEffect, type ReactNode } from "react";
import defaultPfp from "@/assets/default-pfp.png";
import { cn } from "@/lib/utils";

const mainNav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/cases", label: "Cases", icon: FolderKanban },
  { to: "/evidence", label: "Evidence", icon: FileSearch },
  { to: "/evidence-board", label: "Evidence Board", icon: Shield },
  { to: "/suspects", label: "Suspects", icon: Users },
  { to: "/timeline", label: "Timeline", icon: Clock },
  { to: "/notes", label: "Notes", icon: StickyNote },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/tasks", label: "Tasks", icon: ListChecks },
  { to: "/messages", label: "Messages", icon: MessageSquare, badge: 3 },
  { to: "/achievements", label: "Achievements", icon: Trophy },
];

const toolsNav = [
  { to: "/map", label: "Map", icon: Map },
  { to: "/interrogation", label: "Interrogation", icon: Mic },
  { to: "/evidence-lab", label: "Evidence Lab", icon: FlaskConical },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/contacts", label: "Contacts", icon: Contact },
  { to: "/file-storage", label: "File Storage", icon: FolderArchive },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppLayout({ children, title, subtitle }: { children: ReactNode; title?: string; subtitle?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const [profileName, setProfileName] = useState("Detective Alex");
  const [profileLevel, setProfileLevel] = useState(12);
  const [profileXp, setProfileXp] = useState(2450);
  const [profileMaxXp, setProfileMaxXp] = useState(5000);
  const [pfp, setPfp] = useState(defaultPfp);

  useEffect(() => {
    const loadProfile = () => {
      const savedProfile = localStorage.getItem("detective_profile");
      if (savedProfile) {
        try {
          const parsed = JSON.parse(savedProfile);
          if (parsed.name) setProfileName(parsed.name);
          if (parsed.level) setProfileLevel(parsed.level);
          if (parsed.xp) setProfileXp(parsed.xp);
          if (parsed.maxXp) setProfileMaxXp(parsed.maxXp);
        } catch (e) {
          console.error("Failed to parse saved profile in AppLayout", e);
        }
      }
      const savedPfp = localStorage.getItem("detective_pfp");
      if (savedPfp) {
        setPfp(savedPfp);
      } else {
        setPfp(defaultPfp);
      }
    };

    loadProfile();

    window.addEventListener("storage", loadProfile);
    return () => {
      window.removeEventListener("storage", loadProfile);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-gold text-gold-foreground shadow-gold">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wider text-gold">DETECTIVE</div>
            <div className="text-[10px] tracking-[0.2em] text-muted-foreground">CASE FILES</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                      active
                        ? "bg-gradient-gold text-gold-foreground font-semibold shadow-gold"
                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                     )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge ? (
                      <span className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        active ? "bg-background/30" : "bg-gold text-gold-foreground"
                      )}>{item.badge}</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 mb-2 px-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground">TOOLS</div>
          <ul className="space-y-1">
            {toolsNav.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                      active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link to="/profile" className="m-3 block rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-3 hover:border-gold transition-colors shadow-noir">
          <div className="flex items-center gap-3">
            <img src={pfp} alt="Detective" className="h-10 w-10 rounded-full object-cover ring-2 ring-gold" />
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{profileName}</div>
              <div className="text-[11px] text-muted-foreground font-mono">Level {profileLevel}</div>
            </div>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background border border-border/40">
            <div className="h-full bg-gradient-gold transition-all duration-300" style={{ width: `${(profileXp / profileMaxXp) * 100}%` }} />
          </div>
          <div className="mt-1 text-[10px] text-muted-foreground font-mono">{profileXp.toLocaleString()} / {profileMaxXp.toLocaleString()} XP</div>
        </Link>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
          <div className="min-w-0 flex-1">
            {title && <h1 className="text-2xl font-bold tracking-tight truncate">{title}</h1>}
            {subtitle && <p className="text-sm text-muted-foreground truncate">{subtitle}</p>}
          </div>
          <div className="relative hidden md:flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search anything..."
              className="w-72 rounded-lg border border-input bg-secondary/60 py-2 pl-9 pr-12 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
            <kbd className="absolute right-3 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">Ctrl /</kbd>
          </div>
          <button className="relative grid h-9 w-9 place-items-center rounded-lg bg-secondary hover:bg-accent">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-gold-foreground">2</span>
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-lg bg-secondary hover:bg-accent">
            <Mail className="h-4 w-4" />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-lg bg-secondary hover:bg-accent">
            <Cog className="h-4 w-4" />
          </button>
        </header>

        <div className="px-6 py-6">{children}</div>
      </main>
    </div>
  );
}
