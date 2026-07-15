import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { threatTimeline } from "@/lib/mock-data";
import { Shield, ArrowDown, CheckCircle2, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/_app/timeline")({ component: Timeline });

const style = {
  normal: { color: "oklch(0.55 0.22 260)", bg: "bg-primary/10", ring: "ring-primary/20", label: "INFO" },
  warning: { color: "oklch(0.78 0.16 82)", bg: "bg-warning/15", ring: "ring-warning/30", label: "WARNING" },
  high: { color: "oklch(0.72 0.19 55)", bg: "bg-warning/20", ring: "ring-warning/40", label: "HIGH" },
  critical: { color: "oklch(0.62 0.24 27)", bg: "bg-danger/10", ring: "ring-danger/30", label: "CRITICAL" },
  resolved: { color: "oklch(0.68 0.18 155)", bg: "bg-success/10", ring: "ring-success/30", label: "BLOCKED" },
} as const;

function Timeline() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Card className="p-6 glass-strong">
        <div className="mb-6">
          <h3 className="font-semibold flex items-center gap-2"><Shield className="h-4 w-4 text-primary" />Incident #INC-2847 · Rahul Sharma</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Chronological event chain reconstructed from telemetry</p>
        </div>

        <div className="relative space-y-0">
          {threatTimeline.map((e, i) => {
            const s = style[e.severity as keyof typeof style];
            const isLast = i === threatTimeline.length - 1;
            return (
              <div key={i} className="relative pb-6 last:pb-0">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.bg} ring-4 ${s.ring}`}>
                      {e.severity === "resolved" ? (
                        <CheckCircle2 className="h-5 w-5" style={{ color: s.color }} />
                      ) : (
                        <AlertTriangle className="h-4.5 w-4.5" style={{ color: s.color }} />
                      )}
                    </div>
                    {!isLast && <div className="mt-1 flex-1 w-px bg-border" />}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono text-muted-foreground">{e.time}</span>
                      <span className="text-xs font-semibold rounded-full px-2 py-0.5" style={{ background: `color-mix(in oklab, ${s.color} 15%, transparent)`, color: s.color }}>
                        {s.label}
                      </span>
                    </div>
                    <div className="mt-1 font-semibold">{e.event}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{e.detail}</div>
                  </div>
                </div>
                {!isLast && (
                  <div className="ml-[19px] my-1 text-muted-foreground/50">
                    <ArrowDown className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <div className="space-y-4">
        <Card className="p-5 glass-strong">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Time to detect</div>
          <div className="mt-2 text-3xl font-bold text-primary">12s</div>
          <div className="text-xs text-muted-foreground">from first anomaly to alert</div>
        </Card>
        <Card className="p-5 glass-strong">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Time to respond</div>
          <div className="mt-2 text-3xl font-bold text-success">0s</div>
          <div className="text-xs text-muted-foreground">automated session termination</div>
        </Card>
        <Card className="p-5 glass-strong">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Loss prevented</div>
          <div className="mt-2 text-3xl font-bold text-gradient">₹50,00,000</div>
          <div className="text-xs text-muted-foreground">outbound wire blocked at 09:14</div>
        </Card>
        <Card className="p-5 glass-strong">
          <h4 className="font-semibold text-sm mb-2">Post-incident actions</h4>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success" />Session terminated</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success" />Account frozen</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success" />SOC L3 notified via PagerDuty</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success" />Forensic snapshot preserved</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success" />Compliance case #C-4471 opened</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
