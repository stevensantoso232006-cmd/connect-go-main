import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { MapPin, Navigation, Tag, Calendar, Sparkles, Users, Check, Loader2, Phone, MessageCircle, Share2, ShieldAlert, Star } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { MapMock } from "@/components/map-mock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { vehicles, savedPlaces, formatIDR, nearbyDrivers } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/ride")({
  head: () => ({ meta: [{ title: "Book a Ride — Universal Ride" }] }),
  component: Ride,
});

type Stage = "form" | "searching" | "found" | "tracking" | "completed" | "rating";

function Ride() {
  const nav = useNavigate();
  const [stage, setStage] = useState<Stage>("form");
  const [vehicle, setVehicle] = useState(vehicles[1]);
  const [from, setFrom] = useState("Home — Jl. Sudirman No. 12");
  const [to, setTo] = useState("");
  const [promo, setPromo] = useState("");
  const [rating, setRating] = useState(0);
  const driver = nearbyDrivers[0];

  const distance = 8.4;
  const eta = vehicle.eta;
  const surcharge = 3000;
  const discount = promo === "RIDE50" ? Math.floor(vehicle.price * 0.5) : 0;
  const total = vehicle.price + surcharge - discount;

  const book = () => {
    if (!to.trim()) { toast.error("Please enter destination"); return; }
    setStage("searching");
    setTimeout(() => setStage("found"), 2400);
    setTimeout(() => setStage("tracking"), 5000);
  };

  return (
    <AppShell>
      <PageHeader title="Book a Ride" subtitle="Choose your vehicle and confirm your trip" />

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="overflow-hidden p-0">
          <MapMock height={420} showDriver={stage === "tracking"} />
        </Card>

        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {stage === "form" && (
              <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Card className="p-5 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border bg-muted/30 px-3 py-2.5">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      <Input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Pickup location" className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border bg-muted/30 px-3 py-2.5">
                      <div className="h-3 w-3 rounded-sm bg-success" />
                      <Input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Where to?" className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {savedPlaces.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setTo(p.address)}
                        className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium hover:bg-accent"
                      >
                        <MapPin className="mr-1 inline h-3 w-3" />{p.name}
                      </button>
                    ))}
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold text-muted-foreground">VEHICLE</div>
                    <div className="space-y-2">
                      {vehicles.map((v) => (
                        <button
                          key={v.id}
                          onClick={() => setVehicle(v)}
                          className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                            vehicle.id === v.id ? "border-primary bg-accent/50 shadow-soft" : "border-transparent hover:bg-accent/30"
                          }`}
                        >
                          <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted text-2xl">{v.emoji}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{v.name}</span>
                              <Badge variant="outline" className="text-[10px]"><Users className="mr-1 h-2.5 w-2.5" />{v.capacity}</Badge>
                            </div>
                            <div className="truncate text-xs text-muted-foreground">{v.desc} · {v.eta} min</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold">{formatIDR(v.price)}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border px-3">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <Input value={promo} onChange={(e) => setPromo(e.target.value.toUpperCase())} placeholder="Promo code" className="border-0 bg-transparent shadow-none focus-visible:ring-0 px-0" />
                    </div>
                    <Button variant="outline" className="rounded-xl"><Calendar className="mr-2 h-4 w-4" />Schedule</Button>
                  </div>

                  <Card className="bg-muted/40 p-4 border-0">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Distance</span><span className="font-medium">{distance} km</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">ETA</span><span className="font-medium">{eta} min</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Base fare</span><span className="font-medium">{formatIDR(vehicle.price)}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Service fee</span><span className="font-medium">{formatIDR(surcharge)}</span></div>
                      {discount > 0 && <div className="flex justify-between text-success"><span>Promo discount</span><span className="font-medium">−{formatIDR(discount)}</span></div>}
                      <div className="border-t pt-2 mt-2 flex justify-between text-base font-bold"><span>Total</span><span>{formatIDR(total)}</span></div>
                    </div>
                  </Card>

                  <div className="flex items-center gap-2 rounded-xl bg-accent/50 p-3 text-xs">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span><b>AI Prediction:</b> Best price now — surge expected in 15 min.</span>
                  </div>

                  <Button onClick={book} className="h-12 w-full rounded-xl gradient-primary text-primary-foreground shadow-glow text-base font-semibold">
                    Confirm Booking · {formatIDR(total)}
                  </Button>
                </Card>
              </motion.div>
            )}

            {stage === "searching" && (
              <motion.div key="searching" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Card className="p-8 text-center">
                  <div className="relative mx-auto h-24 w-24">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/30" />
                    <span className="absolute inset-2 animate-pulse-ring rounded-full bg-primary/40" style={{ animationDelay: "0.3s" }} />
                    <div className="relative grid h-24 w-24 place-items-center rounded-full gradient-primary shadow-glow">
                      <Loader2 className="h-10 w-10 animate-spin text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-lg font-bold">Finding your driver…</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Estimated wait: under 2 min</p>
                  <div className="mt-6 flex justify-center gap-2 text-xs text-muted-foreground">
                    {nearbyDrivers.length} drivers nearby
                  </div>
                  <Button variant="outline" className="mt-6" onClick={() => setStage("form")}>Cancel search</Button>
                </Card>
              </motion.div>
            )}

            {stage === "found" && (
              <motion.div key="found" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <Card className="p-5">
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-success">
                    <Check className="h-4 w-4" /> Driver found!
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-accent text-3xl">{driver.avatar}</div>
                    <div className="flex-1">
                      <div className="font-bold">{driver.name}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" /> {driver.rating} · {driver.trips} trips
                      </div>
                      <div className="mt-1 text-sm">{driver.vehicle}</div>
                      <Badge variant="outline" className="mt-1">{driver.plate}</Badge>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <Button variant="outline" className="rounded-xl"><Phone className="h-4 w-4" /></Button>
                    <Button variant="outline" className="rounded-xl"><MessageCircle className="h-4 w-4" /></Button>
                    <Button variant="outline" className="rounded-xl"><Share2 className="h-4 w-4" /></Button>
                  </div>
                  <Button onClick={() => setStage("tracking")} className="mt-4 h-11 w-full rounded-xl gradient-primary text-primary-foreground">
                    Track ride →
                  </Button>
                </Card>
              </motion.div>
            )}

            {stage === "tracking" && (
              <motion.div key="tracking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground">Arriving in</div>
                      <div className="text-3xl font-extrabold text-gradient">3 min</div>
                    </div>
                    <Badge className="bg-success text-success-foreground">On the way</Badge>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div className="h-full gradient-primary" initial={{ width: 0 }} animate={{ width: "65%" }} transition={{ duration: 2 }} />
                  </div>
                  <div className="mt-4 flex items-center gap-3 border-t pt-4">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-accent text-2xl">{driver.avatar}</div>
                    <div className="flex-1">
                      <div className="text-sm font-bold">{driver.name}</div>
                      <div className="text-xs text-muted-foreground">{driver.vehicle} · {driver.plate}</div>
                    </div>
                    <Button size="icon" variant="outline" aria-label="Call"><Phone className="h-4 w-4" /></Button>
                    <Button size="icon" variant="outline" aria-label="Chat"><MessageCircle className="h-4 w-4" /></Button>
                  </div>
                </Card>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="h-11 rounded-xl"><Share2 className="mr-2 h-4 w-4" />Share trip</Button>
                  <Button variant="destructive" className="h-11 rounded-xl" onClick={() => nav({ to: "/sos" })}>
                    <ShieldAlert className="mr-2 h-4 w-4" />Emergency SOS
                  </Button>
                </div>
                <Button onClick={() => setStage("completed")} variant="outline" className="w-full">Complete trip (demo)</Button>
              </motion.div>
            )}

            {stage === "completed" && (
              <motion.div key="completed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="p-6 text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success text-success-foreground">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">Trip Completed</h3>
                  <p className="text-sm text-muted-foreground">Thanks for riding with us!</p>
                  <Card className="mt-5 bg-muted/40 p-4 text-left text-sm border-0 space-y-1.5">
                    <div className="flex justify-between"><span className="text-muted-foreground">From</span><span className="font-medium truncate ml-2">{from}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">To</span><span className="font-medium truncate ml-2">{to}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Distance</span><span className="font-medium">{distance} km</span></div>
                    <div className="flex justify-between border-t pt-2 mt-2 text-base font-bold"><span>Total paid</span><span>{formatIDR(total)}</span></div>
                  </Card>
                  <Button onClick={() => setStage("rating")} className="mt-5 h-11 w-full rounded-xl gradient-primary text-primary-foreground">Rate driver</Button>
                  <Button onClick={() => setStage("form")} variant="outline" className="mt-2 w-full">Rebook</Button>
                </Card>
              </motion.div>
            )}

            {stage === "rating" && (
              <motion.div key="rating" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="p-6 text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent text-3xl">{driver.avatar}</div>
                  <h3 className="mt-3 font-bold">Rate {driver.name}</h3>
                  <div className="mt-4 flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                        <Star className={`h-10 w-10 transition-colors ${n <= rating ? "fill-amber-500 text-amber-500" : "text-muted"}`} />
                      </button>
                    ))}
                  </div>
                  <textarea placeholder="Share your feedback..." className="mt-4 w-full rounded-xl border bg-muted/30 p-3 text-sm" rows={3} />
                  <Button onClick={() => { toast.success("Thanks for your feedback!"); setStage("form"); setTo(""); }} className="mt-4 h-11 w-full rounded-xl gradient-primary text-primary-foreground">
                    Submit
                  </Button>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}
