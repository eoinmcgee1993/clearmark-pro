import { useState, useEffect } from "react";

const phases = [
  "Scanning registries…",
  "Cross-referencing schema layers…",
  "Evaluating entity authority…",
  "Measuring AEP depth…",
  "Compiling verification summary…",
];

interface ScanLoadingProps {
  dark?: boolean;
}

const ScanLoading = ({ dark }: ScanLoadingProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const interval = 50;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const raw = step / steps;
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.min(eased * 100, 99));
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const phaseIndex = Math.min(Math.floor(progress / 20), phases.length - 1);

  const trackStroke = dark ? "stroke-cc-border" : "stroke-secondary";
  const arcStroke = dark ? "stroke-cc-cyan" : "stroke-primary";
  const textColor = dark ? "text-cc-cyan" : "text-foreground";
  const mutedColor = dark ? "text-cc-muted" : "text-muted-foreground";

  const glowStyle = dark
    ? { filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" }
    : {};

  return (
    <div className="text-center animate-fade-in py-12">
      <span className={`inline-block font-body text-[10px] tracking-[0.4em] uppercase ${mutedColor} mb-8`}>
        Verifying Presence
      </span>

      <div className="relative w-32 h-32 mx-auto mb-8">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={glowStyle}>
          <circle cx="60" cy="60" r="54" fill="none" className={trackStroke} strokeWidth="4" />
          <circle
            cx="60" cy="60" r="54" fill="none"
            className={arcStroke}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 54}
            strokeDashoffset={2 * Math.PI * 54 - (progress / 100) * 2 * Math.PI * 54}
            style={{ transition: "stroke-dashoffset 0.15s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-heading text-2xl font-bold ${textColor}`}>
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      <p className={`font-body text-xs tracking-[0.15em] ${mutedColor} h-5 transition-opacity duration-300`}>
        {phases[phaseIndex]}
      </p>
    </div>
  );
};

export default ScanLoading;
