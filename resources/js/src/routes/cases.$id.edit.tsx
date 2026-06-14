import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { cases, images, updateStoredCases, Case, CaseStatus } from "@/lib/mock-data";
import { useState } from "react";
import { ArrowLeft, Star, Save } from "lucide-react";

export const Route = createFileRoute("/cases/$id/edit")({
  head: ({ params }) => {
    let allCases = cases;
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("detective_cases");
      if (saved) {
        try {
          allCases = JSON.parse(saved);
        } catch {}
      }
    }
    const c = allCases.find((x) => x.id === params.id);
    return {
      meta: [
        { title: c ? `Edit: ${c.title} — Case Files` : "Edit Case — Detective Case Files" },
      ],
    };
  },
  loader: ({ params }) => {
    let allCases = cases;
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("detective_cases");
      if (saved) {
        try {
          allCases = JSON.parse(saved);
        } catch {}
      }
    }
    const c = allCases.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  component: EditCasePage,
});

function EditCasePage() {
  const c = Route.useLoaderData();
  const navigate = useNavigate();

  // Form States
  const [title, setTitle] = useState(c.title);
  const [crimeType, setCrimeType] = useState(c.crimeType);
  const [status, setStatus] = useState<CaseStatus>(c.status);
  const [priority, setPriority] = useState<Case["priority"]>(c.priority);
  const [difficulty, setDifficulty] = useState(c.difficulty);
  const [progress, setProgress] = useState(c.progress);
  const [location, setLocation] = useState(c.location);
  const [victim, setVictim] = useState(c.victim || "");
  const [description, setDescription] = useState(c.description);

  // Find image preset key or custom URL
  const [imageType, setImageType] = useState<"preset" | "url">(
    c.image === images.caseMansion ||
    c.image === images.caseEstate ||
    c.image === images.caseHarbor ||
    c.image === images.caseMuseum
      ? "preset"
      : "url"
  );
  
  const getPresetKey = (): "caseMansion" | "caseEstate" | "caseHarbor" | "caseMuseum" => {
    if (c.image === images.caseMansion) return "caseMansion";
    if (c.image === images.caseEstate) return "caseEstate";
    if (c.image === images.caseMuseum) return "caseMuseum";
    return "caseHarbor";
  };

  const [selectedImageKey, setSelectedImageKey] = useState<"caseMansion" | "caseEstate" | "caseHarbor" | "caseMuseum">(getPresetKey);
  const [customImageUrl, setCustomImageUrl] = useState(
    c.image === images.caseMansion ||
    c.image === images.caseEstate ||
    c.image === images.caseHarbor ||
    c.image === images.caseMuseum
      ? ""
      : c.image
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let allCases = [...cases];
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("detective_cases");
      if (saved) {
        try {
          allCases = JSON.parse(saved);
        } catch {}
      }
    }

    const updated = allCases.map((item) => {
      if (item.id === c.id) {
        return {
          ...item,
          title,
          description,
          status,
          priority,
          progress: Number(progress),
          difficulty,
          image: imageType === "url" && customImageUrl.trim() ? customImageUrl.trim() : images[selectedImageKey],
          location: location || "Unknown Location",
          victim: victim || undefined,
          crimeType,
        };
      }
      return item;
    });

    updateStoredCases(updated);
    navigate({ to: "/cases" });
  };

  return (
    <AppLayout title={`Edit Case: ${c.title}`} subtitle={`Case ID: #${c.code}`}>
      <div className="mb-4">
        <Link to="/cases" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-gold">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Cases
        </Link>
      </div>

      <div className="max-w-2xl rounded-xl border border-border bg-card p-6 shadow-noir">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            {/* Title */}
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Case Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                required
              />
            </div>

            {/* Code (Read-Only) & Crime Type */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Case ID / Code (Auto-generated)</label>
              <input
                type="text"
                value={c.code}
                disabled
                className="w-full rounded-lg border border-border bg-slate-900/30 py-2 px-3 mt-1 text-sm text-muted-foreground/60 cursor-not-allowed outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Crime Type</label>
              <select
                value={crimeType}
                onChange={(e) => setCrimeType(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="Murder">Murder</option>
                <option value="Kidnapping">Kidnapping</option>
                <option value="Theft">Theft</option>
                <option value="Conspiracy">Conspiracy</option>
                <option value="Arson">Arson</option>
                <option value="Fraud">Fraud</option>
              </select>
            </div>

            {/* Status & Priority */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CaseStatus)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="New">NEW</option>
                <option value="Active">ACTIVE</option>
                <option value="Solved">SOLVED</option>
                <option value="Cold">COLD</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Case["priority"])}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            {/* Location & Victim */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Victim (Optional)</label>
              <input
                type="text"
                value={victim}
                onChange={(e) => setVictim(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>

            {/* Difficulty & Progress */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Difficulty</label>
              <div className="flex gap-1.5 mt-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setDifficulty(star)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= difficulty ? "fill-gold text-gold" : "text-muted-foreground/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85 flex justify-between">
                <span>Progress</span>
                <span className="text-gold font-mono">{progress}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full h-1.5 mt-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold"
              />
            </div>

            {/* Case Image Selector */}
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85 flex justify-between items-center mb-1">
                <span>Case Image / Location File</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setImageType("preset")}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold transition ${
                      imageType === "preset" ? "bg-gold text-gold-foreground" : "bg-slate-800 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Presets
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageType("url")}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold transition ${
                      imageType === "url" ? "bg-gold text-gold-foreground" : "bg-slate-800 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Custom URL
                  </button>
                </div>
              </label>

              {imageType === "preset" ? (
                <div className="grid grid-cols-4 gap-2 mt-1.5">
                  {(["caseMansion", "caseEstate", "caseHarbor", "caseMuseum"] as const).map((key) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setSelectedImageKey(key)}
                      className={`relative rounded-lg overflow-hidden border-2 h-14 transition ${
                        selectedImageKey === key ? "border-gold scale-95 shadow-gold/20 shadow-md" : "border-border opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img src={images[key]} alt={key} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-1.5 flex gap-3 items-center">
                  <div className="flex-1">
                    <input
                      type="url"
                      value={customImageUrl}
                      onChange={(e) => setCustomImageUrl(e.target.value)}
                      placeholder="Paste image URL (https://...)"
                      className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </div>
                  <div className="h-14 w-20 rounded-lg overflow-hidden border border-border bg-slate-900 shrink-0 flex items-center justify-center">
                    {customImageUrl ? (
                      <img
                        src={customImageUrl}
                        alt="Preview"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = images.caseHarbor;
                        }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-[10px] text-muted-foreground uppercase text-center px-1 font-mono">No Preview</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-gold/85">Brief Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                required
              />
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-2 border-t border-border pt-4 mt-6">
            <Link
              to="/cases"
              className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="rounded-lg bg-gradient-gold px-5 py-2 text-sm font-semibold text-gold-foreground shadow-gold hover:opacity-90 transition flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
