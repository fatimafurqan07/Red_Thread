import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { suspects } from "@/lib/mock-data";
import { Mic, Square, Play, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/interrogation")({
  head: () => ({ meta: [{ title: "Interrogation — Detective Case Files" }, { name: "description", content: "Conduct and record suspect interrogations." }] }),
  component: InterrogationPage,
});

interface Line { who: "D" | "S"; text: string; }

function InterrogationPage() {
  const [sus] = useState(suspects[0]);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState<Line[]>([
    { who: "D", text: "Where were you on the night of May 12th, between 10 and 11 PM?" },
    { who: "S", text: "I was at my office, finalizing the quarterly report." },
    { who: "D", text: "Can anyone confirm that?" },
    { who: "S", text: "My assistant left at nine. The building has cameras." },
    { who: "D", text: "We pulled the footage. You weren't there after 9:30." },
    { who: "S", text: "...I... I stepped out for a drive." },
  ]);
  const [q, setQ] = useState("");

  const send = () => {
    if (!q.trim()) return;
    setTranscript((t) => [...t, { who: "D", text: q }]);
    setQ("");
  };

  return (
    <AppLayout title="Interrogation Room" subtitle="Record statements and find contradictions">
      <div className="grid gap-4 lg:grid-cols-3">
        <aside className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <img src={sus.image} alt={sus.name} className="aspect-[4/5] w-full rounded-lg object-cover" />
          <div className="mt-4 text-xl font-bold">{sus.name}</div>
          <div className="text-xs text-muted-foreground">{sus.occupation}</div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg bg-secondary p-2">
              <div className="text-lg font-bold text-destructive">{sus.suspicion}%</div>
              <div className="text-[10px] text-muted-foreground">Suspicion</div>
            </div>
            <div className="rounded-lg bg-secondary p-2">
              <div className="text-lg font-bold text-warning">2</div>
              <div className="text-[10px] text-muted-foreground">Contradictions</div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-2 rounded-xl border border-border bg-card shadow-noir flex flex-col">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setRecording((r) => !r)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  recording ? "bg-destructive text-destructive-foreground" : "bg-gradient-gold text-gold-foreground shadow-gold"
                }`}>
                {recording ? <><Square className="h-4 w-4" /> Stop</> : <><Mic className="h-4 w-4" /> Record</>}
              </button>
              {recording && <span className="flex items-center gap-2 text-xs text-destructive"><span className="h-2 w-2 rounded-full bg-destructive animate-pulse" /> REC 00:01:23</span>}
            </div>
            <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm hover:bg-accent">
              <Play className="h-4 w-4" /> Playback
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[400px]">
            {transcript.map((l, i) => (
              <div key={i} className={l.who === "D" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-md rounded-2xl p-3 text-sm ${
                  l.who === "D"
                    ? "rounded-tr-sm bg-gradient-gold text-gold-foreground"
                    : "rounded-tl-sm bg-secondary"
                }`}>
                  <div className="text-[10px] uppercase opacity-70 mb-1">{l.who === "D" ? "Detective" : sus.name}</div>
                  {l.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-3 flex gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask a question..." className="flex-1 rounded-lg border border-input bg-secondary py-2 px-3 text-sm outline-none focus:border-gold" />
            <button onClick={send} className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
              <Send className="h-4 w-4" /> Ask
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
