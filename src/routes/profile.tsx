import { createFileRoute } from "@tanstack/react-router";
import { User, Mail, Phone, MapPin, CreditCard, Edit, LogOut, Crown } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/context/app-context";
import { savedPlaces } from "@/lib/mock-data";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Universal Ride" }] }),
  component: Profile,
});

function Profile() {
  const { user, rewardPoints } = useApp();

  return (
    <AppShell>
      <PageHeader title="Your Profile" subtitle="Personal information and preferences" />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 text-center lg:col-span-1">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full gradient-primary text-5xl shadow-glow">{user.avatar}</div>
          <h2 className="mt-4 text-xl font-bold">{user.name}</h2>
          <Badge className="mt-2 gap-1 bg-amber-500/15 text-amber-700 border-0"><Crown className="h-3 w-3" />{user.tier} Member</Badge>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div><div className="text-lg font-bold">128</div><div className="text-[10px] text-muted-foreground">Trips</div></div>
            <div><div className="text-lg font-bold">{rewardPoints}</div><div className="text-[10px] text-muted-foreground">Points</div></div>
            <div><div className="text-lg font-bold">4.9</div><div className="text-[10px] text-muted-foreground">Rating</div></div>
          </div>
          <Button className="mt-6 w-full" variant="outline"><Edit className="mr-2 h-4 w-4" />Edit profile</Button>
          <Button className="mt-2 w-full text-destructive" variant="ghost"><LogOut className="mr-2 h-4 w-4" />Sign out</Button>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="p-5">
            <h3 className="mb-3 font-bold">Contact Information</h3>
            <div className="space-y-3">
              <Row icon={Mail} label="Email" value={user.email} />
              <Row icon={Phone} label="Phone" value={user.phone} />
              <Row icon={User} label="Username" value="@alex.rivera" />
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 font-bold">Saved Locations</h3>
            <div className="space-y-2">
              {savedPlaces.map((p) => (
                <div key={p.id} className="flex items-start gap-3 rounded-xl border p-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent"><MapPin className="h-4 w-4" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold">{p.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{p.address}</div>
                  </div>
                  <Button size="sm" variant="ghost"><Edit className="h-3 w-3" /></Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 font-bold">Payment Methods</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 rounded-xl border p-3">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <div className="text-sm font-semibold">Visa •••• 4242</div>
                  <div className="text-xs text-muted-foreground">Expires 09/27</div>
                </div>
                <Badge>Primary</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Row({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div className="flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}
