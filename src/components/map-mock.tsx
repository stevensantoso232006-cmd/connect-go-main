import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";

export function MapMock({ height = 320, showRoute = true, showDriver = false }: { height?: number; showRoute?: boolean; showDriver?: boolean }) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border shadow-soft"
      style={{ height }}
    >
      {/* Map base */}
      <div className="absolute inset-0 bg-[oklch(0.95_0.02_220)] dark:bg-[oklch(0.22_0.03_240)]">
        {/* grid streets */}
        <svg className="absolute inset-0 h-full w-full opacity-60" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="oklch(0.85 0.02 220)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* main roads */}
          <path d="M 0 120 L 600 180" stroke="oklch(0.78 0.04 220)" strokeWidth="14" strokeLinecap="round" />
          <path d="M 80 0 L 200 400" stroke="oklch(0.78 0.04 220)" strokeWidth="12" strokeLinecap="round" />
          <path d="M 0 280 L 600 240" stroke="oklch(0.78 0.04 220)" strokeWidth="10" strokeLinecap="round" />
        </svg>
        {/* "parks" */}
        <div className="absolute left-[10%] top-[55%] h-16 w-24 rounded-2xl bg-[oklch(0.85_0.12_150)] opacity-70" />
        <div className="absolute right-[15%] top-[15%] h-12 w-20 rounded-xl bg-[oklch(0.85_0.12_150)] opacity-70" />
      </div>

      {showRoute && (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 320" preserveAspectRatio="none">
          <motion.path
            d="M 50 250 Q 150 200, 200 160 T 350 60"
            stroke="oklch(0.52 0.22 275)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="0 1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </svg>
      )}

      {/* Pickup */}
      <div className="absolute" style={{ left: "12%", bottom: "20%" }}>
        <div className="relative">
          <span className="absolute inset-0 -m-1 animate-pulse-ring rounded-full bg-primary/40" />
          <div className="relative grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
            <MapPin className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Destination */}
      <div className="absolute" style={{ right: "12%", top: "15%" }}>
        <div className="grid h-8 w-8 place-items-center rounded-full bg-success text-success-foreground shadow-elevated">
          <Navigation className="h-4 w-4" />
        </div>
      </div>

      {showDriver && (
        <motion.div
          className="absolute"
          initial={{ left: "20%", top: "60%" }}
          animate={{ left: ["20%", "40%", "55%"], top: ["60%", "45%", "30%"] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <div className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background shadow-elevated">
            🚗
          </div>
        </motion.div>
      )}
    </div>
  );
}
