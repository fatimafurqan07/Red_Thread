import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { FlaskConical, Fingerprint, Dna, FileSearch, Upload, Sparkles } from "lucide-react";

export const Route = createFileRoute("/evidence-lab")({
  head: () => ({ meta: [{ title: "Evidence Lab — Detective Case Files" }, { name: "description", content: "Analyze fingerprints, DNA, and documents." }] }),
  component: LabPage,
});

const analyses = [
  { icon: Fingerprint, title: "Fingerprint Match", target: "James Whitaker", confidence: 96 },
  { icon: Dna, title: "DNA Sample", target: "Unidentified male", confidence: 71 },
  { icon: FileSearch, title: "Handwriting Analysis", target: "Threatening note", confidence: 83 },
];

function LabPage() {
  return (
    <AppLayout title="Evidence Lab" subtitle="Forensic analysis of collected materials">
      <div className="mb-6 rounded-xl border-2 border-dashed border-border bg-card p-10 text-center shadow-noir hover:border-gold transition">
        <Upload className="mx-auto h-10 w-10 text-gold mb-3" />
        <div className="font-semibold">Upload evidence for analysis</div>
        <div className="text-sm text-muted-foreground">Drop fingerprints, DNA samples, documents, or photos here</div>
        <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Upload className="h-4 w-4" /> Browse files
        </button>
      </div>

      <h2 className="text-lg font-semibold mb-3">Recent Analyses</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {analyses.map((a) => {
          const Icon = a.icon;
          return (
            <div key={a.title} className="rounded-xl border border-border bg-card p-5 shadow-noir">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-gold text-gold-foreground shadow-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">{a.title}</div>
                  <div className="text-xs text-muted-foreground">Match: <span className="text-gold">{a.target}</span></div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Confidence</span>
                <span className="text-gold font-bold">{a.confidence}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-gold" style={{ width: `${a.confidence}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-gold/40 bg-gradient-noir p-5 shadow-gold">
        <div className="flex items-center gap-2 text-sm font-semibold text-gold mb-2">
          <Sparkles className="h-4 w-4" /> Lab Insight
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          Cross-referencing the fingerprint match with timeline data places <span className="text-gold">James Whitaker</span> at the scene during the estimated time of death. Recommend formal interview.
        </p>
      </div>
    </AppLayout>
  );
}
