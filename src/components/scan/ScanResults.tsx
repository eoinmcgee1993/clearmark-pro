import type { ScanResult } from "@/pages/Scan";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";

interface ScanResultsProps {
  result: ScanResult;
  subscribed: boolean;
  unlocked: boolean;
  onSubscribe: () => void;
  onUnlock: () => void;
  onManageBilling: () => void;
  dark?: boolean;
}

const ScanResults = ({ result, subscribed, unlocked, onSubscribe, onUnlock, onManageBilling, dark }: ScanResultsProps) => {
  const [sealLoading, setSealLoading] = useState(false);
  const circumference = 2 * Math.PI * 54;

  const displayScore = result.score;
  const offset = circumference - (displayScore / 100) * circumference;
  const isPaid = unlocked || subscribed;

  const scoreLabel = result.score >= 80
    ? "Strong technical signals"
    : result.score >= 50
      ? "Developing technical signals"
      : "Technical improvements needed";

  const fg = dark ? "text-cc-foreground" : "text-foreground";
  const muted = dark ? "text-cc-muted" : "text-muted-foreground";
  const cardBorder = dark ? "" : "cm-border";
  const cardClass = dark ? "glass-card-dark" : "";
  const surfaceBg = dark ? "bg-cc-surface/50" : "";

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

  const teaserFindings = result.findings.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Score Gauge */}
      <div className={`${cardBorder} ${cardClass} p-10 md:p-14 shadow-card mb-10 rounded-lg`}>
        <div className="flex flex-col items-center">
          <div className="relative w-36 h-36 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={dark ? { filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" } : {}}>
              <circle cx="60" cy="60" r="54" fill="none" className={dark ? "stroke-cc-border" : "stroke-muted"} strokeWidth="6" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                className={dark ? "stroke-cc-cyan" : "stroke-primary"}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`font-heading text-3xl font-bold ${dark ? "text-cc-cyan" : fg}`}>{displayScore}</span>
              <span className={`font-body text-[9px] tracking-[0.15em] uppercase ${muted}`}>of 100</span>
            </div>
          </div>

          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-primary mb-3">
            Technical Readiness Score
          </span>
          <h3 className={`font-heading text-2xl md:text-3xl font-bold ${fg} text-center`}>
            {scoreLabel}
          </h3>
          <p className={`font-body text-xs ${muted} mt-2`}>{result.url}</p>
        </div>
      </div>

      {/* Paywall gate */}
      {!isPaid ? (
        <div className="space-y-4 mb-10">
          <div className="text-center mb-6">
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">
              Technical Checks to Review
            </span>
          </div>

          {teaserFindings.map((finding, i) => (
            <div
              key={finding.id}
              className={`${cardBorder} ${cardClass} p-6 md:p-8 shadow-soft flex gap-6 relative overflow-hidden rounded-lg ${
                finding.severity === "critical" ? "border-l-2 border-l-destructive" : "border-l-2 border-l-primary/40"
              }`}
              style={{ animationDelay: `${0.1 * (i + 1)}s` }}
            >
              <span className={`font-heading text-2xl font-bold shrink-0 ${
                finding.severity === "critical" ? "text-destructive" : "text-primary/50"
              }`}>
                {finding.id}
              </span>
              <div className="flex-1">
                <h4 className={`font-heading text-lg font-bold ${fg} mb-1`}>{finding.title}</h4>
                <div className="select-none" style={{ filter: "blur(6px)", pointerEvents: "none" }}>
                  <p className={`font-body text-sm ${muted} font-light leading-relaxed`}>
                    {finding.description}
                  </p>
                </div>
              </div>
              <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-transparent ${dark ? "to-cc/60" : "to-background/60"}`} />
            </div>
          ))}

          {/* Unlock CTA */}
          <div className="text-center py-8">
            <div className={`${cardBorder} ${cardClass} p-10 md:p-14 shadow-card max-w-lg mx-auto rounded-lg`}>
              
              <span className={`inline-block font-body text-[10px] tracking-[0.4em] uppercase ${muted} mb-4`}>
                Full Report Locked
              </span>
              <h3 className={`font-heading text-2xl font-bold ${fg} mb-3`}>
                Unlock the Detailed Technical Report
              </h3>
              <p className={`font-body text-sm ${muted} mb-8 max-w-sm mx-auto`}>
                This score reflects a limited set of on-page technical checks. The report shows the scan's actual findings, schema details and metadata. It does not measure AI citations or verify business identity.
              </p>
              <button
                onClick={onUnlock}
                className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] rounded-md"
              >
                Unlock Detailed Report, $9
              </button>
              <p className={`mt-3 font-body text-[10px] ${muted} tracking-wider`}>
                One-time payment · Secure checkout via Stripe
              </p>

              {!subscribed && (
                <div className={`mt-8 pt-8 border-t ${dark ? "border-cc-border" : "border-border"}`}>
                  <p className={`font-body text-xs ${muted} mb-3`}>
                    Or choose higher scan limits
                  </p>
                  <button
                    onClick={onSubscribe}
                    className={`border ${dark ? "border-cc-border" : "border-border"} px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase ${fg} transition-all duration-300 ${dark ? "hover:bg-cc-surface" : "hover:bg-muted"} rounded-md`}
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
          <div className={`${cardBorder} ${cardClass} p-6 md:p-8 shadow-soft mb-6 rounded-lg`}>
            <h4 className={`font-heading text-lg font-bold ${fg} mb-4`}>Page Identity</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-sm">
              <div>
                <span className={`${muted} text-[10px] tracking-[0.15em] uppercase block mb-1`}>Title</span>
                <p className={fg}>{result.meta.title || "—"}</p>
              </div>
              <div>
                <span className={`${muted} text-[10px] tracking-[0.15em] uppercase block mb-1`}>Description</span>
                <p className={fg}>{result.meta.description?.substring(0, 120) || "—"}</p>
              </div>
              <div>
                <span className={`${muted} text-[10px] tracking-[0.15em] uppercase block mb-1`}>Schema Types</span>
                <p className={fg}>{result.jsonLd.types.length > 0 ? result.jsonLd.types.join(", ") : "None detected"}</p>
              </div>
              <div>
                <span className={`${muted} text-[10px] tracking-[0.15em] uppercase block mb-1`}>Response</span>
                <p className={fg}>{result.performance.statusCode} · {result.performance.responseTime}ms</p>
              </div>
            </div>
          </div>

          {/* Findings */}
          <div className="space-y-4 mb-14">
            <h4 className={`font-heading text-lg font-bold ${fg} mb-2`}>Technical Findings</h4>
            {result.findings.map((finding, i) => (
              <div
                key={finding.id}
                className={`${cardBorder} ${cardClass} p-6 md:p-8 shadow-soft animate-fade-in flex gap-6 rounded-lg ${
                  finding.severity === "critical" ? "border-l-2 border-l-destructive" :
                  finding.severity === "warning" ? "border-l-2 border-l-primary/40" :
                  "border-l-2 border-l-success"
                }`}
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <div className="shrink-0">
                  <span className={`font-heading text-2xl font-bold ${
                    finding.severity === "critical" ? "text-destructive" :
                    finding.severity === "warning" ? "text-primary/50" :
                    "text-success"
                  }`}>
                    {finding.id}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-heading text-lg font-bold ${fg}`}>{finding.title}</h4>
                    <span className={`font-body text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 rounded ${
                      finding.severity === "critical" ? "bg-destructive/10 text-destructive" :
                      finding.severity === "warning" ? "bg-primary/10 text-primary" :
                      "bg-success/10 text-success"
                    }`}>
                      {finding.severity}
                    </span>
                  </div>
                  <p className={`font-body text-sm ${muted} font-light leading-relaxed`}>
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
                  className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] disabled:opacity-60 rounded-md"
                >
                  {sealLoading ? "Processing…" : "GET ENTITY SCHEMA & ANSWER PACK ($99)"}
                </button>
                <p className={`mt-3 font-body text-xs ${muted}`}>
                  One-time · Includes editable JSON-LD and FAQ drafts plus an implementation record. No third-party certification.
                </p>
              </div>
            )}

            {!subscribed && (
              <div className={`${cardBorder} ${cardClass} p-8 shadow-card max-w-lg mx-auto rounded-lg`}>
                <h4 className={`font-heading text-xl font-bold ${fg} mb-2`}>Higher Fair-Use Scan Limits</h4>
                <p className={`font-body text-sm ${muted} mb-4`}>
                  Higher fair-use limits for on-demand technical scans and access to saved reports while your subscription is active. No continuous background monitoring is included.
                </p>
                <button
                  onClick={onSubscribe}
                  className={`border ${dark ? "border-cc-border" : "border-border"} px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase ${fg} transition-all duration-300 ${dark ? "hover:bg-cc-surface" : "hover:bg-muted"} rounded-md`}
                >
                  Subscribe — $49/month
                </button>
              </div>
            )}

            {subscribed && (
              <div className={`${cardBorder} ${cardClass} p-8 shadow-card max-w-lg mx-auto rounded-lg`}>
                <h4 className={`font-heading text-xl font-bold ${fg} mb-2`}>Subscription Active</h4>
                <p className={`font-body text-sm ${muted} mb-4`}>
                  Your subscription provides higher fair-use scan limits and access to saved reports. No background monitoring is included.
                </p>
                <button
                  onClick={onManageBilling}
                  className={`border ${dark ? "border-cc-border" : "border-border"} px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase ${fg} transition-all duration-300 ${dark ? "hover:bg-cc-surface" : "hover:bg-muted"} rounded-md`}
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
