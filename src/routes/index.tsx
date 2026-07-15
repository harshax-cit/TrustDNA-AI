import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck, Fingerprint, Activity, Lock, ArrowRight, Sparkles,
  Building2, Eye, Zap, CheckCircle2,
} from "lucide-react";
import { heroStats } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "TrustDNA AI — Continuous Behavioral Identity Verification for Banking" },
      { name: "description", content: "Protect privileged banking users with AI-powered behavioral identity verification, real-time risk scoring, and insider threat detection." },
    ],
  }),
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-elegant">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold">TrustDNA AI</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Behavioral IDV</span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#platform" className="hover:text-foreground">Platform</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <Link to="/architecture" className="hover:text-foreground">Architecture</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="gradient-primary shadow-soft">
              <Link to="/dashboard">View Dashboard <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden gradient-mesh">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Trusted by 40+ financial institutions
              </div>
              <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                <span className="text-gradient">TrustDNA AI</span>
              </h1>
              <p className="mt-4 text-xl font-medium text-foreground md:text-2xl">
                Continuous Behavioral Identity Verification for Banking
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Protect privileged banking users through AI-powered behavioral identity verification,
                real-time risk analysis, and insider threat detection — before a single rupee moves.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gradient-primary shadow-elegant h-12 px-6">
                  <Link to="/dashboard">View Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 bg-white/60 backdrop-blur">
                  <a href="mailto:demo@trustdna.ai">Request Demo</a>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                {["ISO 27001", "SOC 2 Type II", "RBI Guidelines", "PCI-DSS"].map((c) => (
                  <div key={c} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />{c}
                  </div>
                ))}
              </div>
            </div>

            {/* Illustration */}
            <div className="relative animate-fade-in-up">
              <div className="relative mx-auto aspect-square max-w-md">
                {/* Concentric scanning rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-primary/20"
                      style={{
                        width: `${i * 33}%`,
                        height: `${i * 33}%`,
                        animation: `pulse-ring ${3 + i * 0.5}s ease-out infinite`,
                        animationDelay: `${i * 0.4}s`,
                      }}
                    />
                  ))}
                </div>
                {/* Center glass card */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-strong rounded-3xl p-8 shadow-elegant animate-float">
                    <Fingerprint className="h-24 w-24 text-primary" strokeWidth={1.2} />
                  </div>
                </div>
                {/* Floating chips */}
                <div className="absolute top-8 -left-4 glass rounded-2xl px-3 py-2 shadow-soft animate-float" style={{ animationDelay: "0.8s" }}>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <div>
                      <div className="text-[10px] text-muted-foreground">Trust Score</div>
                      <div className="text-sm font-semibold">96 · Verified</div>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-10 -right-4 glass rounded-2xl px-3 py-2 shadow-soft animate-float" style={{ animationDelay: "1.6s" }}>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    <div>
                      <div className="text-[10px] text-muted-foreground">Behavior</div>
                      <div className="text-sm font-semibold">Live · 30s</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-2 left-8 glass rounded-2xl px-3 py-2 shadow-soft animate-float" style={{ animationDelay: "2.4s" }}>
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-danger" />
                    <div>
                      <div className="text-[10px] text-muted-foreground">Threat blocked</div>
                      <div className="text-sm font-semibold">₹50L transfer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-6 py-5">
                <div className="text-3xl font-bold text-gradient">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-wider text-primary font-semibold">The platform</div>
          <h2 className="mt-3 text-4xl font-bold">Every keystroke tells a story.<br/>We listen for the ones that lie.</h2>
          <p className="mt-4 text-muted-foreground">
            TrustDNA AI builds a unique CyberDNA profile for every privileged user — then continuously verifies
            each session against it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Fingerprint, title: "CyberDNA Profile", body: "Typing rhythm, mouse dynamics, login cadence, device fingerprint, and transaction pattern fused into one identity signature." },
            { icon: Eye, title: "Continuous Verification", body: "Every session scored every 30 seconds against the user's baseline. Drift triggers step-up authentication instantly." },
            { icon: Zap, title: "Explainable Response", body: "Every risk decision comes with a plain-English reason and a recommended action — freeze, MFA, or notify SOC." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 transition-transform hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How */}
      <section id="how" className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-wider text-primary font-semibold">How it works</div>
            <h2 className="mt-3 text-4xl font-bold">Five signals. One score. Zero excuses.</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-5">
            {[
              "Behavioral capture",
              "CyberDNA fusion",
              "AI correlation",
              "Risk scoring",
              "Automated response",
            ].map((step, i) => (
              <div key={step} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-white text-sm font-semibold shadow-soft">
                  {i + 1}
                </div>
                <div className="mt-3 font-semibold">{step}</div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {["Typing, mouse, device, geo, and transaction telemetry.",
                    "Signals fused into a unique identity signature per user.",
                    "Cross-signal ML models detect drift and anomalies in real time.",
                    "Dynamic 0-100 score updated every session tick.",
                    "MFA, freeze, or SOC alert — automatically, with reasons."][i]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="glass-strong rounded-3xl p-10 md:p-14 text-center shadow-elegant relative overflow-hidden">
          <div className="absolute inset-0 gradient-mesh opacity-70" />
          <div className="relative">
            <Building2 className="h-10 w-10 text-primary mx-auto" />
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Built for enterprise banking. Ready for FinSpark'26.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Deploy in your VPC. Integrates with your PAM, SIEM, and core banking. Full audit trail. Zero data leaves your perimeter.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="gradient-primary shadow-elegant h-12 px-6">
                <Link to="/dashboard">Explore live dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 bg-white">
                <Link to="/architecture">See architecture</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© 2026 TrustDNA AI · Behavioral Identity Verification for Banking</div>
          <div>FinSpark'26 · Grand Finale Prototype</div>
        </div>
      </footer>
    </div>
  );
}
