import { createFileRoute } from "@tanstack/react-router";
import { Search, Filter, Star, Bike, Car as CarIcon } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { tripHistory, formatIDR } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History — Universal Ride" }] }),
  component: History,
});

function History() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "Completed" | "Cancelled">("all");
  const filtered = tripHistory.filter(
    (t) => (filter === "all" || t.status === filter) && (t.from.toLowerCase().includes(q.toLowerCase()) || t.to.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <AppShell>
      <PageHeader title="Order History" subtitle="All your trips, orders, and activity" />

      <Card className="mb-5 p-2">
        <div className="flex items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search trips by location..." className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
      </Card>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {(["all", "Completed", "Cancelled"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${filter === f ? "gradient-primary text-primary-foreground" : "border bg-card"}`}>
            {f === "all" ? "All" : f}
          </button>
        ))}
      </div>

      <Card className="divide-y p-0">
        {filtered.map((t) => (
          <div key={t.id} className="flex items-center gap-4 p-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent">
              {t.vehicle === "Bike" ? <Bike className="h-5 w-5" /> : <CarIcon className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate font-semibold">{t.from} → {t.to}</span>
                <Badge variant={t.status === "Completed" ? "default" : "destructive"} className="text-[10px]">{t.status}</Badge>
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{t.date}</span>
                <span>{t.vehicle}</span>
                {t.rating > 0 && <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-500 text-amber-500" />{t.rating}</span>}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{formatIDR(t.fare)}</div>
              <Button size="sm" variant="outline" className="mt-1">Rebook</Button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="p-10 text-center text-sm text-muted-foreground">No trips match your search.</div>}
      </Card>
    </AppShell>
  );
}
