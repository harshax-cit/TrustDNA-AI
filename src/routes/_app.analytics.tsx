import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { trustTrend, departmentRisk, threatTypes, employees } from "@/lib/mock-data";
import { Users, Activity, Clock, KeyRound } from "lucide-react";

export const Route = createFileRoute("/_app/analytics")({ component: Analytics });

const activityByHour = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}h`,
  logins: Math.max(2, Math.round(Math.sin((i - 8) / 3) * 40 + 60 + Math.random() * 20)),
  actions: Math.max(5, Math.round(Math.sin((i - 8) / 3) * 200 + 300 + Math.random() * 80)),
}));

function Analytics() {
  const stats = [
    { icon: Users, label: "Total Users Tracked", value: "2,847" },
    { icon: Activity, label: "Behavioral Events / min", value: "48.2K" },
    { icon: KeyRound, label: "Sessions Today", value: "3,921" },
    { icon: Clock, label: "Avg Session Length", value: "42m" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 glass-strong">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-bold tabular-nums">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 glass-strong lg:col-span-2">
          <div className="mb-4">
            <h3 className="font-semibold">User Activity · 24h</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Logins and total actions per hour</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={activityByHour}>
              <defs>
                <linearGradient id="l" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 260)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 260)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.72 0.18 250)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.72 0.18 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="actions" stroke="oklch(0.72 0.18 250)" strokeWidth={2} fill="url(#a)" />
              <Area type="monotone" dataKey="logins" stroke="oklch(0.55 0.22 260)" strokeWidth={2} fill="url(#l)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Threat Mix</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Detected today</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={threatTypes} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90}>
                {threatTypes.map((t, i) => <Cell key={i} fill={t.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 glass-strong lg:col-span-2">
          <div className="mb-4">
            <h3 className="font-semibold">Department Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Users per risk tier</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={departmentRisk}>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="department" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="low" stackId="a" fill="oklch(0.68 0.18 155)" />
              <Bar dataKey="medium" stackId="a" fill="oklch(0.78 0.16 82)" />
              <Bar dataKey="high" stackId="a" fill="oklch(0.72 0.19 55)" />
              <Bar dataKey="critical" stackId="a" fill="oklch(0.62 0.24 27)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Trust Score · 24h</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={trustTrend}>
              <defs>
                <linearGradient id="tt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.18 155)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.68 0.18 155)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[40, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Area type="monotone" dataKey="score" stroke="oklch(0.68 0.18 155)" strokeWidth={2} fill="url(#tt)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-5 glass-strong">
        <h3 className="font-semibold mb-4">Top Trusted Users</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[...employees].sort((a, b) => b.trustScore - a.trustScore).slice(0, 4).map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-xl border border-border p-3 bg-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-primary text-white text-xs font-semibold">{e.avatar}</div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{e.name}</div>
                <div className="text-[11px] text-muted-foreground truncate">{e.department}</div>
              </div>
              <div className="text-lg font-bold text-success tabular-nums">{e.trustScore}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
