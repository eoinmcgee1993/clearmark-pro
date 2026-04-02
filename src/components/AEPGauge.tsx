import { useState, useEffect } from "react";

interface AEPGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  label?: string;
  dark?: boolean;
}

const AEPGauge = ({ score, size = 144, strokeWidth = 6, animate = true, label = "AEP Score", dark = false }: AEPGaugeProps) => {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  useEffect(() => {
    if (!animate) {
      setDisplayScore(score);
      return;
    }
    const duration = 1500;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(score * eased));
      if (progress >= 1) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [score, animate]);

  const scoreColor = dark
    ? "stroke-cc-cyan"
    : displayScore >= 80 ? "stroke-success" : displayScore >= 50 ? "stroke-yellow-500" : "stroke-orange-500";

  const textColor = dark
    ? "text-cc-cyan"
    : displayScore >= 80 ? "text-success" : displayScore >= 50 ? "text-yellow-600" : "text-orange-500";

  const numberColor = dark ? "text-cc-cyan" : "text-foreground";
  const subtextColor = dark ? "text-cc-muted" : "text-muted-foreground";
  const trackColor = dark ? "stroke-cc-border" : "stroke-secondary";

  const glowStyle = dark
    ? { filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" }
    : {};

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={glowStyle}>
          <circle
            cx="60" cy="60" r={radius} fill="none"
            className={trackColor} strokeWidth={strokeWidth}
          />
          <circle
            cx="60" cy="60" r={radius} fill="none"
            className={scoreColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.15s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-heading text-3xl font-bold ${numberColor}`}>{displayScore}</span>
          <span className={`font-body text-[9px] tracking-[0.15em] uppercase ${subtextColor}`}>of 100</span>
        </div>
      </div>
      <span className={`font-body text-[10px] tracking-[0.3em] uppercase ${textColor} mt-3`}>
        {label}
      </span>
    </div>
  );
};

export default AEPGauge;
