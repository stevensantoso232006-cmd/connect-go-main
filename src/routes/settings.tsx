import { createFileRoute } from "@tanstack/react-router";
import { Globe, Moon, Bell, Lock, Shield, CreditCard } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/context/app-context";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — Universal Ride" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggleTheme } = useApp();

  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Customize your experience" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Appearance" icon={Moon}>
          <Row label="Dark mode" desc="Easier on the eyes at night">
            <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
          </Row>
        </Section>

        <Section title="Language" icon={Globe}>
          <Row label="App language" desc="Select your preferred language">
            <Select defaultValue="en">
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                <SelectItem value="ms">Bahasa Melayu</SelectItem>
                <SelectItem value="th">ไทย</SelectItem>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
              </SelectContent>
            </Select>
          </Row>
        </Section>

        <Section title="Notifications" icon={Bell}>
          <Row label="Ride updates" desc="Driver status and ETA"><Switch defaultChecked /></Row>
          <Row label="Promotions" desc="Deals and discounts"><Switch defaultChecked /></Row>
          <Row label="Payment alerts" desc="Transaction receipts"><Switch defaultChecked /></Row>
          <Row label="System updates" desc="App announcements"><Switch /></Row>
        </Section>

        <Section title="Privacy" icon={Lock}>
          <Row label="Share trip data" desc="Help improve our service"><Switch defaultChecked /></Row>
          <Row label="Personalized ads" desc="Tailored offers"><Switch /></Row>
          <Row label="Location precision" desc="High accuracy GPS"><Switch defaultChecked /></Row>
        </Section>

        <Section title="Security" icon={Shield}>
          <Row label="Biometric login" desc="Face ID or fingerprint"><Switch defaultChecked /></Row>
          <Row label="Two-factor auth" desc="Extra layer of security"><Switch /></Row>
          <Row label="Login alerts" desc="Notify on new devices"><Switch defaultChecked /></Row>
        </Section>

        <Section title="Payment" icon={CreditCard}>
          <Row label="Default payment" desc="Wallet first"><Switch defaultChecked /></Row>
          <Row label="Auto top-up" desc="When balance below 50k"><Switch /></Row>
        </Section>
      </div>
    </AppShell>
  );
}

function Section({ title, icon: Icon, children }: any) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h2 className="font-bold">{title}</h2>
      </div>
      <div className="space-y-1">{children}</div>
    </Card>
  );
}

function Row({ label, desc, children }: any) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 last:border-0">
      <div className="min-w-0">
        <div className="text-sm font-semibold">{label}</div>
        {desc && <div className="text-xs text-muted-foreground">{desc}</div>}
      </div>
      {children}
    </div>
  );
}
