import { createFileRoute } from "@tanstack/react-router";
import { Car, DollarSign, Star, TrendingUp, Clock, Power } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { earnings, tripHistory, formatIDR } from "@/lib/mock-data";
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from "recharts";
import { useState } from "react";

export const Route = createFileRoute("/driver")({
  head: () => ({ meta: [{ title: "Driver Dashboard — Universal Ride" }] }),
  component: Driver,
});

function Driver() {
  const [online, setOnline] = useState(true);
  const today = 540000;
  const weekly = earnings.reduce((s, d) => s + d.amount, 0);

  return (
    <AppShell>
      <PageHeader
        title="Driver Dashboard"
        subtitle="Manage your shifts, earnings, and ride requests"
        action={
          <Card className="flex items-center gap-3 px-4 py-2">
            <Power className={`h-4 w-4 ${online ? "text-success" : "text-muted-foreground"}`} />
            <span className="text-sm font-semibold">{online ? "Online" : "Offline"}</span>
            <Switch checked={online} onCheckedChange={setOnline} />
          </Card>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Stat icon={DollarSign} label="Today" value={formatIDR(today)} delta="+18%" color="from-emerald-500 to-teal-500" />
        <Stat icon={TrendingUp} label="This Week" value={formatIDR(weekly)} delta="+24%" color="from-indigo-500 to-purple-500" />
        <Stat icon={Car} label="Trips Today" value="14" delta="+3" color="from-sky-500 to-blue-500" />
        <Stat icon={Star} label="Rating" value="4.92" delta="+0.04" color="from-amber-500 to-orange-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="mb-4 font-bold">Weekly Earnings</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earnings}>
                  <defs>
                    <linearGradient id="earnG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.52 0.22 275)" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="oklch(0.52 0.22 275)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.85 0.01 250)" />
                  <XAxis dataKey="day" stroke="currentColor" fontSize={11} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }} formatter={(v: number) => formatIDR(v)} />
                  <Area type="monotone" dataKey="amount" stroke="oklch(0.52 0.22 275)" strokeWidth={3} fill="url(#earnG)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">Recent Trips</h2>
              <Badge>{tripHistory.length} this week</Badge>
            </div>
            <div className="divide-y">
              {tripHistory.map((t) => (
                <div key={t.id} className="flex items-center gap-3 py-3">
                  <Car className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-sm font-semibold">{t.from} → {t.to}</div>
                    <div className="text-xs text-muted-foreground">{t.date}</div>
                  </div>
                  <div className="text-sm font-bold text-success">+{formatIDR(t.fare)}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-3 font-bold">Incoming Requests</h3>
            <div className="space-y-3">
              {[
                { name: "Tina W.", from: "Plaza Senayan", to: "Kemang", fare: 32000, distance: "5.2 km" },
                { name: "Reza P.", from: "Office", to: "Bandara", fare: 145000, distance: "22.4 km" },
              ].map((r) => (
                <Card key={r.name} className="border-primary/30 bg-accent/30 p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{r.name}</div>
                    <div className="font-bold text-success">{formatIDR(r.fare)}</div>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{r.from} → {r.to} · {r.distance}</div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">Decline</Button>
                    <Button size="sm" className="flex-1 gradient-primary text-primary-foreground">Accept</Button>
                  </div>
                </Card>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 font-bold">Performance</h3>
            <div className="space-y-3">
              {[{ k: "Acceptance Rate", v: "94%" }, { k: "Cancellation", v: "2%" }, { k: "On-time", v: "98%" }, { k: "Online hours", v: "42h / wk" }].map((p) => (
                <div key={p.k} className="flex justify-between border-b pb-2 text-sm last:border-0">
                  <span className="text-muted-foreground">{p.k}</span>
                  <span className="font-bold">{p.v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ icon: Icon, label, value, delta, color }: any) {
  return (
    <Card className="overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="mt-1 text-xl font-extrabold">{value}</div>
          <div className="mt-1 flex items-center gap-1 text-xs text-success">
            <TrendingUp className="h-3 w-3" /> {delta}
          </div>
        </div>
        <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${color} text-white`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
