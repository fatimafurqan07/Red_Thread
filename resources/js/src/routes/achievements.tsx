import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { achievements } from "@/lib/mock-data";
import { Trophy, Award, Star, Lock } from "lucide-react";

export const Route = createFileRoute("/achievements")({
  head: () => ({ meta: [{ title: "Achievements — Detective Case Files" }, { name: "description", content: "Unlock detective achievements as you solve cases." }] }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <AppLayout title="Achievements" subtitle="Earn badges as you crack the toughest cases">
      <div className="mb-6 rounded-xl border border-gold/40 bg-gradient-noir p-6 shadow-gold flex items-center gap-5">
        <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-gold text-gold-foreground shadow-gold">
          <Trophy className="h-10 w-10" />
        </div>
        <div className="flex-1">
          <div className="text-sm text-muted-foreground">Detective Level</div>
          <div className="text-3xl font-bold">Level 12 · Sleuth</div>
          <div className="mt-2 h-2 rounded-full bg-background overflow-hidden max-w-md">
            <div className="h-full bg-gradient-gold" style={{ width: "49%" }} />
          </div>
          <div className="mt-1 text-xs text-muted-foreground">2,450 / 5,000 XP to next level</div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a) => {
          const pct = (a.progress / a.total) * 100;
          const done = pct >= 100;
          return (
            <div key={a.id} className={`rounded-xl border bg-card p-5 shadow-noir transition ${done ? "border-gold" : "border-border"}`}>
              <div className="flex items-start gap-3">
                <div className={`grid h-12 w-12 place-items-center rounded-lg ${done ? "bg-gradient-gold text-gold-foreground shadow-gold" : "bg-secondary text-muted-foreground"}`}>
                  {done ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <div className="font-bold flex items-center gap-2">{a.title} {done && <Star className="h-3.5 w-3.5 fill-gold text-gold" />}</div>
                  <div className="text-xs text-muted-foreground">{a.description}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-gold font-bold">{a.progress}/{a.total}</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-gold" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}
