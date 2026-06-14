import { createFileRoute } from "@tanstack/react-router";
import { Search, Plus, ShoppingBasket } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { groceryCategories, groceryProducts, formatIDR } from "@/lib/mock-data";
import { useApp } from "@/context/app-context";
import { motion } from "motion/react";

export const Route = createFileRoute("/grocery")({
  head: () => ({ meta: [{ title: "Grocery — Universal Ride" }] }),
  component: Grocery,
});

function Grocery() {
  const { addToCart, cart } = useApp();

  return (
    <AppShell>
      <PageHeader
        title="Grocery Delivery"
        subtitle="Fresh essentials at your door in 30 minutes"
        action={
          <Button className="gap-2 gradient-primary text-primary-foreground shadow-glow">
            <ShoppingBasket className="h-4 w-4" /> Cart ({cart.length})
          </Button>
        }
      />

      <Card className="mb-5 p-2">
        <div className="flex items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-bold">Categories</h2>
        <div className="mb-8 grid grid-cols-4 gap-3 sm:grid-cols-8">
          {groceryCategories.map((c, i) => (
            <motion.button key={c.id} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-4 hover:bg-accent hover:shadow-soft transition-all">
              <div className="text-3xl">{c.icon}</div>
              <div className="text-xs font-semibold">{c.name}</div>
              <div className="text-[10px] text-muted-foreground">{c.count} items</div>
            </motion.button>
          ))}
        </div>
      </div>

      <h2 className="mb-3 text-lg font-bold">Trending Products</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {groceryProducts.map((p, i) => (
          <motion.div key={p.id} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
            <Card className="overflow-hidden p-0">
              <div className="grid h-32 place-items-center bg-gradient-to-br from-emerald-400/20 to-teal-400/20 text-6xl">{p.image}</div>
              <div className="p-3">
                <div className="text-xs text-muted-foreground">{p.category}</div>
                <div className="truncate text-sm font-semibold">{p.name}</div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold">{formatIDR(p.price)}</div>
                    <div className="text-[10px] text-muted-foreground">{p.unit}</div>
                  </div>
                  <Button size="icon" onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })} className="h-8 w-8 rounded-full gradient-primary text-primary-foreground">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </AppShell>
  );
}
