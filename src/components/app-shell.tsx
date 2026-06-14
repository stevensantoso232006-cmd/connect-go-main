import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Car, Wallet, Trophy, User, Bell, Menu, Moon, Sun, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { useApp } from "@/context/app-context";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/ride", label: "Ride", icon: Car },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/rewards", label: "Rewards", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
];

const sideLinks = [
  { to: "/home", label: "Home" },
  { to: "/ride", label: "Book a Ride" },
  { to: "/food", label: "Food Delivery" },
  { to: "/grocery", label: "Grocery" },
  { to: "/wallet", label: "Universal Wallet" },
  { to: "/rewards", label: "Rewards Center" },
  { to: "/history", label: "Order History" },
  { to: "/notifications", label: "Notifications" },
  { to: "/sos", label: "Emergency SOS" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
  { to: "/accessibility", label: "Accessibility" },
  { to: "/driver", label: "Driver Dashboard" },
  { to: "/admin", label: "Admin Dashboard" },
  { to: "/help", label: "Help Center" },
  { to: "/about", label: "About Us" },
];

export function AppShell({ children, title, hideBottomNav }: { children: ReactNode; title?: string; hideBottomNav?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-40 glass-strong border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-primary shadow-glow">
                  <Car className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-base font-bold">Universal Ride</div>
                  <div className="text-xs text-muted-foreground">Moving life faster</div>
                </div>
              </div>
              <nav className="flex flex-col gap-1">
                {sideLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent transition-colors"
                    activeProps={{ className: "rounded-xl px-3 py-2.5 text-sm font-bold bg-accent text-accent-foreground" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          <Link to="/home" className="flex min-w-0 items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-primary shadow-glow">
              <Car className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="hidden min-w-0 sm:block">
              <div className="truncate text-sm font-bold leading-tight">Universal Ride</div>
              <div className="truncate text-[10px] text-muted-foreground leading-tight">Moving life faster, smarter, better.</div>
            </div>
          </Link>

          {title && <h1 className="ml-2 truncate text-base font-semibold sm:ml-4">{title}</h1>}

          <div className="ml-auto flex items-center gap-1">
            <Button asChild variant="ghost" size="icon" aria-label="Emergency SOS">
              <Link to="/sos"><ShieldAlert className="h-5 w-5 text-destructive" /></Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Notifications">
              <Link to="/notifications"><Bell className="h-5 w-5" /></Link>
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className={`mx-auto max-w-7xl px-4 py-6 ${hideBottomNav ? "" : "pb-28"}`}>{children}</main>

      {!hideBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 glass-strong border-t md:hidden">
          <div className="mx-auto grid max-w-md grid-cols-5">
            {navItems.map((item) => {
              const active = pathname === item.to;
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="relative flex flex-col items-center gap-1 py-3 text-xs">
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-x-3 top-1 h-1 rounded-full gradient-primary"
                    />
                  )}
                  <Icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={active ? "font-semibold text-primary" : "text-muted-foreground"}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
