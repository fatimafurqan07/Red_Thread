import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { useState, useEffect, useRef } from "react";
import {
  Shield, Edit2, Check, Plus, Calendar, Mail, Building2, Tag,
  Trophy, Briefcase, Award, TrendingUp, AlertCircle, Clock,
  CheckCircle2, XCircle
} from "lucide-react";
import defaultPfp from "@/assets/default-pfp.png";
import { achievements, cases } from "@/lib/mock-data";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Detective Profile — Detective Case Files" },
      { name: "description", content: "View and edit detective statistics, credentials, case progress, and badges." }
    ]
  }),
  component: ProfilePage,
});

interface ProfileData {
  name: string;
  rankTitle: string;
  level: number;
  xp: number;
  maxXp: number;
  memberSince: string;
  email: string;
  agency: string;
  badgeNumber: string;
  casesSolved: number;
  casesFailed: number;
  completionRate: number;
  status: string;
  playTime: string;
  evidenceFound: number;
  suspectsInterrogated: number;
  cluesCollected: number;
  correctDeductions: number;
  wrongAccusations: number;
}

const defaultProfile: ProfileData = {
  name: "Detective Alex",
  rankTitle: "Master Detective",
  level: 12,
  xp: 2450,
  maxXp: 5000,
  memberSince: "May 14, 2024",
  email: "alex@dept.gov",
  agency: "Crimson Investigations",
  badgeNumber: "DET-2147",
  casesSolved: 32,
  casesFailed: 4,
  completionRate: 78,
  status: "Active",
  playTime: "45h 32m",
  evidenceFound: 187,
  suspectsInterrogated: 63,
  cluesCollected: 243,
  correctDeductions: 89,
  wrongAccusations: 12
};

function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [pfp, setPfp] = useState<string>(defaultPfp);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("detective_profile");
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to parse saved profile", e);
      }
    }
    const savedPfp = localStorage.getItem("detective_pfp");
    if (savedPfp) {
      setPfp(savedPfp);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("detective_profile", JSON.stringify(profile));
    setIsEditing(false);
    // Trigger storage event to update AppLayout
    window.dispatchEvent(new Event("storage"));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPfp(base64String);
        localStorage.setItem("detective_pfp", base64String);
        window.dispatchEvent(new Event("storage"));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field: keyof ProfileData, value: any) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <AppLayout title="Detective Profile" subtitle="Your journey. Your cases. Your legacy.">
      {/* Top Banner and Edit Button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold tracking-wider text-gold font-mono uppercase">Detective Credentials</h2>
        {isEditing ? (
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-bold font-mono transition-all uppercase shadow-noir"
          >
            <Check className="h-4 w-4" /> Save Credentials
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-lg border border-gold bg-gold/10 hover:bg-gold/25 text-gold px-4 py-2 text-xs font-bold font-mono transition-all uppercase shadow-noir"
          >
            <Edit2 className="h-4 w-4" /> Edit Profile
          </button>
        )}
      </div>

      {/* Main Grid */}
      <div className="space-y-6">
        {/* Profile Card Header */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-noir flex flex-col md:flex-row gap-6 items-center md:items-start relative overflow-hidden">
          {/* Avatar Container */}
          <div className="relative shrink-0">
            <div className="h-28 w-28 rounded-full overflow-hidden ring-4 ring-gold/40 relative group">
              <img src={pfp} alt="Detective Avatar" className="h-full w-full object-cover" />
            </div>
            {/* Bootstrap-like "+" circular button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 p-2 bg-gold hover:bg-gold/90 text-gold-foreground rounded-full cursor-pointer shadow-lg transition-all border border-border flex items-center justify-center"
              title="Upload profile picture"
            >
              <Plus className="h-4 w-4 stroke-[3]" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* Core Info */}
          <div className="flex-1 min-w-0 w-full space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={profile.name}
                      onChange={e => handleInputChange("name", e.target.value)}
                      className="text-2xl font-bold bg-background border border-border rounded px-3 py-1 text-foreground focus:border-gold outline-none w-full max-w-md"
                    />
                    <input
                      type="text"
                      value={profile.rankTitle}
                      onChange={e => handleInputChange("rankTitle", e.target.value)}
                      className="text-xs font-bold uppercase tracking-wider text-gold bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none block"
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">{profile.name}</h3>
                    <div className="mt-1 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-gold" />
                      <span className="text-xs font-bold uppercase tracking-wider text-gold">{profile.rankTitle}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Badges / Stats List */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono bg-background/40 border border-border/40 rounded-xl p-3.5 max-w-md">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-gold/70" />
                  <span>MEMBER SINCE:</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.memberSince}
                    onChange={e => handleInputChange("memberSince", e.target.value)}
                    className="bg-background border border-border rounded px-2 py-0.5 text-foreground focus:border-gold outline-none text-right font-semibold"
                  />
                ) : (
                  <span className="text-foreground text-right font-semibold">{profile.memberSince}</span>
                )}

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 text-gold/70" />
                  <span>EMAIL:</span>
                </div>
                {isEditing ? (
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => handleInputChange("email", e.target.value)}
                    className="bg-background border border-border rounded px-2 py-0.5 text-foreground focus:border-gold outline-none text-right font-semibold"
                  />
                ) : (
                  <span className="text-foreground text-right font-semibold truncate max-w-[180px]" title={profile.email}>
                    {profile.email}
                  </span>
                )}

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5 text-gold/70" />
                  <span>AGENCY:</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.agency}
                    onChange={e => handleInputChange("agency", e.target.value)}
                    className="bg-background border border-border rounded px-2 py-0.5 text-foreground focus:border-gold outline-none text-right font-semibold"
                  />
                ) : (
                  <span className="text-foreground text-right font-semibold truncate max-w-[180px]">{profile.agency}</span>
                )}

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Tag className="h-3.5 w-3.5 text-gold/70" />
                  <span>BADGE ID:</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.badgeNumber}
                    onChange={e => handleInputChange("badgeNumber", e.target.value)}
                    className="bg-background border border-border rounded px-2 py-0.5 text-foreground focus:border-gold outline-none text-right font-semibold"
                  />
                ) : (
                  <span className="text-foreground text-right font-semibold">{profile.badgeNumber}</span>
                )}
              </div>
            </div>

            {/* XP and Level Bar */}
            <div className="border-t border-border/60 pt-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-gold font-bold">Level {profile.level}</span>
                  <span className="text-muted-foreground">({profile.xp} / {profile.maxXp} XP)</span>
                </div>
                <span className="text-muted-foreground font-mono">Keep solving cases to level up!</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-background border border-border/40">
                <div
                  className="h-full bg-gradient-gold transition-all duration-500"
                  style={{ width: `${(profile.xp / profile.maxXp) * 100}%` }}
                />
              </div>
              {isEditing && (
                <div className="mt-2 flex gap-4 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <label className="text-muted-foreground">Level:</label>
                    <input
                      type="number"
                      value={profile.level}
                      onChange={e => handleInputChange("level", parseInt(e.target.value) || 0)}
                      className="w-16 bg-background border border-border rounded px-2 py-0.5 text-foreground text-center focus:border-gold outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-muted-foreground">XP:</label>
                    <input
                      type="number"
                      value={profile.xp}
                      onChange={e => handleInputChange("xp", parseInt(e.target.value) || 0)}
                      className="w-20 bg-background border border-border rounded px-2 py-0.5 text-foreground text-center focus:border-gold outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Game Progress & Statistics Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Game Progress */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 border-b border-border/60 pb-2">
              <TrendingUp className="h-5 w-5 text-gold" /> Game Progress
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background/40 border border-border/40 p-4 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-success" />
                <div>
                  {isEditing ? (
                    <input
                      type="number"
                      value={profile.casesSolved}
                      onChange={e => handleInputChange("casesSolved", parseInt(e.target.value) || 0)}
                      className="w-16 text-2xl font-bold bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none"
                    />
                  ) : (
                    <div className="text-2xl font-bold text-success">{profile.casesSolved}</div>
                  )}
                  <div className="text-xs text-muted-foreground uppercase font-mono">Cases Solved</div>
                </div>
              </div>

              <div className="bg-background/40 border border-border/40 p-4 rounded-xl flex items-center gap-3">
                <XCircle className="h-8 w-8 text-destructive" />
                <div>
                  {isEditing ? (
                    <input
                      type="number"
                      value={profile.casesFailed}
                      onChange={e => handleInputChange("casesFailed", parseInt(e.target.value) || 0)}
                      className="w-16 text-2xl font-bold bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none"
                    />
                  ) : (
                    <div className="text-2xl font-bold text-destructive">{profile.casesFailed}</div>
                  )}
                  <div className="text-xs text-muted-foreground uppercase font-mono">Cases Failed</div>
                </div>
              </div>

              <div className="bg-background/40 border border-border/40 p-4 rounded-xl flex items-center gap-3">
                <Clock className="h-8 w-8 text-info" />
                <div>
                  {isEditing ? (
                    <input
                      type="number"
                      value={profile.completionRate}
                      onChange={e => handleInputChange("completionRate", parseInt(e.target.value) || 0)}
                      className="w-16 text-2xl font-bold bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none"
                    />
                  ) : (
                    <div className="text-2xl font-bold text-info">{profile.completionRate}%</div>
                  )}
                  <div className="text-xs text-muted-foreground uppercase font-mono">Completion</div>
                </div>
              </div>

              <div className="bg-background/40 border border-border/40 p-4 rounded-xl flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-warning" />
                <div>
                  {isEditing ? (
                    <select
                      value={profile.status}
                      onChange={e => handleInputChange("status", e.target.value)}
                      className="w-24 text-base font-bold bg-background border border-border rounded px-2 py-1 focus:border-gold outline-none"
                    >
                      <option value="Active">Active</option>
                      <option value="On Leave">On Leave</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  ) : (
                    <div className="text-lg font-bold text-warning uppercase font-mono">{profile.status}</div>
                  )}
                  <div className="text-xs text-muted-foreground uppercase font-mono">Status</div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 border-b border-border/60 pb-2">
              <Award className="h-5 w-5 text-gold" /> Statistics
            </h3>
            <div className="space-y-2.5 font-mono text-sm">
              <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                <span className="text-muted-foreground">Total Play Time:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.playTime}
                    onChange={e => handleInputChange("playTime", e.target.value)}
                    className="w-24 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.playTime}</span>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                <span className="text-muted-foreground">Evidence Found:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.evidenceFound}
                    onChange={e => handleInputChange("evidenceFound", parseInt(e.target.value) || 0)}
                    className="w-20 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.evidenceFound}</span>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                <span className="text-muted-foreground">Suspects Interrogated:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.suspectsInterrogated}
                    onChange={e => handleInputChange("suspectsInterrogated", parseInt(e.target.value) || 0)}
                    className="w-20 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.suspectsInterrogated}</span>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                <span className="text-muted-foreground">Clues Collected:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.cluesCollected}
                    onChange={e => handleInputChange("cluesCollected", parseInt(e.target.value) || 0)}
                    className="w-20 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.cluesCollected}</span>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                <span className="text-muted-foreground">Correct Deductions:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.correctDeductions}
                    onChange={e => handleInputChange("correctDeductions", parseInt(e.target.value) || 0)}
                    className="w-20 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.correctDeductions}</span>
                )}
              </div>

              <div className="flex items-center justify-between pb-1.5">
                <span className="text-muted-foreground">Wrong Accusations:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.wrongAccusations}
                    onChange={e => handleInputChange("wrongAccusations", parseInt(e.target.value) || 0)}
                    className="w-20 bg-background border border-border rounded px-2 py-0.5 focus:border-gold outline-none text-right"
                  />
                ) : (
                  <span className="font-semibold text-foreground">{profile.wrongAccusations}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Inventory */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Achievements */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="text-lg font-semibold mb-4 flex items-center justify-between border-b border-border/60 pb-2">
              <span className="flex items-center gap-2"><Trophy className="h-5 w-5 text-gold" /> Achievements</span>
            </h3>
            <ul className="space-y-3">
              {achievements.slice(0, 3).map((a) => (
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

          {/* Inventory */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 border-b border-border/60 pb-2">
              <Briefcase className="h-5 w-5 text-gold" /> Inventory Equipment
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {[
                { name: "Lockpick Set", qty: "x2" },
                { name: "Forensic Kit", qty: "x1" },
                { name: "Voice Recorder", qty: "x1" },
                { name: "UV Flashlight", qty: "x3" },
                { name: "Evidence Bag", qty: "x5" }
              ].map((inv) => (
                <div key={inv.name} className="flex justify-between items-center rounded bg-background/40 border border-border/40 p-2.5">
                  <span className="text-muted-foreground">{inv.name}</span>
                  <span className="text-gold font-bold">{inv.qty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Case Detail */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-noir">
          <h3 className="text-lg font-semibold mb-4 border-b border-border/60 pb-2">Current Active Assignment</h3>
          <div className="flex flex-col md:flex-row gap-5 items-center">
            <div className="w-full md:w-36 h-24 overflow-hidden rounded border border-border/50 shrink-0">
              <img src={cases[0]?.image} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 w-full space-y-2">
              <div className="font-semibold text-base">{cases[0]?.title || "The Missing Witness"}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {cases[0]?.description || "A key witness has vanished before testifying. Find them before the trial falls apart."}
              </p>
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Investigation Progress</span>
                  <span className="text-gold font-bold">{cases[0]?.progress || 75}%</span>
                </div>
                <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-border/40">
                  <div className="h-full bg-gradient-gold" style={{ width: `${cases[0]?.progress || 75}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
