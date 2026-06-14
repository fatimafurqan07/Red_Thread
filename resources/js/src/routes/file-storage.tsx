import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { FileText, Image as ImageIcon, Film, Music, Upload } from "lucide-react";

export const Route = createFileRoute("/file-storage")({
  head: () => ({ meta: [{ title: "File Storage — Detective Case Files" }, { name: "description", content: "Investigation files: documents, photos, audio, video." }] }),
  component: StoragePage,
});

const files = [
  { name: "Autopsy_Hamilton.pdf", icon: FileText, size: "2.4 MB" },
  { name: "CrimeScene_01.jpg", icon: ImageIcon, size: "5.1 MB" },
  { name: "Interview_Whitaker.mp3", icon: Music, size: "12.7 MB" },
  { name: "CCTV_2024-05-12.mp4", icon: Film, size: "248 MB" },
  { name: "Witness_Statement.pdf", icon: FileText, size: "0.8 MB" },
  { name: "Crime_Map.jpg", icon: ImageIcon, size: "1.9 MB" },
];

function StoragePage() {
  return (
    <AppLayout title="File Storage" subtitle="All case-related files in one vault">
      <div className="mb-5 flex justify-end">
        <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
          <Upload className="h-4 w-4" /> Upload
        </button>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-noir">
        <ul className="divide-y divide-border">
          {files.map((f) => {
            const Icon = f.icon;
            return (
              <li key={f.name} className="flex items-center gap-4 p-4 hover:bg-secondary/40">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{f.name}</div>
                  <div className="text-xs text-muted-foreground">{f.size}</div>
                </div>
                <button className="text-xs text-gold hover:underline">Download</button>
              </li>
            );
          })}
        </ul>
      </div>
    </AppLayout>
  );
}
