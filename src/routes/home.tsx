import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Car, UtensilsCrossed, ShoppingBasket, Wallet, Gift, Search, MapPin, Bike, TrendingUp, Leaf, Sparkles, Clock } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { MapMock } from "@/components/map-mock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/context/app-context";
import { promotions, nearbyDrivers, savedPlaces, tripHistory, formatIDR } from "@/lib/mock-data";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Home — Universal Ride" },
      { name: "description", content: "Your mobility command center: rides, food, grocery, wallet and rewards." },
    ],
  }),
  component: Home,
});

const quickActions = [
  { to: "/ride", label: "Ride", icon: Car, color: "from-indigo-500 to-purple-500" },
  { to: "/food", label: "Food", icon: UtensilsCrossed, color: "from-orange-500 to-red-500" },
  { to: "/grocery", label: "Grocery", icon: ShoppingBasket, color: "from-emerald-500 to-teal-500" },
  { to: "/wallet", label: "Wallet", icon: Wallet, color: "from-sky-500 to-blue-500" },
  { to: "/rewards", label: "Rewards", icon: Gift, color: "from-amber-500 to-yellow-500" },
];

function Home() {
  const { user, walletBalance, rewardPoints } = useApp();

  return (
    <AppShell>
      <PageHeader title={`Good morning, ${user.name.split(" ")[0]} 👋`} subtitle="Where would you like to go today?" />

      {/* Search bar */}
      <Card className="mb-6 p-2">
        <div className="flex items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search destinations, restaurants, products..." className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
          <Link to="/ride" className="rounded-lg gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go</Link>
        </div>
      </Card>

      {/* Quick actions */}
      <div className="mb-6 grid grid-cols-5 gap-2 sm:gap-4">
        {quickActions.map((a, idx) => {
          const Icon = a.icon;
          return (
            <motion.div key={a.to} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: idx * 0.05 }}>
              <Link to={a.to} className="flex flex-col items-center gap-2">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${a.color} shadow-elevated transition-transform hover:scale-105 sm:h-16 sm:w-16`}>
                  <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                </div>
                <span className="text-xs font-medium">{a.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map + nearby */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden p-0">
            <MapMock height={300} showDriver />
            <div className="flex items-center justify-between p-4">
              <div>
                <div className="text-sm font-semibold">Nearby Drivers</div>
                <div className="text-xs text-muted-foreground">{nearbyDrivers.length} drivers within 1.5 km</div>
              </div>
              <Link to="/ride" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Book now</Link>
            </div>
          </Card>

          {/* Promotions */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">Current Promotions</h2>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {promotions.map((p) => (
                <Card key={p.id} className={`overflow-hidden bg-gradient-to-br ${p.color} text-white p-5 border-0`}>
                  <Badge className="bg-white/20 text-white border-0">{p.code}</Badge>
                  <div className="mt-6 text-lg font-bold">{p.title}</div>
                  <button className="mt-3 text-xs underline">Apply now →</button>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">Recent Activity</h2>
              <Link to="/history" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <Card className="divide-y p-0">
              {tripHistory.slice(0, 3).map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent">
                    {t.vehicle === "Bike" ? <Bike className="h-5 w-5" /> : <Car className="h-5 w-5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{t.from} → {t.to}</div>
                    <div className="text-xs text-muted-foreground">{t.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold">{formatIDR(t.fare)}</div>
                    <Badge variant={t.status === "Completed" ? "default" : "destructive"} className="text-[10px]">{t.status}</Badge>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Wallet card */}
          <Link to="/wallet">
            <Card className="overflow-hidden border-0 gradient-primary text-primary-foreground p-5 shadow-glow">
              <div className="flex items-center justify-between text-xs opacity-80">
                <span>Universal Wallet</span>
                <Wallet className="h-4 w-4" />
              </div>
              <div className="mt-3 text-3xl font-extrabold">{formatIDR(walletBalance)}</div>
              <div className="mt-1 text-xs opacity-80">Available balance</div>
              <div className="mt-4 flex gap-2">
                <div className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">Top Up</div>
                <div className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">Transfer</div>
                <div className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold">QR Pay</div>
              </div>
            </Card>
          </Link>

          {/* Rewards */}
          <Link to="/rewards">
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-semibold">Gold Member</span>
                </div>
                <Badge className="bg-amber-500/15 text-amber-700 border-0">{user.tier}</Badge>
              </div>
              <div className="mt-3 text-2xl font-extrabold text-gradient">{rewardPoints.toLocaleString()} pts</div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[68%] gradient-primary" />
              </div>
              <div className="mt-2 text-xs text-muted-foreground">1,580 pts to Platinum</div>
            </Card>
          </Link>

          {/* Saved places */}
          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold">Saved Places</span>
            </div>
            <div className="space-y-3">
              {savedPlaces.map((p) => (
                <div key={p.id} className="flex items-start gap-3">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-xs">📍</div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{p.address}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Carbon */}
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-success" />
              <span className="text-sm font-semibold">Carbon Footprint</span>
            </div>
            <div className="text-2xl font-extrabold">−4.8 kg</div>
            <div className="text-xs text-muted-foreground">CO₂ saved this month with EV rides</div>
            <div className="mt-3 flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" /> 18% better than last month
            </div>
          </Card>

          {/* Schedule */}
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold">Schedule a Ride</span>
            </div>
            <div className="text-xs text-muted-foreground">Plan ahead and we'll match a driver right on time.</div>
            <Link to="/ride" className="mt-3 inline-block rounded-lg bg-accent px-3 py-2 text-xs font-semibold">Schedule now →</Link>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
