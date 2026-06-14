import { createFileRoute } from "@tanstack/react-router";
import { Trophy, Gift, Star, Crown, Award, TrendingUp } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { motion } from "motion/react";

export const Route = createFileRoute("/rewards")({
  head: () => ({ meta: [{ title: "Rewards — Universal Ride" }] }),
  component: Rewards,
});

const tiers = [
  { name: "Bronze", color: "from-amber-700 to-amber-900", min: 0 },
  { name: "Silver", color: "from-slate-400 to-slate-600", min: 1000 },
  { name: "Gold", color: "from-amber-400 to-yellow-500", min: 3000 },
  { name: "Platinum", color: "from-slate-300 to-slate-500", min: 5000 },
  { name: "Diamond", color: "from-cyan-400 to-blue-600", min: 10000 },
];

const rewards = [
  { name: "Free Ride up to Rp 30,000", cost: 500, icon: "🚗" },
  { name: "50% Off Food Delivery", cost: 800, icon: "🍔" },
  { name: "Rp 25,000 Wallet Credit", cost: 1200, icon: "💰" },
  { name: "Premium Ride Upgrade", cost: 1500, icon: "🚙" },
  { name: "Free Grocery Delivery (1 month)", cost: 2500, icon: "🛒" },
  { name: "Airport Lounge Pass", cost: 5000, icon: "✈️" },
];

const badges = [
  { name: "Early Bird", desc: "10 morning rides", icon: "🌅", unlocked: true },
  { name: "Foodie", desc: "25 food orders", icon: "🍽️", unlocked: true },
  { name: "Eco Warrior", desc: "20 EV rides", icon: "🌱", unlocked: true },
  { name: "Night Owl", desc: "15 late rides", icon: "🦉", unlocked: false },
  { name: "Globe Trotter", desc: "5 airport trips", icon: "✈️", unlocked: false },
  { name: "Loyal Rider", desc: "100 total rides", icon: "👑", unlocked: false },
];

const leaderboard = [
  { rank: 1, name: "Sarah K.", points: 12480, tier: "Diamond" },
  { rank: 2, name: "Michael T.", points: 9820, tier: "Diamond" },
  { rank: 3, name: "Alex Rivera", points: 3420, tier: "Gold", me: true },
  { rank: 4, name: "Lisa M.", points: 2890, tier: "Gold" },
  { rank: 5, name: "James W.", points: 2310, tier: "Silver" },
];

function Rewards() {
  const { user, rewardPoints } = useApp();
  const currentTier = tiers.find((t) => t.name === user.tier)!;
  const nextTier = tiers[tiers.indexOf(currentTier) + 1];
  const progress = nextTier ? ((rewardPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100 : 100;

  return (
    <AppShell>
      <PageHeader title="Rewards Center" subtitle="Earn points, unlock perks, climb the ranks" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Tier card */}
          <Card className={`relative overflow-hidden border-0 bg-gradient-to-br ${currentTier.color} text-white p-6 shadow-glow`}>
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="relative flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm opacity-90"><Crown className="h-4 w-4" /> {currentTier.name} Member</div>
                <div className="mt-2 text-5xl font-extrabold">{rewardPoints.toLocaleString()}</div>
                <div className="text-sm opacity-80">Reward Points</div>
              </div>
              <Trophy className="h-20 w-20 opacity-30" />
            </div>
            {nextTier && (
              <div className="relative mt-6">
                <div className="mb-2 flex justify-between text-xs opacity-90">
                  <span>{currentTier.name}</span>
                  <span>{nextTier.min - rewardPoints} pts to {nextTier.name}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/20">
                  <motion.div className="h-full bg-white" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1 }} />
                </div>
              </div>
            )}
          </Card>

          {/* Tier ladder */}
          <Card className="p-5">
            <h2 className="mb-4 font-bold">Membership Tiers</h2>
            <div className="grid grid-cols-5 gap-2">
              {tiers.map((t) => (
                <div key={t.name} className={`rounded-xl p-3 text-center text-white ${user.tier === t.name ? "ring-2 ring-primary ring-offset-2" : ""} bg-gradient-to-br ${t.color}`}>
                  <Crown className="mx-auto h-5 w-5" />
                  <div className="mt-1 text-xs font-bold">{t.name}</div>
                  <div className="text-[10px] opacity-80">{t.min}+ pts</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Redeem */}
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">Reward Redemption</h2>
              <Gift className="h-4 w-4 text-primary" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {rewards.map((r) => (
                <div key={r.name} className="flex items-center gap-3 rounded-xl border p-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-2xl">{r.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-sm font-semibold">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.cost.toLocaleString()} pts</div>
                  </div>
                  <Button size="sm" disabled={rewardPoints < r.cost} className="gradient-primary text-primary-foreground disabled:opacity-50">
                    Redeem
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Badges */}
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <h2 className="font-bold">Achievement Badges</h2>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {badges.map((b) => (
                <div key={b.name} className={`rounded-xl border p-3 text-center ${b.unlocked ? "" : "opacity-40 grayscale"}`}>
                  <div className="text-3xl">{b.icon}</div>
                  <div className="mt-1 text-xs font-bold">{b.name}</div>
                  <div className="text-[10px] text-muted-foreground">{b.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Leaderboard */}
        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-bold">Leaderboard</h2>
          </div>
          <div className="space-y-2">
            {leaderboard.map((u) => (
              <div key={u.rank} className={`flex items-center gap-3 rounded-xl p-3 ${u.me ? "gradient-primary text-primary-foreground shadow-glow" : "border"}`}>
                <div className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold ${u.me ? "bg-white/20" : "bg-accent"}`}>
                  {u.rank <= 3 ? ["🥇", "🥈", "🥉"][u.rank - 1] : u.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-sm font-semibold">{u.name}{u.me && " (You)"}</div>
                  <div className={`text-xs ${u.me ? "opacity-80" : "text-muted-foreground"}`}>{u.tier}</div>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Star className="h-3 w-3" /> {u.points.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
