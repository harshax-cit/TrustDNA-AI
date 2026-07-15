import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Users, KeyRound, Plug, Radar, Server, Bell, Cpu, ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/_app/settings")({ component: Settings });

const sections = [
  {
    id: "rbac", icon: Users, title: "Role-Based Access Control",
    body: (
      <div className="space-y-3">
        {["SOC Analyst L1", "SOC Analyst L3", "Compliance Officer", "Bank Auditor", "Read-only Observer"].map((r) => (
          <div key={r} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="text-sm">{r}</div>
            <div className="text-xs text-muted-foreground">{Math.floor(Math.random() * 20) + 2} members</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "mfa", icon: KeyRound, title: "MFA Settings",
    body: (
      <div className="space-y-4">
        {[
          { l: "Require MFA for all privileged users", d: "Enforce time-based OTP or hardware key at login." },
          { l: "Step-up MFA when trust < 60", d: "Automatically challenge on behavioral drift." },
          { l: "Require MFA for transactions > ₹10L", d: "Additional challenge on high-value transfers." },
        ].map((s, i) => (
          <div key={i} className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-medium">{s.l}</div>
              <div className="text-xs text-muted-foreground">{s.d}</div>
            </div>
            <Switch defaultChecked />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "api", icon: Plug, title: "API Integration",
    body: (
      <div className="space-y-3">
        <div>
          <Label className="text-xs">Webhook URL</Label>
          <Input defaultValue="https://soc.trustbank.com/hooks/trustdna" className="mt-1 bg-white" />
        </div>
        <div>
          <Label className="text-xs">API Key</Label>
          <Input defaultValue="tdna_live_sk_••••••••••••7742" className="mt-1 bg-white font-mono text-xs" />
        </div>
        <Button size="sm" variant="outline" className="bg-white">Rotate key</Button>
      </div>
    ),
  },
  {
    id: "siem", icon: Radar, title: "SIEM Integration",
    body: (
      <div className="space-y-3">
        {["Splunk Enterprise Security", "IBM QRadar", "Microsoft Sentinel", "Elastic SIEM"].map((s, i) => (
          <div key={s} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="text-sm">{s}</div>
            <span className={`text-xs font-medium ${i === 0 ? "text-success" : "text-muted-foreground"}`}>{i === 0 ? "Connected" : "Available"}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "pam", icon: Server, title: "PAM Integration",
    body: (
      <div className="space-y-3">
        {["CyberArk PAM", "BeyondTrust", "Delinea Secret Server", "HashiCorp Boundary"].map((s, i) => (
          <div key={s} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="text-sm">{s}</div>
            <span className={`text-xs font-medium ${i === 0 ? "text-success" : "text-muted-foreground"}`}>{i === 0 ? "Connected" : "Available"}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "notif", icon: Bell, title: "Notification Settings",
    body: (
      <div className="space-y-4">
        {["Email SOC on Critical", "Slack channel #sec-ops on High+", "PagerDuty on Critical", "SMS to on-call lead"].map((n) => (
          <div key={n} className="flex items-center justify-between">
            <div className="text-sm">{n}</div>
            <Switch defaultChecked />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "ai", icon: Cpu, title: "AI Model Configuration",
    body: (
      <div className="space-y-4">
        <div>
          <Label className="text-xs">Anomaly detection model</Label>
          <div className="mt-1 rounded-lg border border-border bg-white px-3 py-2 text-sm">Isolation Forest + XGBoost ensemble</div>
        </div>
        <div>
          <Label className="text-xs">Sensitivity</Label>
          <input type="range" defaultValue="72" className="w-full accent-primary mt-2" />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1"><span>Low FP</span><span>Balanced</span><span>High Recall</span></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm">Auto-retrain weekly on new telemetry</div>
          <Switch defaultChecked />
        </div>
      </div>
    ),
  },
];

function Settings() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {sections.map((s) => (
        <Card key={s.id} className="p-6 glass-strong">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-white shadow-soft">
              <s.icon className="h-4.5 w-4.5" />
            </div>
            <h3 className="font-semibold">{s.title}</h3>
          </div>
          {s.body}
        </Card>
      ))}
      <Card className="p-6 glass-strong md:col-span-2">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-success" />
          <div className="flex-1">
            <div className="text-sm font-medium">All systems nominal · Last audit passed Jul 10, 2026</div>
            <div className="text-xs text-muted-foreground">Encryption in transit and at rest · Deployed in customer VPC</div>
          </div>
          <Button size="sm" variant="outline" className="bg-white">Download audit log</Button>
        </div>
      </Card>
    </div>
  );
}
