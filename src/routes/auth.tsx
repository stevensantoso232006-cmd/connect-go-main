import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Mail, Phone, Lock, Car, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — Universal Ride" }] }),
  component: Auth,
});

function passwordStrength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

function Auth() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const strength = passwordStrength(pw);
  const strengthLabel = ["Too weak", "Weak", "Fair", "Strong", "Excellent"][strength];
  const strengthColor = ["bg-destructive", "bg-destructive", "bg-warning", "bg-primary", "bg-success"][strength];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "phone" && !otpSent) {
      setOtpSent(true);
      toast.success("OTP sent to your phone", { description: "Use 1234 to continue (demo)" });
      return;
    }
    toast.success(mode === "register" ? "Account created!" : "Welcome back!");
    nav({ to: "/home" });
  };

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left visual */}
      <div className="relative hidden overflow-hidden gradient-mesh lg:block">
        <div className="absolute inset-0 grid place-items-center p-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-primary shadow-glow">
                <Car className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="text-xl font-bold">Universal Ride</div>
            </div>
            <h2 className="mt-16 max-w-md text-5xl font-extrabold leading-tight">
              Your <span className="text-gradient">city</span>.<br />One app.<br />Endless journeys.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Join 27M+ riders moving smarter every day with ride-hailing, food, grocery, payments and rewards in one place.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[{ k: "27M+", v: "Riders" }, { k: "4.1k", v: "Drivers" }, { k: "4.9★", v: "Rating" }].map((s) => (
                <div key={s.k} className="glass rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-gradient">{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="grid place-items-center p-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <div className="lg:hidden mb-8 flex items-center justify-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl gradient-primary shadow-glow">
              <Car className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="text-lg font-bold">Universal Ride</div>
          </div>

          <h1 className="text-3xl font-extrabold">
            {mode === "login" ? "Welcome back" : mode === "register" ? "Create account" : "Reset password"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "forgot" ? "We'll send a reset link to your email." : "Sign in to continue your journey."}
          </p>

          {mode !== "forgot" && (
            <Tabs value={method} onValueChange={(v) => setMethod(v as "email" | "phone")} className="mt-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="email"><Mail className="mr-2 h-4 w-4" />Email</TabsTrigger>
                <TabsTrigger value="phone"><Phone className="mr-2 h-4 w-4" />Phone</TabsTrigger>
              </TabsList>
              <TabsContent value="email" className="mt-5">
                <form onSubmit={submit} className="space-y-4">
                  {mode === "register" && (
                    <div>
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" placeholder="Alex Rivera" className="mt-1.5 h-11" />
                    </div>
                  )}
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" className="mt-1.5 h-11" />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPw ? "text" : "password"}
                        value={pw}
                        onChange={(e) => setPw(e.target.value)}
                        placeholder="••••••••"
                        className="mt-1.5 h-11 pr-10"
                      />
                      <button
                        type="button"
                        aria-label={showPw ? "Hide password" : "Show password"}
                        onClick={() => setShowPw((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/3 text-muted-foreground"
                      >
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {mode === "register" && pw && (
                      <div className="mt-2">
                        <div className="flex gap-1">
                          {[0, 1, 2, 3].map((i) => (
                            <div key={i} className={`h-1 flex-1 rounded-full ${i < strength ? strengthColor : "bg-muted"}`} />
                          ))}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">Strength: {strengthLabel}</div>
                      </div>
                    )}
                  </div>
                  <Button type="submit" className="h-11 w-full gradient-primary text-primary-foreground shadow-glow">
                    {mode === "login" ? "Sign In" : "Create Account"}
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="phone" className="mt-5">
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <Label htmlFor="phone">Phone number</Label>
                    <Input id="phone" type="tel" placeholder="+62 812 3456 7890" className="mt-1.5 h-11" />
                  </div>
                  {otpSent && (
                    <div>
                      <Label htmlFor="otp">OTP Code</Label>
                      <Input id="otp" inputMode="numeric" maxLength={4} placeholder="1234" className="mt-1.5 h-11 tracking-[0.5em] text-center text-lg font-bold" />
                      <button type="button" className="mt-2 text-xs text-primary">Resend in 30s</button>
                    </div>
                  )}
                  <Button type="submit" className="h-11 w-full gradient-primary text-primary-foreground shadow-glow">
                    {otpSent ? "Verify & Continue" : "Send OTP"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          )}

          {mode === "forgot" && (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="recover">Email</Label>
                <Input id="recover" type="email" placeholder="you@example.com" className="mt-1.5 h-11" />
              </div>
              <Button type="submit" className="h-11 w-full gradient-primary text-primary-foreground shadow-glow">
                Send Reset Link
              </Button>
            </form>
          )}

          <div className="mt-5 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or continue with</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Button variant="outline" className="h-11" aria-label="Google"><Lock className="h-4 w-4" /></Button>
            <Button variant="outline" className="h-11" aria-label="Apple">🍎</Button>
            <Button variant="outline" className="h-11" aria-label="Facebook">f</Button>
          </div>

          <div className="mt-6 text-center text-sm">
            {mode === "login" && (
              <>
                <button onClick={() => setMode("forgot")} className="text-primary hover:underline">Forgot password?</button>
                <div className="mt-3 text-muted-foreground">
                  No account? <button onClick={() => setMode("register")} className="font-semibold text-primary hover:underline">Sign up</button>
                </div>
              </>
            )}
            {mode === "register" && (
              <div className="text-muted-foreground">
                Already have one? <button onClick={() => setMode("login")} className="font-semibold text-primary hover:underline">Sign in</button>
              </div>
            )}
            {mode === "forgot" && (
              <button onClick={() => setMode("login")} className="text-primary hover:underline">Back to sign in</button>
            )}
          </div>

          <div className="mt-6 text-center">
            <Link to="/home" className="text-xs text-muted-foreground hover:underline">Continue as guest</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
