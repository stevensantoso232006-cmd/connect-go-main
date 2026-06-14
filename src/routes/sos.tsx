import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, Phone, MapPin, Heart, Users, Share2 } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/sos")({
  head: () => ({ meta: [{ title: "Emergency SOS — Universal Ride" }] }),
  component: SOS,
});

const contacts = [
  { name: "Mom", phone: "+62 812 1111 2222", relation: "Family" },
  { name: "Sarah", phone: "+62 812 3333 4444", relation: "Partner" },
  { name: "Dad", phone: "+62 812 5555 6666", relation: "Family" },
];

function SOS() {
  const [triggered, setTriggered] = useState(false);
  return (
    <AppShell>
      <PageHeader title="Emergency SOS" subtitle="Your safety, one tap away" />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="grid place-items-center p-10 text-center">
          <div>
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => { setTriggered(true); toast.error("SOS Activated — Sharing live location"); }}
              className="relative mx-auto grid h-44 w-44 place-items-center rounded-full bg-destructive text-destructive-foreground shadow-glow"
            >
              {triggered && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-destructive/40" />}
              <div className="relative">
                <ShieldAlert className="mx-auto h-14 w-14" />
                <div className="mt-2 text-lg font-bold">{triggered ? "SOS ACTIVE" : "Hold to SOS"}</div>
              </div>
            </motion.button>
            <p className="mt-6 max-w-xs text-sm text-muted-foreground">
              Activates emergency response, shares live location with contacts, and alerts our safety team.
            </p>
            {triggered && (
              <Button variant="outline" className="mt-4" onClick={() => setTriggered(false)}>Cancel SOS</Button>
            )}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-3 font-bold">Quick Contacts</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button variant="outline" className="h-auto justify-start gap-3 p-4"><Phone className="h-5 w-5 text-destructive" />
                <div className="text-left"><div className="font-bold">Police</div><div className="text-xs text-muted-foreground">110</div></div>
              </Button>
              <Button variant="outline" className="h-auto justify-start gap-3 p-4"><Heart className="h-5 w-5 text-destructive" />
                <div className="text-left"><div className="font-bold">Hospital</div><div className="text-xs text-muted-foreground">118</div></div>
              </Button>
              <Button variant="outline" className="h-auto justify-start gap-3 p-4"><ShieldAlert className="h-5 w-5 text-destructive" />
                <div className="text-left"><div className="font-bold">Fire Dept</div><div className="text-xs text-muted-foreground">113</div></div>
              </Button>
              <Button variant="outline" className="h-auto justify-start gap-3 p-4"><Users className="h-5 w-5 text-primary" />
                <div className="text-left"><div className="font-bold">UR Safety</div><div className="text-xs text-muted-foreground">24/7 Team</div></div>
              </Button>
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold">Emergency Contacts</h3>
              <Button size="sm" variant="outline">+ Add</Button>
            </div>
            <div className="space-y-2">
              {contacts.map((c) => (
                <div key={c.name} className="flex items-center gap-3 rounded-xl border p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-accent">{c.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.relation} · {c.phone}</div>
                  </div>
                  <Button size="icon" variant="ghost" aria-label="Call"><Phone className="h-4 w-4" /></Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 font-bold">Trip Safety Center</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button variant="outline" className="justify-start gap-2"><Share2 className="h-4 w-4" /> Share live trip</Button>
              <Button variant="outline" className="justify-start gap-2"><MapPin className="h-4 w-4" /> Share location</Button>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
