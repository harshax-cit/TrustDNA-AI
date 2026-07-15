import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import {
  Users, ShieldCheck, Cpu, Radar, Gauge, ShieldAlert, LayoutDashboard, Zap, ArrowDown,
} from "lucide-react";

export const Route = createFileRoute("/_app/architecture")({ component: Architecture });

const layers = [
  { icon: Users, title: "Users", desc: "Privileged banking employees · SSO / IdP", color: "oklch(0.55 0.22 260)" },
  { icon: ShieldCheck, title: "Authentication", desc: "Password + MFA + device attestation", color: "oklch(0.55 0.22 260)" },
  { icon: Cpu, title: "CyberDNA Engine", desc: "Behavioral capture — typing, mouse, cadence", color: "oklch(0.72 0.18 250)" },
  { icon: Radar, title: "AI Correlation Engine", desc: "Signal fusion · Isolation Forest + XGBoost", color: "oklch(0.72 0.18 250)" },
  { icon: Gauge, title: "Risk Engine", desc: "Dynamic Trust Score updated every 30s", color: "oklch(0.78 0.16 82)" },
  { icon: ShieldAlert, title: "Threat Detection", desc: "Insider threat, privilege abuse, exfiltration", color: "oklch(0.62 0.24 27)" },
  { icon: LayoutDashboard, title: "Dashboard", desc: "SOC console · alerts, timelines, reports", color: "oklch(0.55 0.22 260)" },
  { icon: Zap, title: "Response Engine", desc: "Auto MFA, freeze, lock, SOC notification", color: "oklch(0.68 0.18 155)" },
];

const stack = [
  { title: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "ShadCN UI", "Recharts", "Lucide Icons"] },
  { title: "Backend", items: ["FastAPI", "Python 3.12", "REST + WebSocket"] },
  { title: "AI / ML", items: ["Scikit-learn", "Isolation Forest", "XGBoost", "Online learning"] },
  { title: "Database", items: ["PostgreSQL", "TimescaleDB", "Redis"] },
  { title: "Deployment", items: ["Docker", "Kubernetes", "Deployed in bank VPC"] },
];

function Architecture() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <Card className="p-6 glass-strong">
        <div className="mb-6">
          <h3 className="font-semibold">TrustDNA AI — End-to-end architecture</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Flow of a single privileged session, from login to automated response</p>
        </div>

        <div className="space-y-2">
          {layers.map((l, i) => (
            <div key={l.title}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 transition-transform hover:translate-x-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-soft" style={{ background: l.color }}>
                  <l.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{l.title}</div>
                  <div className="text-xs text-muted-foreground">{l.desc}</div>
                </div>
                <div className="text-xs font-mono text-muted-foreground">Layer {i + 1}</div>
              </div>
              {i < layers.length - 1 && (
                <div className="flex justify-center py-1">
                  <ArrowDown className="h-4 w-4 text-muted-foreground/60" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-4">
        {stack.map((s) => (
          <Card key={s.title} className="p-5 glass-strong">
            <div className="text-[11px] uppercase tracking-wider text-primary font-semibold">{s.title}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="rounded-full bg-secondary px-3 py-1 text-xs">{i}</span>
              ))}
            </div>
          </Card>
        ))}
        <Card className="p-5 glass-strong">
          <div className="text-[11px] uppercase tracking-wider text-primary font-semibold">Compliance</div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {["ISO 27001", "SOC 2 Type II", "RBI Cybersecurity Framework", "PCI-DSS", "GDPR-ready", "DPDP Act 2023"].map((c) => (
              <div key={c} className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-success" />{c}</div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
