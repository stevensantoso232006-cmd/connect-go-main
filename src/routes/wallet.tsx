import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Wallet, Plus, Send, QrCode, ArrowUpRight, ArrowDownLeft, TrendingUp, CreditCard } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { transactions, spendingChart, formatIDR } from "@/lib/mock-data";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";
import { toast } from "sonner";

export const Route = createFileRoute("/wallet")({
  head: () => ({ meta: [{ title: "Wallet — Universal Ride" }] }),
  component: WalletPage,
});

function WalletPage() {
  const { walletBalance, addToWallet } = useApp();

  return (
    <AppShell>
      <PageHeader title="Universal Wallet" subtitle="Your money, your moves, your way" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Balance card */}
          <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <Card className="relative overflow-hidden border-0 gradient-primary text-primary-foreground p-6 shadow-glow">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-80">Available Balance</div>
                  <div className="mt-2 text-4xl font-extrabold">{formatIDR(walletBalance)}</div>
                  <div className="mt-2 flex items-center gap-1 text-xs opacity-80">
                    <TrendingUp className="h-3 w-3" /> +12% from last month
                  </div>
                </div>
                <Wallet className="h-12 w-12 opacity-30" />
              </div>
              <div className="relative mt-6 grid grid-cols-4 gap-2">
                {[
                  { icon: Plus, label: "Top Up", action: () => { addToWallet(500000); toast.success("Top-up successful: +Rp 500,000"); } },
                  { icon: Send, label: "Transfer", action: () => toast.success("Open transfer flow") },
                  { icon: QrCode, label: "QR Pay", action: () => toast.success("Scan QR to pay") },
                  { icon: CreditCard, label: "Cards", action: () => toast.success("Manage cards") },
                ].map((a) => (
                  <button key={a.label} onClick={a.action} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/15 py-3 text-xs font-semibold backdrop-blur hover:bg-white/25 transition-colors">
                    <a.icon className="h-4 w-4" />
                    {a.label}
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Spending */}
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-bold">Spending Analytics</h2>
                <p className="text-xs text-muted-foreground">Last 7 days</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">{formatIDR(spendingChart.reduce((s, d) => s + d.amount, 0) * 1000)}</div>
                <div className="text-xs text-muted-foreground">Total spent</div>
              </div>
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spendingChart}>
                  <defs>
                    <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.52 0.22 275)" />
                      <stop offset="100%" stopColor="oklch(0.65 0.2 280)" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.85 0.01 250)" />
                  <XAxis dataKey="day" stroke="currentColor" fontSize={11} />
                  <Tooltip cursor={{ fill: "oklch(0.95 0.01 250 / 0.5)" }} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }} />
                  <Bar dataKey="amount" fill="url(#barG)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Transactions */}
          <Card className="p-5">
            <h2 className="mb-4 font-bold">Transaction History</h2>
            <div className="divide-y">
              {transactions.map((t) => (
                <div key={t.id} className="flex items-center gap-3 py-3">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${t.amount > 0 ? "bg-success/15 text-success" : "bg-accent text-foreground"}`}>
                    {t.amount > 0 ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{t.title}</div>
                    <div className="text-xs text-muted-foreground">{t.date}</div>
                  </div>
                  <div className={`text-sm font-bold ${t.amount > 0 ? "text-success" : ""}`}>
                    {t.amount > 0 ? "+" : ""}{formatIDR(t.amount)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold">Payment Methods</h3>
            <div className="space-y-2">
              {[
                { name: "Visa •••• 4242", primary: true },
                { name: "Mastercard •••• 8821", primary: false },
                { name: "Bank Transfer", primary: false },
              ].map((m) => (
                <div key={m.name} className="flex items-center justify-between rounded-xl border p-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{m.name}</span>
                  </div>
                  {m.primary && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">PRIMARY</span>}
                </div>
              ))}
              <Button variant="outline" className="w-full"><Plus className="mr-2 h-4 w-4" />Add new card</Button>
            </div>
          </Card>

          <Card className="p-5 text-center">
            <div className="mx-auto grid h-32 w-32 place-items-center rounded-2xl bg-foreground p-3">
              <div className="h-full w-full bg-white" style={{
                backgroundImage: "repeating-linear-gradient(0deg, #000 0 6px, #fff 6px 12px), repeating-linear-gradient(90deg, transparent 0 6px, rgba(255,255,255,0.5) 6px 12px)",
              }} />
            </div>
            <h3 className="mt-3 font-bold">Your QR</h3>
            <p className="text-xs text-muted-foreground">Show to receive payments</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
