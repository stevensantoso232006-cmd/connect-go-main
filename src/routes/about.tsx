import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Target, Heart, Users, Globe, Award } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Universal Ride" }] }),
  component: About,
});

const team = [
  { name: "Maya Chen", role: "CEO & Co-founder", avatar: "👩‍💼" },
  { name: "David Park", role: "CTO & Co-founder", avatar: "🧑‍💻" },
  { name: "Aisha Khan", role: "Head of Operations", avatar: "👩‍🔬" },
  { name: "Rafa Putra", role: "Head of Product", avatar: "🧑‍🎨" },
];

const values = [
  { icon: Heart, title: "Rider First", desc: "Every decision starts with our riders' safety and joy." },
  { icon: Sparkles, title: "Move Fast", desc: "We ship boldly and learn quickly — like the city we serve." },
  { icon: Globe, title: "Sustainable", desc: "Electric fleet expansion and carbon-aware routing." },
  { icon: Award, title: "Driver Dignity", desc: "Fair earnings, transparency, and growth for every driver." },
];

function About() {
  return (
    <AppShell>
      <PageHeader title="About Universal Ride" subtitle="Moving Life Faster, Smarter, Better." />

      <div className="relative mb-8 overflow-hidden rounded-3xl gradient-mesh p-8 sm:p-12">
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
          We're building the <span className="text-gradient">mobility super app</span> of Southeast Asia.
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Founded in 2021, Universal Ride started as a humble ride-hailing app for students. Today it's a full ecosystem — rides, food, grocery, payments and rewards — used by 27 million people across 14 cities.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6">
          <Target className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold">Mission</h3>
          <p className="mt-2 text-sm text-muted-foreground">Unlock the freedom of movement for every person and business in our cities — faster, smarter, and more affordable than ever before.</p>
        </Card>
        <Card className="p-6">
          <Sparkles className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold">Vision</h3>
          <p className="mt-2 text-sm text-muted-foreground">A connected mobility network where every ride is electric, every driver is empowered, and every transaction is one tap away.</p>
        </Card>
        <Card className="p-6">
          <Heart className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold">Story</h3>
          <p className="mt-2 text-sm text-muted-foreground">Born in a college dorm in Jakarta, scaled across 14 cities, backed by leading global investors. We're just getting started.</p>
        </Card>
      </div>

      <h2 className="mb-4 mt-10 text-xl font-bold">Core Values</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <Card key={v.title} className="p-5">
            <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground"><v.icon className="h-5 w-5" /></div>
            <h4 className="mt-3 font-bold">{v.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-xl font-bold">Leadership Team</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <Card key={m.name} className="p-5 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent text-4xl">{m.avatar}</div>
            <div className="mt-3 font-bold">{m.name}</div>
            <div className="text-xs text-muted-foreground">{m.role}</div>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-xl font-bold">By the numbers</h2>
      <div className="grid gap-4 sm:grid-cols-4">
        {[{ k: "27M+", v: "Active users" }, { k: "4.1K", v: "Driver partners" }, { k: "14", v: "Cities" }, { k: "184M", v: "Trips completed" }].map((s) => (
          <Card key={s.k} className="p-5 text-center">
            <div className="text-3xl font-extrabold text-gradient">{s.k}</div>
            <div className="text-xs text-muted-foreground">{s.v}</div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
