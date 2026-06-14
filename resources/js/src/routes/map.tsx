import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { MapPin, Camera, User, Home, Eye } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Map — Detective Case Files" }, { name: "description", content: "Interactive city map of crime scenes, suspect locations, and witnesses." }] }),
  component: MapPage,
});

interface Pin {
  id: string; x: number; y: number; type: string; label: string; icon: any; color: string;
}

const pins: Pin[] = [
  { id: "p1", x: 38, y: 42, type: "Crime Scene", label: "Hamilton Residence", icon: Home, color: "text-destructive" },
  { id: "p2", x: 62, y: 30, type: "Suspect", label: "James Whitaker Office", icon: User, color: "text-gold" },
  { id: "p3", x: 22, y: 64, type: "Witness", label: "Helena's Apartment", icon: Eye, color: "text-info" },
  { id: "p4", x: 48, y: 55, type: "CCTV", label: "Camera 7 - Main St", icon: Camera, color: "text-success" },
  { id: "p5", x: 73, y: 70, type: "Suspect", label: "Marcus Vale Cottage", icon: User, color: "text-gold" },
  { id: "p6", x: 55, y: 22, type: "CCTV", label: "Camera 12 - Bank", icon: Camera, color: "text-success" },
];

function MapPage() {
  const [sel, setSel] = useState<Pin | null>(pins[0]);
  return (
    <AppLayout title="City Map" subtitle="Locations of interest in your active investigation">
      <div className="grid gap-4 lg:grid-cols-4">
        <div className="lg:col-span-3 relative overflow-hidden rounded-xl border border-border bg-card shadow-noir" style={{ aspectRatio: "16 / 10" }}>
          {/* faux map */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(circle at 30% 40%, oklch(0.25 0.03 250), oklch(0.16 0.02 250) 70%)",
          }} />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* roads */}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 14 + 4} x2="100" y2={i * 14 + 4} stroke="oklch(0.3 0.02 250)" strokeWidth="0.4" />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 11} y1="0" x2={i * 11} y2="100" stroke="oklch(0.3 0.02 250)" strokeWidth="0.4" />
            ))}
            {/* river */}
            <path d="M 0 80 Q 30 60 50 75 T 100 70" stroke="oklch(0.4 0.1 220)" strokeWidth="1.5" fill="none" opacity="0.6" />
          </svg>

          {pins.map((p) => {
            const Icon = p.icon;
            const active = sel?.id === p.id;
            return (
              <button key={p.id} onClick={() => setSel(p)}
                className={`absolute -translate-x-1/2 -translate-y-full transition ${active ? "scale-125 z-10" : "hover:scale-110"}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <div className={`relative grid h-9 w-9 place-items-center rounded-full bg-card border-2 ${active ? "border-gold shadow-gold" : "border-border"}`}>
                  <Icon className={`h-4 w-4 ${p.color}`} />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 h-3 w-3 rotate-45 bg-card border-r-2 border-b-2 border-border" />
              </button>
            );
          })}

          <div className="absolute bottom-3 left-3 rounded-lg bg-background/80 backdrop-blur px-3 py-2 text-[10px] text-muted-foreground">
            Click a pin to see related evidence
          </div>
        </div>

        <aside className="rounded-xl border border-border bg-card p-5 shadow-noir">
          {sel ? (
            <>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold mb-2">
                <MapPin className="h-3.5 w-3.5" /> {sel.type}
              </div>
              <h3 className="text-xl font-bold mb-2">{sel.label}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                This location has been flagged as a point of interest. Review related evidence, witness statements, and surveillance.
              </p>
              <div className="space-y-2">
                <div className="rounded-lg bg-secondary p-2 text-xs"><span className="text-gold">3</span> evidence items linked</div>
                <div className="rounded-lg bg-secondary p-2 text-xs"><span className="text-gold">2</span> witnesses heard</div>
                <div className="rounded-lg bg-secondary p-2 text-xs"><span className="text-gold">1</span> CCTV camera nearby</div>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Select a pin to inspect.</p>
          )}

          <div className="mt-6 space-y-2">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Legend</div>
            {[
              { l: "Crime Scene", c: "text-destructive", I: Home },
              { l: "Suspect", c: "text-gold", I: User },
              { l: "Witness", c: "text-info", I: Eye },
              { l: "CCTV", c: "text-success", I: Camera },
            ].map((x) => {
              const Icon = x.I;
              return (
                <div key={x.l} className="flex items-center gap-2 text-xs">
                  <Icon className={`h-4 w-4 ${x.c}`} /> {x.l}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
