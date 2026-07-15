import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Filter } from "lucide-react";
import { employees } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/profiles")({ component: Profiles });

function Profiles() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"All" | "Critical" | "High" | "Medium" | "Low">("All");

  const filtered = employees.filter((e) => {
    if (filter !== "All" && e.riskLevel !== filter) return false;
    if (q && !`${e.name} ${e.department} ${e.employeeId}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <Card className="p-4 glass-strong">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, department, or ID…" className="pl-9 h-10 bg-white" />
          </div>
          <div className="flex items-center gap-1">
            <Filter className="h-4 w-4 text-muted-foreground mr-1" />
            {(["All", "Critical", "High", "Medium", "Low"] as const).map((f) => (
              <Button
                key={f}
                size="sm"
                variant={filter === f ? "default" : "ghost"}
                onClick={() => setFilter(f)}
                className={filter === f ? "gradient-primary shadow-soft h-8" : "h-8"}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-0 glass-strong overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-secondary/60">
                <th className="px-5 py-3 font-medium">Employee</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Trust Score</th>
                <th className="px-5 py-3 font-medium">Risk Level</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-t border-border/60 hover:bg-secondary/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-primary text-white text-xs font-semibold">{e.avatar}</div>
                      <div>
                        <div className="font-medium">{e.name}</div>
                        <div className="text-[11px] text-muted-foreground">{e.employeeId} · {e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{e.department}</td>
                  <td className="px-5 py-3 text-muted-foreground">{e.role}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${e.trustScore}%`,
                          background: e.trustScore >= 80 ? "oklch(0.68 0.18 155)" : e.trustScore >= 60 ? "oklch(0.78 0.16 82)" : e.trustScore >= 40 ? "oklch(0.72 0.19 55)" : "oklch(0.62 0.24 27)",
                        }} />
                      </div>
                      <span className="text-sm font-semibold tabular-nums w-8">{e.trustScore}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      e.riskLevel === "Critical" ? "bg-danger/10 text-danger" :
                      e.riskLevel === "High" ? "bg-warning/15 text-warning" :
                      e.riskLevel === "Medium" ? "bg-primary/10 text-primary" :
                      "bg-success/10 text-success"
                    }`}>{e.riskLevel}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        e.status === "Active" ? "bg-success" :
                        e.status === "Locked" ? "bg-danger" : "bg-warning"
                      }`} />
                      <span className="text-xs">{e.status}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link to="/profiles/$id" params={{ id: e.id }} className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                      View Details <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-muted-foreground">No employees match the current filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
