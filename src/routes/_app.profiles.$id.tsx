import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Mail, MapPin, Laptop, Clock, ShieldCheck, ShieldAlert,
  Fingerprint, MousePointer2, KeyRound, Building2, AlertTriangle,
  Lock, Shield, BellRing,
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { employees, behaviorHistory, trustReasons } from "@/lib/mock-data";
import { TrustGauge } from "@/components/TrustGauge";

export const Route = createFileRoute("/_app/profiles/$id")({
  component: EmployeeProfile,
  loader: ({ params }) => {
    const emp = employees.find((e) => e.id === params.id);
    if (!emp) throw notFound();
    return { emp };
  },
  notFoundComponent: () => (
    <div className="text-center py-24">
      <div className="text-sm text-muted-foreground">Employee not found.</div>
      <Button asChild variant="link"><Link to="/profiles">Back to profiles</Link></Button>
    </div>
  ),
});

const radarData = [
  { axis: "Typing", A: 32, base: 85 },
  { axis: "Mouse", A: 41, base: 80 },
  { axis: "Login", A: 28, base: 90 },
  { axis: "Device", A: 15, base: 95 },
  { axis: "Geo", A: 22, base: 88 },
  { axis: "Txn", A: 20, base: 82 },
];

const logins = [
  { time: "09:01 today", ip: "10.14.22.4 · Mumbai HQ", device: "MacBook Pro", ok: true },
  { time: "02:47 today", ip: "185.220.101.44 · TOR exit", device: "Unknown Windows", ok: false },
  { time: "Yesterday 18:22", ip: "10.14.22.4 · Mumbai HQ", device: "MacBook Pro", ok: true },
  { time: "Yesterday 09:03", ip: "10.14.22.4 · Mumbai HQ", device: "MacBook Pro", ok: true },
];

const apps = ["Core Banking", "Loan Origination", "Customer 360", "Compliance Vault", "Data Warehouse"];
const devices = ["MacBook Pro 14 · Enrolled", "iPhone 15 Pro · Enrolled", "Unknown Windows · Unrecognized"];

const txns = [
  { time: "09:14", desc: "Outbound Wire · A/C ****7742", amount: "₹50,00,000", flag: "Blocked" },
  { time: "08:11", desc: "Interbank Transfer", amount: "₹1,25,000", flag: "OK" },
  { time: "Yesterday", desc: "Cheque Processing", amount: "₹8,400", flag: "OK" },
  { time: "Yesterday", desc: "FD Renewal", amount: "₹2,50,000", flag: "OK" },
];

function EmployeeProfile() {
  const { emp } = Route.useLoaderData();

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/profiles"><ArrowLeft className="h-4 w-4 mr-1" />Back to profiles</Link>
      </Button>

      {/* Header */}
      <Card className="p-6 glass-strong">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary text-white text-xl font-semibold shadow-elegant">{emp.avatar}</div>
            <div>
              <h1 className="text-2xl font-bold">{emp.name}</h1>
              <div className="text-sm text-muted-foreground">{emp.role} · {emp.department}</div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{emp.employeeId}</span>
                <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{emp.email}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{emp.location}</span>
                <span className="flex items-center gap-1"><Laptop className="h-3 w-3" />{emp.device}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{emp.lastLogin}</span>
              </div>
            </div>
          </div>
          <div className="lg:ml-auto flex flex-wrap gap-2">
            <Button size="sm" variant="outline" className="bg-white"><BellRing className="h-3.5 w-3.5 mr-1" />Require MFA</Button>
            <Button size="sm" variant="outline" className="bg-white"><Shield className="h-3.5 w-3.5 mr-1" />Freeze Transactions</Button>
            <Button size="sm" className="gradient-primary shadow-soft"><Lock className="h-3.5 w-3.5 mr-1" />Lock Account</Button>
          </div>
        </div>
      </Card>

      {/* Trust + Explanation */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 glass-strong flex flex-col items-center justify-center">
          <TrustGauge score={emp.trustScore} />
          <div className="mt-6 grid grid-cols-2 gap-3 w-full text-center">
            <div className="rounded-xl bg-secondary p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">CyberDNA Similarity</div>
              <div className="text-lg font-bold text-primary">{Math.max(20, emp.trustScore - 8)}%</div>
            </div>
            <div className="rounded-xl bg-secondary p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Risk Prediction</div>
              <div className="text-lg font-bold" style={{
                color: emp.trustScore >= 80 ? "oklch(0.68 0.18 155)" : emp.trustScore >= 60 ? "oklch(0.78 0.16 82)" : "oklch(0.62 0.24 27)"
              }}>{emp.riskLevel}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-strong lg:col-span-2">
          <div className="flex items-center gap-2 mb-1">
            {emp.trustScore < 50 ? <ShieldAlert className="h-4 w-4 text-danger" /> : <ShieldCheck className="h-4 w-4 text-success" />}
            <h3 className="font-semibold">AI Explanation</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            {emp.trustScore < 50
              ? "Trust score dropped sharply due to a cluster of behavioral anomalies detected in the last session. Below is why the model flagged this user."
              : "Behavior aligns with baseline. All key signals within tolerance."}
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {(emp.trustScore < 50 ? trustReasons : trustReasons.slice(0, 2)).map((r) => (
              <div key={r.label} className="rounded-xl border border-border bg-white p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{r.label}</div>
                  <span className={`text-[10px] uppercase font-semibold ${
                    r.severity === "critical" ? "text-danger" : r.severity === "high" ? "text-warning" : "text-primary"
                  }`}>{r.severity}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{r.detail}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl gradient-primary p-4 text-white">
            <div className="text-[10px] uppercase tracking-wider opacity-80">Recommended Action</div>
            <div className="mt-1 font-semibold">
              {emp.trustScore < 40 ? "Freeze transactions, lock account, notify SOC immediately." :
               emp.trustScore < 60 ? "Require MFA re-verification for this session." :
               "Continue monitoring. No intervention needed."}
            </div>
          </div>
        </Card>
      </div>

      {/* Behavior graph */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 glass-strong lg:col-span-2">
          <div className="mb-4">
            <h3 className="font-semibold flex items-center gap-2"><Fingerprint className="h-4 w-4 text-primary" />Behavior Timeline · 14 days</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Typing, mouse, login pattern, and overall trust</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={behaviorHistory}>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Line type="monotone" dataKey="typing" stroke="oklch(0.55 0.22 260)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="mouse" stroke="oklch(0.68 0.18 155)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="login" stroke="oklch(0.78 0.16 82)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="overall" stroke="oklch(0.62 0.24 27)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-2">
            <h3 className="font-semibold">CyberDNA vs Baseline</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Current session vs 90-day baseline</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="oklch(0.92 0.01 255)" />
              <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Radar name="Baseline" dataKey="base" stroke="oklch(0.55 0.22 260)" fill="oklch(0.55 0.22 260)" fillOpacity={0.15} />
              <Radar name="Current" dataKey="A" stroke="oklch(0.62 0.24 27)" fill="oklch(0.62 0.24 27)" fillOpacity={0.35} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Rhythm cards + Login + Devices */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="p-5 glass-strong">
          <div className="flex items-center gap-2 mb-2"><KeyRound className="h-4 w-4 text-primary" /><h3 className="font-semibold text-sm">Typing Rhythm</h3></div>
          <div className="text-xs text-muted-foreground mb-3">Avg dwell 82ms · flight 124ms</div>
          <div className="flex items-end gap-1 h-16">
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className="flex-1 rounded-sm bg-primary/70" style={{ height: `${30 + Math.sin(i / 2) * 30 + Math.random() * 20}%` }} />
            ))}
          </div>
        </Card>
        <Card className="p-5 glass-strong">
          <div className="flex items-center gap-2 mb-2"><MousePointer2 className="h-4 w-4 text-primary" /><h3 className="font-semibold text-sm">Mouse Pattern</h3></div>
          <div className="text-xs text-muted-foreground mb-3">Curvature σ 0.42 · velocity 640 px/s</div>
          <svg viewBox="0 0 200 60" className="w-full h-16">
            <path d="M 0 40 Q 25 10, 50 30 T 100 25 T 150 35 T 200 20" fill="none" stroke="oklch(0.55 0.22 260)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 0 45 Q 40 15, 80 35 T 160 30 T 200 40" fill="none" stroke="oklch(0.68 0.18 155)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </svg>
        </Card>
        <Card className="p-5 glass-strong">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Laptop className="h-4 w-4 text-primary" />Devices Used</h3>
          <div className="space-y-2">
            {devices.map((d) => (
              <div key={d} className="flex items-center gap-2 text-xs">
                <span className={`h-1.5 w-1.5 rounded-full ${d.includes("Unrecognized") ? "bg-danger" : "bg-success"}`} />
                <span className={d.includes("Unrecognized") ? "text-danger" : ""}>{d}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 glass-strong">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />Login History</h3>
          <div className="space-y-2">
            {logins.map((l, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-border p-3">
                <div className={`mt-1 h-2 w-2 rounded-full ${l.ok ? "bg-success" : "bg-danger"}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{l.time}</div>
                  <div className="text-xs text-muted-foreground">{l.ip} · {l.device}</div>
                </div>
                {!l.ok && <AlertTriangle className="h-4 w-4 text-danger" />}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 glass-strong">
          <h3 className="font-semibold mb-3">Applications Accessed</h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {apps.map((a) => (
              <span key={a} className="rounded-full bg-secondary px-3 py-1 text-xs">{a}</span>
            ))}
          </div>
          <h3 className="font-semibold mb-3">Transaction History</h3>
          <div className="space-y-2">
            {txns.map((t, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-border p-2.5">
                <div>
                  <div className="text-sm font-medium">{t.desc}</div>
                  <div className="text-[11px] text-muted-foreground">{t.time}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold tabular-nums">{t.amount}</div>
                  <div className={`text-[11px] font-medium ${t.flag === "Blocked" ? "text-danger" : "text-success"}`}>{t.flag}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
