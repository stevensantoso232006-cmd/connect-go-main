import { createFileRoute } from "@tanstack/react-router";
import { Users, Car, DollarSign, TrendingUp, MoreHorizontal } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminMetrics, formatIDR } from "@/lib/mock-data";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend } from "recharts";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Universal Ride" }] }),
  component: Admin,
});

const users = [
  { name: "Alex Rivera", email: "alex@ur.app", role: "Rider", status: "Active", joined: "Mar 12" },
  { name: "Andi Pratama", email: "andi@ur.app", role: "Driver", status: "Active", joined: "Feb 04" },
  { name: "Siti Rahma", email: "siti@ur.app", role: "Driver", status: "Active", joined: "Jan 28" },
  { name: "Maya Lin", email: "maya@ur.app", role: "Rider", status: "Suspended", joined: "Apr 02" },
  { name: "Reza P.", email: "reza@ur.app", role: "Rider", status: "Active", joined: "Apr 10" },
];

function Admin() {
  return (
    <AppShell>
      <PageHeader title="Admin Dashboard" subtitle="Operations, growth, and platform health" />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Stat icon={Users} label="Total Users" value="27.8K" delta="+18%" color="from-indigo-500 to-purple-500" />
        <Stat icon={Car} label="Active Drivers" value="4,120" delta="+12%" color="from-emerald-500 to-teal-500" />
        <Stat icon={DollarSign} label="Revenue (Jun)" value={formatIDR(1_280_000_000)} delta="+24%" color="from-amber-500 to-orange-500" />
        <Stat icon={TrendingUp} label="Bookings" value="184K" delta="+9%" color="from-sky-500 to-blue-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-5">
          <h2 className="mb-4 font-bold">Growth Analytics</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={adminMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.01 250)" />
                <XAxis dataKey="month" stroke="currentColor" fontSize={12} />
                <YAxis stroke="currentColor" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="users" stroke="oklch(0.52 0.22 275)" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="drivers" stroke="oklch(0.7 0.17 162)" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 font-bold">Revenue (M IDR)</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.01 250)" vertical={false} />
                <XAxis dataKey="month" stroke="currentColor" fontSize={11} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Bar dataKey="revenue" fill="oklch(0.52 0.22 275)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">User Management</h2>
            <Button size="sm" className="gradient-primary text-primary-foreground">+ Invite user</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-3 font-medium">Name</th>
                  <th className="py-3 font-medium">Email</th>
                  <th className="py-3 font-medium">Role</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium">Joined</th>
                  <th className="py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b last:border-0">
                    <td className="py-3 font-semibold">{u.name}</td>
                    <td className="py-3 text-muted-foreground">{u.email}</td>
                    <td className="py-3"><Badge variant="outline">{u.role}</Badge></td>
                    <td className="py-3">
                      <Badge variant={u.status === "Active" ? "default" : "destructive"}>{u.status}</Badge>
                    </td>
                    <td className="py-3 text-muted-foreground">{u.joined}</td>
                    <td className="py-3 text-right"><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Stat({ icon: Icon, label, value, delta, color }: any) {
  return (
    <Card className="overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="mt-1 truncate text-xl font-extrabold">{value}</div>
          <div className="mt-1 flex items-center gap-1 text-xs text-success">
            <TrendingUp className="h-3 w-3" /> {delta}
          </div>
        </div>
        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${color} text-white`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
