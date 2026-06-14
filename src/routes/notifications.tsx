import { createFileRoute } from "@tanstack/react-router";
import { Bell, Car, Tag, CreditCard, Settings } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { notifications } from "@/lib/mock-data";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Universal Ride" }] }),
  component: NotificationsPage,
});

const iconMap = { ride: Car, promo: Tag, payment: CreditCard, system: Settings };

function NotificationsPage() {
  const unread = notifications.filter((n) => n.unread).length;
  return (
    <AppShell>
      <PageHeader title="Notifications" subtitle={`You have ${unread} unread notifications`} />
      <Card className="divide-y p-0">
        {notifications.map((n) => {
          const Icon = iconMap[n.type as keyof typeof iconMap] || Bell;
          return (
            <div key={n.id} className={`flex items-start gap-4 p-4 ${n.unread ? "bg-accent/30" : ""}`}>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{n.title}</span>
                  {n.unread && <span className="h-2 w-2 rounded-full bg-primary" />}
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{n.message}</div>
                <div className="mt-1 text-xs text-muted-foreground">{n.time}</div>
              </div>
            </div>
          );
        })}
      </Card>
    </AppShell>
  );
}
