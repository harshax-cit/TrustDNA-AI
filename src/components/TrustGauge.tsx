interface TrustGaugeProps {
  score: number;
  size?: number;
  label?: string;
}

export function TrustGauge({ score, size = 220, label = "Trust Score" }: TrustGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (clamped / 100) * circ;

  const color =
    clamped >= 80 ? "oklch(0.68 0.18 155)" :
    clamped >= 60 ? "oklch(0.78 0.16 82)" :
    clamped >= 40 ? "oklch(0.72 0.19 55)" :
    "oklch(0.62 0.24 27)";

  const status =
    clamped >= 80 ? "Trusted" :
    clamped >= 60 ? "Monitor" :
    clamped >= 40 ? "Elevated Risk" :
    "Critical";

  return (
    <div className="relative flex flex-col items-center" style={{ width: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`gauge-${score}`} x1="0" x2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.7" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="oklch(0.94 0.01 255)" strokeWidth={stroke}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={`url(#gauge-${score})`} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-5xl font-bold tabular-nums" style={{ color }}>
          {clamped}
        </div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
        <div className="text-[11px] font-medium mt-0.5" style={{ color }}>{status}</div>
      </div>
    </div>
  );
}
