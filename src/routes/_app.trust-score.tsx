import { createFileRoute } from "@tanstack/react-router";
import { TrustGauge } from "@/components/TrustGauge";
import { Card } from "@/components/ui/card";
import { trustReasons } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ShieldCheck, BellRing, Shield, Lock, Info } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { useState } from "react";

export const Route = createFileRoute("/_app/trust-score")({ component: TrustScore });

const timeline = Array.from({ length: 30 }, (_, i) => ({
  t: `-${29 - i}m`,
  score: i < 20 ? 82 + Math.round(Math.sin(i / 3) * 4) : Math.max(28, 82 - (i - 19) * 6),
}));

function TrustScore() {
  const [score, setScore] = useState(32);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="p-8 glass-strong flex flex-col items-center justify-center lg:col-span-1">
        <TrustGauge score={score} size={260} />
        <div className="mt-8 flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setScore(Math.max(0, score - 10))}>-10</Button>
          <Button size="sm" variant="outline" onClick={() => setScore(Math.min(100, score + 10))}>+10</Button>
        </div>
        <div className="mt-2 text-[11px] text-muted-foreground flex items-center gap-1"><Info className="h-3 w-3" />Adjust to preview thresholds</div>
        <div className="mt-6 grid grid-cols-4 gap-2 w-full text-center text-[11px]">
          <div><div className="h-1.5 rounded-full bg-success mb-1" />80-100<div className="text-muted-foreground">Trusted</div></div>
          <div><div className="h-1.5 rounded-full bg-warning mb-1" />60-79<div className="text-muted-foreground">Monitor</div></div>
          <div><div className="h-1.5 rounded-full" style={{ background: "oklch(0.72 0.19 55)" }} />40-59<div className="text-muted-foreground">Elevated</div></div>
          <div><div className="h-1.5 rounded-full bg-danger mb-1" />0-39<div className="text-muted-foreground">Critical</div></div>
        </div>
      </Card>

      <Card className="p-6 glass-strong lg:col-span-2">
        <h3 className="font-semibold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />Why this score?</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Every signal that influenced the current Trust Score</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {trustReasons.map((r) => (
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
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Trust Score · Last 30 min</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={timeline}>
              <defs>
                <linearGradient id="ts" x1="0" x2="1"><stop offset="0%" stopColor="oklch(0.68 0.18 155)" /><stop offset="100%" stopColor="oklch(0.62 0.24 27)" /></linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="url(#ts)" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button size="sm" variant="outline" className="bg-white"><BellRing className="h-3.5 w-3.5 mr-1" />Require MFA</Button>
          <Button size="sm" variant="outline" className="bg-white"><Shield className="h-3.5 w-3.5 mr-1" />Freeze Session</Button>
          <Button size="sm" className="gradient-primary shadow-soft"><Lock className="h-3.5 w-3.5 mr-1" />Lock Account</Button>
        </div>
      </Card>
    </div>
  );
}
