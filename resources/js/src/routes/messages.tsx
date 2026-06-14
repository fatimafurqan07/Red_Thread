import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { messages } from "@/lib/mock-data";
import { Search, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [{ title: "Messages — Detective Case Files" }, { name: "description", content: "Communication with lab, police, and informants." }] }),
  component: MessagesPage,
});

function MessagesPage() {
  const [sel, setSel] = useState(messages[0]);

  return (
    <AppLayout title="Messages" subtitle="Communication center">
      <div className="grid h-[70vh] grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-3 shadow-noir overflow-hidden lg:col-span-1 flex flex-col">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input placeholder="Search messages..." className="w-full rounded-lg border border-input bg-secondary py-2 pl-9 pr-3 text-sm" />
          </div>
          <ul className="flex-1 overflow-y-auto space-y-1">
            {messages.map((m) => (
              <li key={m.id}>
                <button onClick={() => setSel(m)}
                  className={`w-full rounded-lg p-3 text-left transition ${sel.id === m.id ? "bg-gradient-noir border border-gold" : "hover:bg-secondary"}`}>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm flex items-center gap-2">
                      {m.from}
                      {m.unread && <span className="h-2 w-2 rounded-full bg-gold" />}
                    </div>
                    <span className="text-[10px] text-muted-foreground">{m.ago}</span>
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{m.body}</div>
                  <div className="mt-1 text-[10px] uppercase text-gold">{m.role}</div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card shadow-noir flex flex-col lg:col-span-2">
          <div className="border-b border-border p-4">
            <div className="font-bold">{sel.from}</div>
            <div className="text-xs text-muted-foreground">{sel.role} · {sel.ago}</div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="max-w-md rounded-2xl rounded-tl-sm bg-secondary p-3 text-sm">{sel.body}</div>
            <div className="max-w-md ml-auto rounded-2xl rounded-tr-sm bg-gradient-gold p-3 text-sm text-gold-foreground">
              Acknowledged. Send the full report to my inbox.
            </div>
            <div className="max-w-md rounded-2xl rounded-tl-sm bg-secondary p-3 text-sm">
              On its way, Detective. Expect a follow-up tomorrow morning.
            </div>
          </div>
          <div className="border-t border-border p-3 flex gap-2">
            <input placeholder="Type a message..." className="flex-1 rounded-lg border border-input bg-secondary py-2 px-3 text-sm outline-none focus:border-gold" />
            <button className="flex items-center gap-2 rounded-lg bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold">
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
