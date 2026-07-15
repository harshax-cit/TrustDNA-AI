import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { threatCards, threatTypes, departmentRisk, trustTrend } from "@/lib/mock-data";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  AreaChart, Area, Legend,
} from "recharts";
import { AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

export const Route = createFileRoute("/_app/threats")({ component: Threats });

const heatmap = Array.from({ length: 7 }).map((_, day) =>
  Array.from({ length: 24 }).map((_, hour) => ({
    day, hour, value: Math.max(0, Math.round(Math.sin((day + hour) / 3) * 5 + Math.random() * 8)),
  }))
);

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Threats() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {threatCards.map((c) => (
          <Card key={c.label} className="p-5 glass-strong">
            <div className="flex items-start justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                c.tone === "danger" ? "bg-danger/10 text-danger" : "bg-warning/15 text-warning"
              }`}>
                <AlertTriangle className="h-4.5 w-4.5" />
              </div>
              <div className={`flex items-center gap-0.5 text-[11px] font-medium ${
                c.delta.startsWith("+") ? "text-danger" : c.delta.startsWith("-") ? "text-success" : "text-muted-foreground"
              }`}>
                {c.delta.startsWith("-") ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                {c.delta}
              </div>
            </div>
            <div className="mt-4 text-2xl font-bold tabular-nums">{c.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{c.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 glass-strong lg:col-span-2">
          <div className="mb-4">
            <h3 className="font-semibold">Threat Heatmap · 7 days × 24 hours</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Darker cells indicate more threats detected</p>
          </div>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <div className="flex">
                <div className="w-10" />
                <div className="grid flex-1" style={{ gridTemplateColumns: "repeat(24, minmax(0,1fr))" }}>
                  {Array.from({ length: 24 }).map((_, h) => (
                    <div key={h} className="text-center text-[9px] text-muted-foreground">{h}</div>
                  ))}
                </div>
              </div>
              {heatmap.map((row, d) => (
                <div key={d} className="flex items-center mt-1">
                  <div className="w-10 text-[10px] text-muted-foreground">{days[d]}</div>
                  <div className="grid flex-1 gap-0.5" style={{ gridTemplateColumns: "repeat(24, minmax(0,1fr))" }}>
                    {row.map((c) => (
                      <div
                        key={c.hour}
                        className="aspect-square rounded-sm"
                        title={`${days[d]} ${c.hour}:00 · ${c.value} threats`}
                        style={{
                          background: c.value === 0
                            ? "oklch(0.96 0.005 250)"
                            : `oklch(${0.72 - c.value * 0.03} ${0.15 + c.value * 0.01} 260 / ${0.3 + c.value * 0.08})`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Attack Types · Live</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Detected in last 24h</p>
          </div>
          <div className="space-y-3">
            {threatTypes.map((t) => (
              <div key={t.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span>{t.name}</span><span className="font-semibold tabular-nums">{t.value}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(t.value / 40) * 100}%`, background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Attack Timeline · Last 24h</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Threats detected per hour</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trustTrend}>
              <defs>
                <linearGradient id="threatArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.24 27)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.62 0.24 27)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.94 0.01 255)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 255)", fontSize: 12 }} />
              <Area type="monotone" dataKey="threats" stroke="oklch(0.62 0.24 27)" strokeWidth={2} fill="url(#threatArea)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 glass-strong">
          <div className="mb-4">
            <h3 className="font-semibold">Department Risk Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Users by tier</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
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
      </div>
    </div>
  );
}
