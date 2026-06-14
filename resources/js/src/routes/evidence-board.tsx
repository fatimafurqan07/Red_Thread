import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { images } from "@/lib/mock-data";
import { Plus, Maximize2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/evidence-board")({
  head: () => ({
    meta: [
      { title: "Evidence Board — Detective Case Files" },
      { name: "description", content: "Virtual corkboard. Pin photos, notes, and connect clues with red string." },
    ],
  }),
  component: EvidenceBoardPage,
});

interface Pin {
  id: string; x: number; y: number; type: "photo" | "note" | "doc";
  src?: string; label?: string; rotation: number; caption?: string;
}

const pins: Pin[] = [
  { id: "p1", x: 12, y: 10, type: "photo", src: images.personRichard, label: "Victim", caption: "Richard Hamilton", rotation: -4 },
  { id: "p2", x: 38, y: 6,  type: "photo", src: images.evKnife, label: "Murder Weapon", rotation: 3 },
  { id: "p3", x: 56, y: 8,  type: "photo", src: images.evCctv, label: "Last Seen", caption: "May 12, 10:45 PM", rotation: -2 },
  { id: "p4", x: 78, y: 11, type: "photo", src: images.evMap, label: "Where?", caption: "Hamilton Residence", rotation: 4 },
  { id: "p5", x: 13, y: 50, type: "photo", src: images.personJames, label: "Suspect?", caption: "James Whitaker", rotation: 5 },
  { id: "p6", x: 40, y: 48, type: "doc",   src: images.evNewspaper, label: "Headline", rotation: -3 },
  { id: "p7", x: 78, y: 55, type: "photo", src: images.evCctv, label: "Security Footage", caption: "May 12, 10:30 PM", rotation: -5 },
  { id: "p8", x: 34, y: 78, type: "note",  label: "Motive?", caption: "You will pay for what you did.", rotation: -6 },
  { id: "p9", x: 56, y: 80, type: "note",  label: "Strange Note", caption: "X 7 2 9", rotation: 4 },
];

const connections: Array<[string, string]> = [
  ["p1", "p2"], ["p1", "p3"], ["p1", "p4"], ["p1", "p5"], ["p2", "p5"],
  ["p3", "p7"], ["p5", "p8"], ["p6", "p1"], ["p9", "p4"],
];

function posOf(id: string) {
  const p = pins.find((x) => x.id === id)!;
  return { x: p.x + 5, y: p.y + 5 };
}

function EvidenceBoardPage() {
  return (
    <AppLayout title="Evidence Board" subtitle="Pin clues and connect the dots">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground">Case: <span className="text-gold font-semibold">The Black Inheritance</span></div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm hover:bg-accent">
            <Sparkles className="h-4 w-4 text-gold" /> Generate Theory
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-3 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
            <Plus className="h-4 w-4" /> Add Evidence
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-lg bg-secondary hover:bg-accent"><Maximize2 className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border-4 border-[#2a1a0a] shadow-noir corkboard" style={{ aspectRatio: "16 / 10" }}>
        {/* Red string connections */}
        <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
          {connections.map(([a, b], i) => {
            const A = posOf(a), B = posOf(b);
            return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="rgba(180,30,30,0.85)" strokeWidth="0.18" />;
          })}
        </svg>

        {pins.map((p) => (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`, top: `${p.y}%`, width: "10%",
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            {p.label && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-[#f6e7a0] px-2 py-0.5 text-[10px] font-bold text-[#3a2a08] shadow-md">
                {p.label}
              </div>
            )}
            <div className="polaroid relative">
              <span className="pin" />
              {p.type === "note" ? (
                <div className="grid aspect-square w-full place-items-center bg-[#fff5b0] p-2 text-center text-[10px] font-handwriting text-[#3a2a08]">
                  {p.caption}
                </div>
              ) : (
                <img src={p.src!} alt={p.label} loading="lazy" className="aspect-square w-full object-cover" />
              )}
              {p.caption && p.type !== "note" && (
                <div className="absolute bottom-1 left-0 right-0 text-center text-[9px] font-medium text-[#3a2a08]">
                  {p.caption}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* AI Theory */}
      <div className="mt-6 rounded-xl border border-gold/40 bg-gradient-noir p-5 shadow-gold">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gold">
          <Sparkles className="h-4 w-4" /> AI Theory Generator
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <span className="font-semibold">Possible Scenario:</span> Suspect <span className="text-gold">James Whitaker</span> entered through the rear entrance at <span className="text-gold">10:42 PM</span>,
          used the kitchen knife from the study, and left before <span className="text-gold">11:30 PM</span>. The threatening note found in the victim's jacket and the X729 ledger reference suggest a financial dispute over the recent acquisition.
        </p>
      </div>
    </AppLayout>
  );
}
