import { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const suggestions = [
  "Why was Rahul blocked?",
  "Show today's insider threats.",
  "Explain this Trust Score.",
  "Generate investigation report.",
];

const replies: Record<string, string> = {
  rahul: "Rahul Sharma (BNK10234) was blocked at 09:14 due to a chain of 5 anomalies: late-night access from an unknown VPN, privilege escalation to DB admin, export of 240K PII records, and an attempted ₹50 Lakh outbound transfer to an unlisted beneficiary. TrustDNA AI dropped his score from 82 → 32 in under 90 seconds and terminated the session.",
  threats: "3 Critical, 4 High, 2 Medium threats detected today. Top event: privilege escalation cluster in IT Operations (2 accounts). SOC has acknowledged 6 of 9. Full timeline available in Threat Timeline.",
  trust: "The Dynamic Trust Score fuses 6 behavioral signals — typing rhythm, mouse dynamics, login cadence, device fingerprint, geo-velocity, and transaction pattern — into a 0-100 score updated every 30 seconds. Scores below 50 trigger step-up authentication automatically.",
  report: "Investigation report generated for incident #INC-2847. Includes CyberDNA delta, session recording pointers, transaction trail, and recommended remediation. Ready for export as PDF or CSV.",
  default: "I can explain any trust score change, threat detection, or generate compliance-grade investigation reports. Try one of the suggestions above.",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hello — I'm TrustDNA Copilot. Ask me anything about behavior, risk, or a specific employee." },
  ]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const key = text.toLowerCase();
    const reply =
      key.includes("rahul") ? replies.rahul :
      key.includes("threat") || key.includes("insider") ? replies.threats :
      key.includes("trust") || key.includes("score") ? replies.trust :
      key.includes("report") || key.includes("investig") ? replies.report :
      replies.default;
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: reply }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full gradient-primary shadow-elegant transition-transform hover:scale-105"
        aria-label="Open AI Assistant"
      >
        {open ? <X className="h-6 w-6 text-white" /> : <Bot className="h-6 w-6 text-white" />}
        {!open && <span className="absolute inset-0 rounded-full animate-pulse-ring gradient-primary opacity-40" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] rounded-2xl glass-strong overflow-hidden animate-fade-in-up">
          <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3 gradient-primary">
            <Sparkles className="h-4 w-4 text-white" />
            <div className="text-sm font-semibold text-white">TrustDNA Copilot</div>
            <div className="ml-auto text-[10px] uppercase tracking-wider text-white/80">Live</div>
          </div>

          <div className="max-h-[360px] space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border/60 px-3 py-2">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border bg-white/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about any user or threat…"
                className="h-9 text-sm"
              />
              <Button type="submit" size="icon" className="h-9 w-9 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
