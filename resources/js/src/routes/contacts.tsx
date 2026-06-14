import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/contacts")({
  head: () => ({ meta: [{ title: "Contacts — Detective Case Files" }, { name: "description", content: "Your network: officers, lab techs, informants." }] }),
  component: ContactsPage,
});

const contacts = [
  { name: "Captain Morgan", role: "Police", phone: "+1 555-0102", email: "morgan@pd.gov" },
  { name: "Dr. Lena Park", role: "Forensic Lab", phone: "+1 555-0144", email: "lpark@lab.gov" },
  { name: "Informant 'Crow'", role: "Street", phone: "encrypted", email: "—" },
  { name: "Helena Voss", role: "Witness", phone: "+1 555-0188", email: "h.voss@mail.com" },
  { name: "Judge Reeves", role: "Court", phone: "+1 555-0211", email: "reeves@court.gov" },
];

function ContactsPage() {
  return (
    <AppLayout title="Contacts" subtitle="Your network of allies">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map((c) => (
          <div key={c.name} className="rounded-xl border border-border bg-card p-5 shadow-noir flex items-start gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-gold text-gold-foreground font-bold">
              {c.name.split(" ").map(n => n[0]).join("").slice(0,2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold">{c.name}</div>
              <div className="text-xs text-gold uppercase tracking-wider mb-2">{c.role}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-2"><Phone className="h-3 w-3" /> {c.phone}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-2 truncate"><Mail className="h-3 w-3" /> {c.email}</div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
