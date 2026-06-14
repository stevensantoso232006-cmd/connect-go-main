import { createFileRoute } from "@tanstack/react-router";
import { Eye, Type, Volume2, MousePointer, Palette } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useApp } from "@/context/app-context";

export const Route = createFileRoute("/accessibility")({
  head: () => ({ meta: [{ title: "Accessibility — Universal Ride" }] }),
  component: A11y,
});

function A11y() {
  const { fontSize, setFontSize, highContrast, setHighContrast } = useApp();

  return (
    <AppShell>
      <PageHeader title="Accessibility Center" subtitle="Universal Ride is built for everyone" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2"><Type className="h-4 w-4 text-primary" /><h2 className="font-bold">Font Size</h2></div>
          <div className="grid grid-cols-3 gap-2">
            {(["normal", "large", "xlarge"] as const).map((s) => (
              <button key={s} onClick={() => setFontSize(s)}
                className={`rounded-xl border p-4 text-center transition-all ${fontSize === s ? "border-primary bg-accent shadow-soft" : ""}`}>
                <div className={s === "normal" ? "text-sm" : s === "large" ? "text-base" : "text-lg"}>Aa</div>
                <div className="mt-1 text-xs font-semibold capitalize">{s}</div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2"><Eye className="h-4 w-4 text-primary" /><h2 className="font-bold">Display</h2></div>
          <div className="space-y-3">
            <RowSwitch label="High contrast mode" desc="Maximum text contrast for visibility" checked={highContrast} onCheckedChange={setHighContrast} />
            <RowSwitch label="Color blind mode" desc="Optimized color palette" />
            <RowSwitch label="Reduce motion" desc="Minimize animations" />
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2"><Volume2 className="h-4 w-4 text-primary" /><h2 className="font-bold">Voice & Audio</h2></div>
          <div className="space-y-3">
            <RowSwitch label="Voice assistant" desc="Hands-free booking (preview)" />
            <RowSwitch label="Screen reader optimization" desc="Enhanced labels for VoiceOver / TalkBack" defaultChecked />
            <RowSwitch label="Audio cues" desc="Sound feedback for actions" defaultChecked />
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2"><MousePointer className="h-4 w-4 text-primary" /><h2 className="font-bold">Touch & Interaction</h2></div>
          <div className="space-y-3">
            <RowSwitch label="Larger tap targets" desc="Minimum 48×48 px touch areas" defaultChecked />
            <RowSwitch label="Haptic feedback" desc="Vibration on interactions" defaultChecked />
            <RowSwitch label="One-handed mode" desc="Optimize controls for thumb reach" />
          </div>
        </Card>

        <Card className="lg:col-span-2 p-5">
          <div className="mb-4 flex items-center gap-2"><Palette className="h-4 w-4 text-primary" /><h2 className="font-bold">WCAG Compliance</h2></div>
          <p className="text-sm text-muted-foreground">
            Universal Ride targets <b>WCAG 2.1 AA</b> conformance: semantic landmarks, ARIA labels on icon-only buttons, visible focus rings, AAA-grade color contrast in high-contrast mode, and full keyboard navigation throughout the app.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

function RowSwitch({ label, desc, ...props }: any) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 last:border-0">
      <div><div className="text-sm font-semibold">{label}</div><div className="text-xs text-muted-foreground">{desc}</div></div>
      <Switch {...props} />
    </div>
  );
}
