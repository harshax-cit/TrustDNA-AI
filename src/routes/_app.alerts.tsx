import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { alerts } from "@/lib/mock-data";
import { useState } from "react";
import { BellRing, Shield, Lock, Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_app/alerts")({ component: Alerts });

const sevOrder = ["Critical", "High", "Medium", "Low"] as const;
type Sev = typeof sevOrder[number];
const sevColor: Record<Sev, { bg: string; text: string; dot: string }> = {
  Critical: { bg: "bg-danger/10", text: "text-danger", dot: "bg-danger" },
  High: { bg: "bg-warning/15", text: "text-warning", dot: "bg-warning" },
  Medium: { bg: "bg-primary/10", text: "text-primary", dot: "bg-primary" },
  Low: { bg: "bg-muted", text: "text-muted-foreground", dot: "bg-muted-foreground" },
};

function Alerts() {
  const [sev, setSev] = useState<"All" | Sev>("All");
  const [q, setQ] = useState("");

  const filtered = alerts.filter((a) =>
    (sev === "All" || a.severity === sev) &&
    (!q || `${a.employee} ${a.reason} ${a.department}`.toLowerCase().includes(q.toLowerCase()))
  );

  const counts = sevOrder.map((s) => ({ s, n: alerts.filter((a) => a.severity === s).length }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {counts.map(({ s, n }) => (
          <Card key={s} className="p-5 glass-strong">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <span className={`h-2 w-2 rounded-full ${sevColor[s].dot}`} />{s}
            </div>
            <div className="mt-3 text-3xl font-bold tabular-nums">{n}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Active in last 24h</div>
          </Card>
        ))}
      </div>

      <Card className="p-4 glass-strong">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search employee, reason, department…" className="pl-9 h-10 bg-white" />
          </div>
          <div className="flex items-center gap-1">
            {(["All", ...sevOrder] as const).map((s) => (
              <Button key={s} size="sm" variant={sev === s ? "default" : "ghost"} onClick={() => setSev(s)}
                className={sev === s ? "gradient-primary shadow-soft h-8" : "h-8"}>{s}</Button>
            ))}
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.map((a) => {
          const c = sevColor[a.severity];
          return (
            <Card key={a.id} className="p-5 glass-strong">
              <div className="flex flex-wrap items-start gap-4">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.bg}`}>
                  <BellRing className={`h-5 w-5 ${c.text}`} />
                </div>
                <div className="flex-1 min-w-[240px]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.bg} ${c.text}`}>{a.severity.toUpperCase()}</span>
                    <span className="text-sm font-semibold">{a.employee}</span>
                    <span className="text-xs text-muted-foreground">· {a.department}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{a.time}</span>
                  </div>
                  <div className="mt-1.5 text-sm">{a.reason}</div>
                  <div className="mt-1 text-xs text-muted-foreground">Action taken: <span className="text-foreground font-medium">{a.action}</span></div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline" className="bg-white">
                    <Link to="/profiles/$id" params={{ id: a.empId }}>Investigate <ExternalLink className="ml-1 h-3 w-3" /></Link>
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white"><BellRing className="h-3.5 w-3.5 mr-1" />Require MFA</Button>
                  <Button size="sm" variant="ghost">Ignore</Button>
                  <Button size="sm" className="gradient-primary shadow-soft"><Lock className="h-3.5 w-3.5 mr-1" />Lock</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
