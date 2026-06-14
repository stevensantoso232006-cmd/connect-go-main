import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Zap, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Welcome — Universal Ride" }] }),
  component: Onboarding,
});

const slides = [
  { icon: Zap, title: "Fast Transportation", desc: "Book a ride in seconds with smart driver matching that finds the closest available driver around you.", color: "from-indigo-500 to-purple-500" },
  { icon: MapPin, title: "Real-Time Tracking", desc: "Follow your driver live on the map. Share your trip with loved ones for added peace of mind.", color: "from-emerald-500 to-teal-500" },
  { icon: ShieldCheck, title: "Safe Travel Experience", desc: "Verified drivers, emergency SOS, in-app chat, and 24/7 support keep you protected on every trip.", color: "from-amber-500 to-orange-500" },
];

function Onboarding() {
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const Slide = slides[i];
  const Icon = Slide.icon;

  return (
    <div className="grid min-h-dvh place-items-center bg-background px-6">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <div className={`mx-auto grid h-40 w-40 place-items-center rounded-[2.5rem] bg-gradient-to-br ${Slide.color} shadow-glow animate-float`}>
              <Icon className="h-20 w-20 text-white" />
            </div>
            <h2 className="mt-10 text-3xl font-extrabold">{Slide.title}</h2>
            <p className="mt-3 text-muted-foreground">{Slide.desc}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-2 bg-muted"}`}
            />
          ))}
        </div>

        <div className="mt-10 flex gap-3">
          {i > 0 && (
            <Button variant="outline" className="flex-1 h-12 rounded-xl" onClick={() => setI(i - 1)}>Back</Button>
          )}
          {i < slides.length - 1 ? (
            <Button className="flex-1 h-12 rounded-xl gradient-primary text-primary-foreground shadow-glow" onClick={() => setI(i + 1)}>
              Next
            </Button>
          ) : (
            <Button className="flex-1 h-12 rounded-xl gradient-primary text-primary-foreground shadow-glow" onClick={() => nav({ to: "/auth" })}>
              Get Started
            </Button>
          )}
        </div>

        <button onClick={() => nav({ to: "/auth" })} className="mt-6 block w-full text-center text-sm text-muted-foreground hover:text-foreground">
          Skip
        </button>
      </div>
    </div>
  );
}
