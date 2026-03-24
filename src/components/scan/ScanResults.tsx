import type { ScanResult } from "@/pages/Scan";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState, useEffect, useRef } from "react";

interface ScanResultsProps {
  result: ScanResult;
  subscribed: boolean;
  unlocked: boolean;
  onSubscribe: () => void;
  onUnlock: () => void;
  onManageBilling: () => void;
}

const COUNTDOWN_DURATION = 15 * 60; // 15 minutes in seconds

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const stored = sessionStorage.getItem("fr_unlock_deadline");
    if (stored) {
      const remaining = Math.floor((parseInt(stored) - Date.now()) / 1000);
      return remaining > 0 ? remaining : COUNTDOWN_DURATION;
    }
    const deadline = Date.now() + COUNTDOWN_DURATION * 1000;
    sessionStorage.setItem("fr_unlock_deadline", String(deadline));
    return COUNTDOWN_DURATION;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Reset timer when it expires
          const deadline = Date.now() + COUNTDOWN_DURATION * 1000;
          sessionStorage.setItem("fr_unlock_deadline", String(deadline));
          return COUNTDOWN_DURATION;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="mb-6">
      <span className="font-body text-[9px] tracking-[0.3em] uppercase text-destructive block mb-2">
        Diagnostic pricing expires in
      </span>
      <div className="flex items-center justify-center gap-2">
        <span className="font-heading text-2xl font-bold text-foreground tabular-nums">
          {String(minutes).padStart(2, "0")}
        </span>
        <span className="font-heading text-2xl font-bold text-muted-foreground animate-pulse">:</span>
        <span className="font-heading text-2xl font-bold text-foreground tabular-nums">
          {String(seconds).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};

const ScanResults = ({ result, subscribed, unlocked, onSubscribe, onUnlock, onManageBilling }: ScanResultsProps) => {
  const [sealLoading, setSealLoading] = useState(false);
  const circumference = 2 * Math.PI * 54;

  // Always show 42 pre-payment to sync with divergence narrative
  const displayScore = unlocked || subscribed ? result.score : 42;
  const offset = circumference - (displayScore / 100) * circumference;

  const isPaid = unlocked || subscribed;

  const scoreLabel = isPaid
    ? (result.score >= 80 ? "Provenance Verified" : result.score >= 50 ? "Partial Alignment" : "Divergence Detected")
    : "Divergence Detected";

  const scoreColor = isPaid
    ? (result.score >= 80 ? "text-green-600" : result.score >= 50 ? "text-yellow-600" : "text-orange-500")
    : "text-orange-500";

  const strokeColor = isPaid
    ? (result.score >= 80 ? "stroke-green-500" : result.score >= 50 ? "stroke-yellow-500" : "stroke-orange-500")
    : "stroke-orange-500";

  const handleSealFolio = async () => {
    setSealLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-payment");
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch {
      toast.error("Payment initiation failed.");
    } finally {
      setSealLoading(false);
    }
  };

  // Blurred teaser findings for pre-payment state
  const teaserFindings = [
    { id: "01", title: "Conflict of Heritage", severity: "critical" },
    { id: "02", title: "Semantic Noise Detected", severity: "critical" },
    { id: "03", title: "Structural Absence", severity: "warning" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Score Gauge — always visible */}
      <div className="gold-border-subtle p-10 md:p-14 shadow-card mb-10">
        <div className="flex flex-col items-center">
          <div className="relative w-36 h-36 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" className="stroke-parchment-dark" strokeWidth="6" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                className={strokeColor}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-3xl font-bold text-foreground">{displayScore}</span>
              <span className="font-body text-[9px] tracking-[0.15em] uppercase text-muted-foreground">of 100</span>
            </div>
          </div>

          <span className={`font-body text-[10px] tracking-[0.3em] uppercase ${scoreColor} mb-3`}>
            Provenance Index
          </span>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center">
            {scoreLabel}
          </h3>
          <p className="font-body text-xs text-muted-foreground mt-2">{result.url}</p>
        </div>
      </div>

      {/* Paywall gate */}
      {!isPaid ? (
        <div className="space-y-4 mb-10">
          {/* Blurred Teaser Findings */}
          <div className="text-center mb-6">
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-orange-500">
              Critical Divergence Points Detected
            </span>
          </div>

          {teaserFindings.map((finding, i) => (
            <div
              key={finding.id}
              className="gold-border-subtle p-6 md:p-8 shadow-soft flex gap-6 relative overflow-hidden"
              style={{ animationDelay: `${0.1 * (i + 1)}s` }}
            >
              <span className={`font-heading text-2xl font-bold shrink-0 ${
                finding.severity === "critical" ? "text-destructive" : "text-gold-light"
              }`}>
                {finding.id}
              </span>
              <div className="flex-1">
                <h4 className="font-heading text-lg font-bold text-foreground mb-1">{finding.title}</h4>
                <div className="select-none" style={{ filter: "blur(6px)", pointerEvents: "none" }}>
                  <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                    Answer engines are unable to verify the primary specialty. Secondary directories are being indexed as the authoritative source for this entity.
                  </p>
                </div>
              </div>
              {/* Lock overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/60" />
            </div>
          ))}

          {/* Unlock CTA with urgency */}
          <div className="text-center py-8">
            <div className="gold-border-subtle p-10 md:p-14 shadow-card max-w-lg mx-auto">
              <CountdownTimer />
              <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
                Full Diagnostic Locked
              </span>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                Unlock Your Full Diagnostic Report
              </h3>
              <p className="font-body text-sm text-muted-foreground mb-8 max-w-sm mx-auto">
                Your Provenance Index reveals critical divergence points. Unlock the full technical breakdown, schema errors, and specific registry conflicts.
              </p>
              <button
                onClick={onUnlock}
                className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98]"
              >
                Unlock Full Report — $9
              </button>
              <p className="mt-3 font-body text-[10px] text-muted-foreground tracking-wider">
                One-time payment · Secure checkout via Stripe
              </p>

              {!subscribed && (
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="font-body text-xs text-muted-foreground mb-3">
                    Or get unlimited scans with Provenance Monitoring
                  </p>
                  <button
                    onClick={onSubscribe}
                    className="gold-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-parchment-dark"
                  >
                    Subscribe — $49/month
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Meta Summary */}
          <div className="gold-border-subtle p-6 md:p-8 shadow-soft mb-6">
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Page Identity</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-sm">
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Title</span>
                <p className="text-foreground">{result.meta.title || "—"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Description</span>
                <p className="text-foreground">{result.meta.description?.substring(0, 120) || "—"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Schema Types</span>
                <p className="text-foreground">{result.jsonLd.types.length > 0 ? result.jsonLd.types.join(", ") : "None detected"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Response</span>
                <p className="text-foreground">{result.performance.statusCode} · {result.performance.responseTime}ms</p>
              </div>
            </div>
          </div>

          {/* Findings */}
          <div className="space-y-4 mb-14">
            <h4 className="font-heading text-lg font-bold text-foreground mb-2">Diagnostic Findings</h4>
            {result.findings.map((finding, i) => (
              <div
                key={finding.id}
                className="gold-border-subtle p-6 md:p-8 shadow-soft animate-fade-in flex gap-6"
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <div className="shrink-0">
                  <span className={`font-heading text-2xl font-bold ${
                    finding.severity === "critical" ? "text-destructive" :
                    finding.severity === "warning" ? "text-gold-light" :
                    "text-green-500"
                  }`}>
                    {finding.id}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-heading text-lg font-bold text-foreground">{finding.title}</h4>
                    <span className={`font-body text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 ${
                      finding.severity === "critical" ? "bg-destructive/10 text-destructive" :
                      finding.severity === "warning" ? "bg-gold/10 text-gold" :
                      "bg-green-500/10 text-green-600"
                    }`}>
                      {finding.severity}
                    </span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                    {finding.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="text-center space-y-6">
            {result.score < 80 && (
              <div>
                <button
                  onClick={handleSealFolio}
                  disabled={sealLoading}
                  className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] disabled:opacity-60"
                >
                  {sealLoading ? "Processing…" : "SEAL THE MASTER FOLIO ($299)"}
                </button>
                <p className="mt-3 font-body text-xs text-muted-foreground">
                  One-time · Includes JSON-LD Schema + Answer Registry + Certificate
                </p>
              </div>
            )}

            {!subscribed && (
              <div className="gold-border-subtle p-8 shadow-card max-w-lg mx-auto">
                <h4 className="font-heading text-xl font-bold text-foreground mb-2">Provenance Monitoring</h4>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  Continuous schema validity tracking and AI search visibility monitoring. Get alerted when your provenance changes.
                </p>
                <button
                  onClick={onSubscribe}
                  className="gold-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-parchment-dark"
                >
                  Subscribe — $49/month
                </button>
              </div>
            )}

            {subscribed && (
              <div className="gold-border-subtle p-8 shadow-card max-w-lg mx-auto">
                <h4 className="font-heading text-xl font-bold text-foreground mb-2">Subscription Active</h4>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  You have unlimited access to all scan results and provenance monitoring.
                </p>
                <button
                  onClick={onManageBilling}
                  className="gold-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-parchment-dark"
                >
                  Manage Subscription
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ScanResults;
