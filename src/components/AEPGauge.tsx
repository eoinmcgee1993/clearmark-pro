import { useState, useEffect } from "react";

interface AEPGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  label?: string;
}

const AEPGauge = ({ score, size = 144, strokeWidth = 6, animate = true, label = "AEP Score" }: AEPGaugeProps) => {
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

  const scoreColor = displayScore >= 80 ? "stroke-success" : displayScore >= 50 ? "stroke-yellow-500" : "stroke-orange-500";
  const textColor = displayScore >= 80 ? "text-success" : displayScore >= 50 ? "text-yellow-600" : "text-orange-500";

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r={radius} fill="none"
            className="stroke-secondary" strokeWidth={strokeWidth}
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
          <span className="font-heading text-3xl font-bold text-foreground">{displayScore}</span>
          <span className="font-body text-[9px] tracking-[0.15em] uppercase text-muted-foreground">of 100</span>
        </div>
      </div>
      <span className={`font-body text-[10px] tracking-[0.3em] uppercase ${textColor} mt-3`}>
        {label}
      </span>
    </div>
  );
};

export default AEPGauge;
