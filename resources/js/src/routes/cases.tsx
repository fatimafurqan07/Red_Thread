import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { cases, images, updateStoredCases, Case, CaseStatus } from "@/lib/mock-data";
import { useState } from "react";
import { Search, Filter, Plus, Star, MoreVertical, X } from "lucide-react";

export const Route = createFileRoute("/cases")({
  head: () => ({
    meta: [
      { title: "Cases — Detective Case Files" },
      { name: "description", content: "Browse all investigations: active, solved, cold, and high priority cases." },
    ],
  }),
  component: CasesPage,
});

const filters = ["All", "Active", "New", "Solved", "Cold", "High Priority"] as const;

function CasesPage() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [q, setQ] = useState("");
  const [casesList, setCasesList] = useState<Case[]>(cases);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  
  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [crimeType, setCrimeType] = useState("Murder");
  const [status, setStatus] = useState<CaseStatus>("Active");
  const [priority, setPriority] = useState<Case["priority"]>("Medium");
  const [difficulty, setDifficulty] = useState(3);
  const [progress, setProgress] = useState(0);
  const [location, setLocation] = useState("");
  const [victim, setVictim] = useState("");
  const [description, setDescription] = useState("");
  const [imageType, setImageType] = useState<"preset" | "url">("preset");
  const [selectedImageKey, setSelectedImageKey] = useState<"caseMansion" | "caseEstate" | "caseHarbor" | "caseMuseum">("caseHarbor");
  const [customImageUrl, setCustomImageUrl] = useState("");

  const openModal = () => {
    const nextNum = casesList.length + 1;
    setCode(`CASE-2024-${String(nextNum).padStart(3, '0')}`);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    const newCase: Case = {
      id: String(casesList.length + 1),
      code,
      title,
      description,
      status,
      priority,
      progress: Number(progress),
      difficulty,
      image: imageType === "url" && customImageUrl.trim() ? customImageUrl.trim() : images[selectedImageKey],
      location: location || "Unknown Location",
      victim: victim || undefined,
      startDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      crimeType,
    };

    const updated = [...casesList, newCase];
    setCasesList(updated);
    updateStoredCases(updated);

    // Reset Form
    setTitle("");
    setDescription("");
    setLocation("");
    setVictim("");
    setProgress(0);
    setDifficulty(3);
    setSelectedImageKey("caseHarbor");
    setCustomImageUrl("");
    setImageType("preset");
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    const updated = casesList.filter((c) => c.id !== id);
    setCasesList(updated);
    updateStoredCases(updated);
    setOpenMenuId(null);
  };

  const filtered = casesList.filter((c) => {
    const okF =
      f === "All" ||
      (f === "High Priority" ? c.priority === "Critical" || c.priority === "High" : c.status === f);
    const okQ = !q || c.title.toLowerCase().includes(q.toLowerCase()) || c.code.toLowerCase().includes(q.toLowerCase());
    return okF && okQ;
  });

  const statusColor = (s: string) =>
    s === "Active" ? "text-gold bg-gold/10" :
    s === "Solved" ? "text-success bg-success/10" :
    s === "Cold" ? "text-info bg-info/10" :
    s === "New" ? "text-warning bg-warning/10" : "text-muted-foreground bg-secondary";

  return (
    <AppLayout title="Cases" subtitle="All investigations and case files">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-5">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cases..."
            className="w-full rounded-lg border border-input bg-secondary py-2 pl-9 pr-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold" />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm hover:bg-accent">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <button onClick={openModal} className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold hover:opacity-90">
            <Plus className="h-4 w-4" /> New Case
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              f === x ? "bg-gradient-gold text-gold-foreground shadow-gold" : "border border-border bg-secondary text-muted-foreground hover:text-foreground"
            }`}>
            {x}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-noir">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="py-3 px-4 text-left">Case</th>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Type</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Priority</th>
              <th className="py-3 px-4 text-left">Difficulty</th>
              <th className="py-3 px-4 text-left">Progress</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-t border-border hover:bg-secondary/40">
                <td className="py-3 px-4">
                  <Link to="/cases/$id" params={{ id: c.id }} className="flex items-center gap-3 group">
                    <img src={c.image} alt={c.title} className="h-10 w-14 rounded object-cover" loading="lazy" />
                    <div>
                      <div className="font-semibold group-hover:text-gold transition">{c.title}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-xs">{c.description}</div>
                    </div>
                  </Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground font-mono text-xs">{c.code}</td>
                <td className="py-3 px-4">{c.crimeType}</td>
                <td className="py-3 px-4">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor(c.status)}`}>{c.status.toUpperCase()}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-xs font-medium ${c.priority === "Critical" ? "text-destructive" : c.priority === "High" ? "text-gold" : "text-muted-foreground"}`}>
                    {c.priority}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < c.difficulty ? "fill-gold text-gold" : "text-muted"}`} />
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4 w-40">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-gold" style={{ width: `${c.progress}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">{c.progress}%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-right relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === c.id ? null : c.id);
                    }}
                    className="rounded p-1 hover:bg-accent text-muted-foreground hover:text-foreground transition"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>

                  {openMenuId === c.id && (
                    <>
                      {/* Backdrop to close menu */}
                      <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                      <div className="absolute right-4 mt-1 w-28 rounded-lg border border-border bg-[#0b0f19] py-1 shadow-xl z-25 text-left">
                        <Link
                          to="/cases/$id/edit"
                          params={{ id: c.id }}
                          className="flex w-full items-center px-3 py-1.5 text-xs text-slate-200 hover:bg-secondary hover:text-gold transition font-medium"
                        >
                          Edit Case
                        </Link>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="flex w-full items-center px-3 py-1.5 text-xs text-destructive hover:bg-secondary hover:text-destructive transition font-medium text-left"
                        >
                          Delete Case
                        </button>
                      </div>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Case Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-[#0b0f19] text-slate-100 shadow-2xl p-6 max-h-[90vh] flex flex-col gap-4">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-gold flex items-center gap-2">
                <Plus className="h-5 w-5 animate-pulse" /> Open New Case File
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="rounded p-1 hover:bg-secondary text-muted-foreground hover:text-foreground transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                
                {/* Title */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Case Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. The Midnight Syndicate"
                    className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    required
                  />
                </div>

                {/* Code & Crime Type */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Case ID / Code (Auto-generated)</label>
                  <input
                    type="text"
                    value={code}
                    disabled
                    className="w-full rounded-lg border border-border bg-slate-900/30 py-2 px-3 mt-1 text-sm text-muted-foreground/60 cursor-not-allowed outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Crime Type</label>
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Status</label>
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Priority</label>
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Waterfront Docks"
                    className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Victim (Optional)</label>
                  <input
                    type="text"
                    value={victim}
                    onChange={(e) => setVictim(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  />
                </div>

                {/* Difficulty & Progress */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Difficulty</label>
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80 flex justify-between">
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80 flex justify-between items-center mb-1">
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
                  <label className="text-xs font-semibold uppercase tracking-wider text-gold/80">Brief Description</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Summarize the core mystery or incident report details..."
                    className="w-full rounded-lg border border-border bg-slate-900/60 py-2 px-3 mt-1 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                    required
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2 border-t border-border pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-gold px-5 py-2 text-sm font-semibold text-gold-foreground shadow-gold hover:opacity-90 transition"
                >
                  Authorize & Open Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
