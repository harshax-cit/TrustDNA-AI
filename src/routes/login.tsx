import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Fingerprint, KeyRound, User, CheckCircle2, Loader2 } from "lucide-react";

export const Route = createFileRoute("/login")({ component: Login });

const steps = [
  "Scanning CyberDNA…",
  "Verifying Behavioral Identity…",
  "Access Granted",
];

function Login() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"form" | "scan">("form");
  const [step, setStep] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase("scan");
    setStep(0);
    const t1 = setTimeout(() => setStep(1), 900);
    const t2 = setTimeout(() => setStep(2), 1900);
    const t3 = setTimeout(() => navigate({ to: "/dashboard" }), 2800);
    return () => [t1, t2, t3].forEach(clearTimeout);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left - branding */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 gradient-mesh overflow-hidden">
        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-elegant">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="font-semibold">TrustDNA AI</span>
        </Link>

        <div className="relative z-10 max-w-md">
          <div className="glass-strong rounded-3xl p-8 shadow-elegant">
            <Fingerprint className="h-14 w-14 text-primary" strokeWidth={1.2} />
            <h2 className="mt-5 text-2xl font-bold leading-tight">
              Your behavior is your password.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              TrustDNA AI verifies you continuously — not just at login. Every keystroke, click, and transaction is
              compared against your unique CyberDNA baseline.
            </p>
            <div className="mt-6 flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-success" />MFA enforced</div>
              <div className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-success" />Zero trust</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-muted-foreground">
          Protected by TrustDNA AI · Behavioral Identity Verification
        </div>
      </div>

      {/* Right - form or scan */}
      <div className="flex items-center justify-center p-6 md:p-12">
        {phase === "form" ? (
          <form onSubmit={handleSubmit} className="w-full max-w-md animate-fade-in-up">
            <div className="lg:hidden mb-8 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold">TrustDNA AI</span>
            </div>
            <h1 className="text-3xl font-bold">Sign in</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Access the TrustDNA behavioral security console.
            </p>

            <div className="mt-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="empId">Employee ID</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="empId" defaultValue="BNK10234" className="pl-10 h-11" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="pw">Password</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="pw" type="password" defaultValue="••••••••" className="pl-10 h-11" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mfa">MFA Verification</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Input
                      key={i}
                      maxLength={1}
                      defaultValue={String((i * 3) % 10)}
                      className="h-12 w-full text-center text-lg font-semibold"
                    />
                  ))}
                </div>
                <div className="text-[11px] text-muted-foreground">Enter the 6-digit code from your authenticator.</div>
              </div>

              <Button type="submit" className="w-full h-11 gradient-primary shadow-elegant">
                Verify & Sign in
              </Button>
              <div className="text-center text-xs text-muted-foreground">
                By continuing you agree to the enterprise acceptable-use policy.
              </div>
            </div>
          </form>
        ) : (
          <div className="w-full max-w-md text-center animate-fade-in-up">
            <div className="relative mx-auto h-40 w-40">
              <div className="absolute inset-0 rounded-full gradient-primary opacity-20 animate-pulse-ring" />
              <div className="absolute inset-4 rounded-full gradient-primary opacity-30 animate-pulse-ring" style={{ animationDelay: "0.4s" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full gradient-primary shadow-elegant">
                  <Fingerprint className="h-12 w-12 text-white" strokeWidth={1.4} />
                </div>
              </div>
            </div>
            <div className="mt-10 space-y-3">
              {steps.map((s, i) => (
                <div key={s} className={`flex items-center justify-center gap-3 text-sm transition-opacity ${
                  i <= step ? "opacity-100" : "opacity-30"
                }`}>
                  {i < step ? (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  ) : i === step ? (
                    <Loader2 className="h-4 w-4 text-primary animate-spin" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border border-border" />
                  )}
                  <span className={i === step ? "font-medium" : ""}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
