import { createFileRoute } from "@tanstack/react-router";
import { Search, Star, Clock, Plus, Minus, ShoppingBag } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { restaurants, formatIDR } from "@/lib/mock-data";
import { useApp } from "@/context/app-context";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "motion/react";

export const Route = createFileRoute("/food")({
  head: () => ({ meta: [{ title: "Food Delivery — Universal Ride" }] }),
  component: Food,
});

const categories = ["All", "Promo", "Trending", "New", "Healthy", "Premium", "Popular"];

const menuItems = [
  { id: "m1", name: "Tonkotsu Ramen", price: 65000, image: "🍜" },
  { id: "m2", name: "Chicken Karaage", price: 38000, image: "🍗" },
  { id: "m3", name: "Gyoza (6pc)", price: 32000, image: "🥟" },
  { id: "m4", name: "Matcha Cheesecake", price: 28000, image: "🍰" },
];

function Food() {
  const { cart, addToCart, updateCart } = useApp();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <AppShell>
      <PageHeader
        title="Food Delivery"
        subtitle="Hot meals, delivered fast"
        action={
          <Sheet>
            <SheetTrigger asChild>
              <Button className="gap-2 gradient-primary text-primary-foreground shadow-glow">
                <ShoppingBag className="h-4 w-4" /> Cart ({cart.length})
              </Button>
            </SheetTrigger>
            <SheetContent className="w-96">
              <SheetHeader><SheetTitle>Your Cart</SheetTitle></SheetHeader>
              {cart.length === 0 ? (
                <div className="mt-10 text-center text-sm text-muted-foreground">Your cart is empty</div>
              ) : (
                <div className="mt-6 space-y-3">
                  {cart.map((i) => (
                    <div key={i.id} className="flex items-center gap-3 rounded-xl border p-3">
                      <div className="text-2xl">{i.image}</div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-sm font-semibold">{i.name}</div>
                        <div className="text-xs text-muted-foreground">{formatIDR(i.price)}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateCart(i.id, i.qty - 1)}><Minus className="h-3 w-3" /></Button>
                        <span className="w-6 text-center text-sm font-bold">{i.qty}</span>
                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateCart(i.id, i.qty + 1)}><Plus className="h-3 w-3" /></Button>
                      </div>
                    </div>
                  ))}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-sm"><span>Subtotal</span><span className="font-bold">{formatIDR(total)}</span></div>
                    <div className="flex justify-between text-sm"><span>Delivery</span><span className="font-bold">{formatIDR(8000)}</span></div>
                    <div className="mt-2 flex justify-between border-t pt-2 text-base font-bold"><span>Total</span><span>{formatIDR(total + 8000)}</span></div>
                    <Button className="mt-4 h-11 w-full rounded-xl gradient-primary text-primary-foreground">Checkout</Button>
                  </div>
                </div>
              )}
            </SheetContent>
          </Sheet>
        }
      />

      <Card className="mb-5 p-2">
        <div className="flex items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search restaurants or dishes..." className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
      </Card>

      <div className="mb-5 flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((c, i) => (
          <button key={c} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === 0 ? "gradient-primary text-primary-foreground" : "bg-card border hover:bg-accent"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mb-3 text-lg font-bold">Restaurants near you</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {restaurants.map((r, i) => (
              <motion.div key={r.id} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <Card className="overflow-hidden p-0 hover:shadow-elevated transition-shadow">
                  <div className="relative grid h-32 place-items-center bg-gradient-to-br from-orange-400/20 to-red-400/20 text-7xl">
                    {r.image}
                    <Badge className="absolute left-3 top-3">{r.tag}</Badge>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold">{r.name}</h3>
                        <p className="text-xs text-muted-foreground">{r.cuisine}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" /> {r.rating}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {r.eta}</span>
                      <span>Delivery {formatIDR(r.delivery)}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-bold">Popular Items</h2>
          <Card className="divide-y p-0">
            {menuItems.map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-4">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-accent text-3xl">{m.image}</div>
                <div className="flex-1 min-w-0">
                  <div className="truncate font-semibold">{m.name}</div>
                  <div className="text-sm text-muted-foreground">{formatIDR(m.price)}</div>
                </div>
                <Button size="sm" onClick={() => addToCart({ id: m.id, name: m.name, price: m.price, image: m.image })} className="rounded-full gradient-primary text-primary-foreground">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
