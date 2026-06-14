import { createFileRoute } from "@tanstack/react-router";
import { Search, MessageCircle, BookOpen, LifeBuoy, ChevronDown } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help — Universal Ride" }] }),
  component: Help,
});

const faqs = [
  { q: "How do I book a ride?", a: "Tap the Ride icon on the home screen, enter your destination, choose a vehicle, and confirm. A driver will be matched within seconds." },
  { q: "How is the fare calculated?", a: "Fare = base fare + distance + time + service fee − any promo discount. You'll see a transparent breakdown before confirming." },
  { q: "What payment methods are accepted?", a: "Universal Wallet, credit/debit cards, QR pay, and cash (in selected cities)." },
  { q: "How do I become a driver?", a: "Visit the Driver Dashboard, complete the verification flow, and we'll review your application within 48 hours." },
  { q: "Is my data secure?", a: "Yes. All data is encrypted in transit and at rest. We never sell personal data to third parties." },
  { q: "How does the SOS feature work?", a: "Hold the SOS button to share your live location with emergency contacts and our 24/7 safety team." },
];

function Help() {
  return (
    <AppShell>
      <PageHeader title="Help Center" subtitle="We're here for you, 24/7" />

      <Card className="mb-6 p-2">
        <div className="flex items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search help articles..." className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
      </Card>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { icon: MessageCircle, title: "Live Chat", desc: "Avg response: 2 min", color: "from-indigo-500 to-purple-500" },
          { icon: LifeBuoy, title: "Submit Ticket", desc: "Get help via email", color: "from-emerald-500 to-teal-500" },
          { icon: BookOpen, title: "Knowledge Base", desc: "Browse 200+ articles", color: "from-amber-500 to-orange-500" },
        ].map((c) => (
          <Card key={c.title} className="p-5 hover:shadow-elevated transition-shadow cursor-pointer">
            <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${c.color} text-white`}><c.icon className="h-5 w-5" /></div>
            <h3 className="mt-3 font-bold">{c.title}</h3>
            <p className="text-xs text-muted-foreground">{c.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-5">
          <h2 className="mb-3 font-bold">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 font-bold">Live Chat</h2>
          <div className="space-y-3 rounded-xl bg-muted/40 p-4">
            <ChatMsg from="agent">Hi! I'm Maya from the support team. How can I help you today?</ChatMsg>
            <ChatMsg from="user">I have a question about my last trip.</ChatMsg>
            <ChatMsg from="agent">Of course — could you share the trip ID or approximate time?</ChatMsg>
          </div>
          <div className="mt-3 flex gap-2">
            <Input placeholder="Type a message..." />
            <Button className="gradient-primary text-primary-foreground">Send</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function ChatMsg({ from, children }: { from: "agent" | "user"; children: React.ReactNode }) {
  return (
    <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${from === "user" ? "gradient-primary text-primary-foreground" : "bg-card border"}`}>
        {children}
      </div>
    </div>
  );
}
