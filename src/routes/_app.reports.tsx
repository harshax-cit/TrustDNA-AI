import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, FileSpreadsheet, Download, Calendar, ShieldCheck, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/_app/reports")({ component: Reports });

const reports = [
  { icon: Calendar, title: "Daily Report", desc: "Yesterday's activity, top risks, and blocked events.", tag: "Auto · Every 06:00 IST" },
  { icon: FileText, title: "Weekly Report", desc: "7-day trends across departments, roles, and threat categories.", tag: "Auto · Every Monday" },
  { icon: ShieldCheck, title: "Compliance Report", desc: "RBI, ISO 27001, SOC 2 Type II — control evidence pack.", tag: "On demand" },
  { icon: ShieldAlert, title: "Insider Threat Report", desc: "Deep-dive on flagged users with CyberDNA deltas and recommended controls.", tag: "On demand" },
];

const recent = [
  { name: "Daily_Report_2026-07-14.pdf", size: "2.4 MB", date: "Today · 06:00" },
  { name: "Weekly_Insider_Threats_W28.csv", size: "812 KB", date: "Mon · 07:00" },
  { name: "Compliance_RBI_Q2.pdf", size: "6.1 MB", date: "Jul 08" },
  { name: "Incident_INC-2847_Forensics.pdf", size: "3.9 MB", date: "Jul 12" },
];

function Reports() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        {reports.map((r) => (
          <Card key={r.title} className="p-6 glass-strong">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary text-white shadow-soft">
                <r.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{r.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{r.desc}</p>
                <div className="mt-2 text-[11px] uppercase tracking-wider text-primary font-medium">{r.tag}</div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" className="gradient-primary shadow-soft"><Download className="h-3.5 w-3.5 mr-1" />Export PDF</Button>
                  <Button size="sm" variant="outline" className="bg-white"><FileSpreadsheet className="h-3.5 w-3.5 mr-1" />Export CSV</Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 glass-strong">
        <h3 className="font-semibold mb-4">Recent Reports</h3>
        <div className="divide-y divide-border">
          {recent.map((r) => (
            <div key={r.name} className="flex items-center gap-4 py-3">
              <FileText className="h-4 w-4 text-primary" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.date} · {r.size}</div>
              </div>
              <Button size="sm" variant="ghost"><Download className="h-3.5 w-3.5" /></Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
