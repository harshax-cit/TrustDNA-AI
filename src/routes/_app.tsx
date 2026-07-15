import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { AIAssistant } from "@/components/AIAssistant";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_app")({ component: AppLayout });

const titles: Record<string, { title: string; sub: string }> = {
  "/dashboard": { title: "Security Command Center", sub: "Real-time behavioral identity across your privileged users" },
  "/profiles": { title: "CyberDNA Profiles", sub: "Behavioral identity signatures for every privileged user" },
  "/analytics": { title: "Employee Analytics", sub: "Behavior, activity, and access patterns at a glance" },
  "/threats": { title: "Threat Detection", sub: "Live insider threat monitoring and forensics" },
  "/trust-score": { title: "Dynamic Trust Score", sub: "0-100 real-time behavioral trust signal" },
  "/timeline": { title: "Threat Timeline", sub: "Chronological event chain for the current incident" },
  "/alerts": { title: "Alerts Center", sub: "Prioritized security alerts awaiting review" },
  "/reports": { title: "Reports", sub: "Executive, compliance, and insider-threat reports" },
  "/architecture": { title: "Platform Architecture", sub: "How TrustDNA AI is engineered end-to-end" },
  "/settings": { title: "Settings", sub: "Access controls, integrations, and AI model tuning" },
};

function AppLayout() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const match = Object.entries(titles).find(([k]) => pathname.startsWith(k));
  const info = match?.[1] ?? { title: "TrustDNA AI", sub: "" };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-secondary/30">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-4 md:px-6 py-3">
              <SidebarTrigger className="text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold truncate">{info.title}</div>
                <div className="text-xs text-muted-foreground truncate">{info.sub}</div>
              </div>
              <div className="relative hidden md:block w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users, sessions, alerts…" className="pl-9 h-9 bg-secondary/60" />
              </div>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-secondary" aria-label="Notifications">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger" />
              </button>
              <div className="flex items-center gap-2 pl-2 border-l border-border">
                <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-white text-xs font-semibold">
                  SO
                </div>
                <div className="hidden lg:flex flex-col leading-tight">
                  <span className="text-xs font-medium">SOC Analyst</span>
                  <span className="text-[10px] text-muted-foreground">Level 3 · Verified</span>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8 animate-fade-in-up">
            <Outlet />
          </main>
          <AIAssistant />
        </div>
      </div>
    </SidebarProvider>
  );
}
