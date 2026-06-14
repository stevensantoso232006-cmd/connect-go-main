import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Car } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Universal Ride — Moving Life Faster, Smarter, Better." },
      { name: "description", content: "Modern mobility super app: rides, food, grocery, wallet, rewards." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const nav = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => nav({ to: "/onboarding" }), 2400);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-background gradient-mesh">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto grid h-24 w-24 place-items-center rounded-3xl gradient-primary shadow-glow"
        >
          <Car className="h-12 w-12 text-primary-foreground" />
        </motion.div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-4xl font-extrabold tracking-tight"
        >
          Universal <span className="text-gradient">Ride</span>
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-2 text-sm text-muted-foreground"
        >
          Moving Life Faster, Smarter, Better.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex justify-center gap-1.5"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </motion.div>
        <Link to="/home" className="mt-10 inline-block text-xs text-muted-foreground underline">Skip intro</Link>
      </div>
    </div>
  );
}
