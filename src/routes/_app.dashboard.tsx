import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import {
  Users, ShieldAlert, AlertTriangle, ArrowRightLeft, Bell, Gauge,
  TrendingUp, TrendingDown, ArrowRight, Activity, Zap,
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, Legend, PieChart, Pie, Cell,
} from "recharts";
import {
  dashboardStats, trustTrend, departmentRisk, threatTypes, alerts, employees,
} from "@/lib/mock-data";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

const statCards = [
  { label: "Active Employees", value: dashboardStats.activeEmployees.toLocaleString(), icon: Users, delta: "+2.4%", trend: "up", color: "text-primary" },
  { label: "Insider Threats", value: dashboardStats.insiderThreats, icon: ShieldAlert, delta: "+3", trend: "up", color: "text-danger" },
  { label: "High Risk Users", value: dashboardStats.highRiskUsers, icon: AlertTriangle, delta: "-2", trend: "down", color: "text-warning" },
  { label: "Today's Transactions", value: dashboardStats.todaysTransactions.toLocaleString(), icon: ArrowRightLeft, delta: "+18%", trend: "up", color: "text-primary" },
  { label: "Security Alerts", value: dashboardStats.securityAlerts, icon: Bell, delta: "+12", trend: "up", color: "text-danger" },
  { label: "Avg Trust Score", value: dashboardStats.averageTrustScore, icon: Gauge, delta: "+1.2", trend: "up", color: "text-success" },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Top cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((c) => (
          <Card key={c.label} className="p-5 glass-strong hover:-translate-y-0.5 transition-transform">
            <div className="flex items-start justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-secondary ${c.color}`}>
                <c.icon className="h-4.5 w-4.5" />
              </div>
              <div className={`flex items-center gap-0.5 text-[11px] font-medium ${
                c.trend === "up" && c.color === "text-danger" ? "text-danger" :
                c.trend === "up" ? "text-success" : "text-muted-foreground"
              }`}>
                {c.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {c.delta}
              </div>
            </div>
            <div className="mt-4 text-2xl font-bold tabular-nums">{c.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{c.label}</div>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2 glass-strong">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold">Trust Score & Threats · Last 24h</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Continuous behavioral trust across all privileged users</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Avg Trust</div>
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" />Threats</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trustTrend}>
              <defs>
                <linearGradient id="trustGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 260)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 260)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "oklch(0.52 0.03 258)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "oklch(0.52 0.03 258)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="oklch(0.55 0.22 260)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="threats" stroke="oklch(0.62 0.24 27)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Threat Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Detected in the last 24h</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={threatTypes} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {threatTypes.map((t, i) => <Cell key={i} fill={t.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {threatTypes.map((t) => (
              <div key={t.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: t.color }} />
                  <span className="text-muted-foreground">{t.name}</span>
                </div>
                <span className="font-medium tabular-nums">{t.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Department risk + alerts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Department Risk Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Users by risk tier per department</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={departmentRisk}>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="department" tick={{ fontSize: 11, fill: "oklch(0.52 0.03 258)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "oklch(0.52 0.03 258)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="low" stackId="a" fill="oklch(0.68 0.18 155)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="medium" stackId="a" fill="oklch(0.78 0.16 82)" />
              <Bar dataKey="high" stackId="a" fill="oklch(0.72 0.19 55)" />
              <Bar dataKey="critical" stackId="a" fill="oklch(0.62 0.24 27)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Live Alerts</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Top priority right now</p>
            </div>
            <Link to="/alerts" className="text-xs text-primary hover:underline flex items-center gap-0.5">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {alerts.slice(0, 5).map((a) => (
              <Link
                key={a.id}
                to="/profiles/$id"
                params={{ id: a.empId }}
                className="block rounded-xl border border-border bg-white p-3 hover:border-primary transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${
                      a.severity === "Critical" ? "bg-danger" :
                      a.severity === "High" ? "bg-warning" :
                      a.severity === "Medium" ? "bg-primary" : "bg-muted-foreground"
                    }`} />
                    <span className="text-sm font-medium">{a.employee}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{a.time}</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{a.reason}</div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* High risk table */}
      <Card className="p-5 glass-strong">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold flex items-center gap-2"><Activity className="h-4 w-4 text-primary" />High-Risk Users Right Now</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Sorted by current trust score, lowest first</p>
          </div>
          <Link to="/profiles" className="text-xs text-primary hover:underline flex items-center gap-0.5">
            View all profiles <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                <th className="pb-2 font-medium">Employee</th>
                <th className="pb-2 font-medium">Department</th>
                <th className="pb-2 font-medium">Trust</th>
                <th className="pb-2 font-medium">Risk</th>
                <th className="pb-2 font-medium">Last Signal</th>
                <th className="pb-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {[...employees].sort((a, b) => a.trustScore - b.trustScore).slice(0, 5).map((e) => (
                <tr key={e.id} className="border-b border-border/60 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">{e.avatar}</div>
                      <div>
                        <div className="font-medium">{e.name}</div>
                        <div className="text-[11px] text-muted-foreground">{e.employeeId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{e.department}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${e.trustScore}%`,
                          background: e.trustScore >= 80 ? "oklch(0.68 0.18 155)" : e.trustScore >= 60 ? "oklch(0.78 0.16 82)" : e.trustScore >= 40 ? "oklch(0.72 0.19 55)" : "oklch(0.62 0.24 27)",
                        }} />
                      </div>
                      <span className="text-xs font-medium tabular-nums">{e.trustScore}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      e.riskLevel === "Critical" ? "bg-danger/10 text-danger" :
                      e.riskLevel === "High" ? "bg-warning/15 text-warning" :
                      e.riskLevel === "Medium" ? "bg-primary/10 text-primary" :
                      "bg-success/10 text-success"
                    }`}>{e.riskLevel}</span>
                  </td>
                  <td className="text-muted-foreground text-xs">{e.lastLogin}</td>
                  <td className="text-right">
                    <Link
                      to="/profiles/$id"
                      params={{ id: e.id }}
                      className="text-xs text-primary hover:underline inline-flex items-center gap-0.5"
                    >
                      Investigate <Zap className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
