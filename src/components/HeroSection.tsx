import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ScanLoading from "@/components/scan/ScanLoading";
import restoredHeart from "@/assets/restored-heart.png";

interface HeroSectionProps {
  onSelectIndustry?: (industry: string, subtext: string) => void;
}

const HeroSection = ({ onSelectIndustry }: HeroSectionProps) => {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ score: number; url: string } | null>(null);
  const [industrySubtext, setIndustrySubtext] = useState<string | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    setScanning(true);
    setScoreResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("scan-url", {
        body: { url: trimmed },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      // Always display 42 on homepage to sync with Findings section
      setScoreResult({ score: 42, url: data.url });
    } catch (err: any) {
      toast.error(err.message || "Scan failed. Please check the URL and try again.");
    } finally {
      setScanning(false);
    }
  };

  // Always show divergence state on homepage — verified only appears in /vault
  const scoreLabel = "Divergence Detected";
  const scoreColor = "text-orange-500";
  const strokeColor = "stroke-orange-500";

  const circumference = 2 * Math.PI * 54;

  return (
    <section id="scanner" className="min-h-screen flex items-center pt-24 pb-16 px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
          {/* Text Side */}
          <div className="text-center lg:text-left animate-fade-in lg:pr-16">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
              Generative & Answer Engine Provenance
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[0.95] mb-8">
              Establish Your
              <br />
              <span className="text-gold italic">Answer Engine Authority.</span>
            </h1>

            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 mb-12 font-light">
              The discovery layer has shifted from ranked links to generated answers.
              Audit your provenance to understand how answer engines represent your entity — and where alignment is absent.
            </p>

            {/* URL Input */}
            <form onSubmit={handleScan} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-6">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourbrand.com"
                className="w-full sm:w-auto flex-1 max-w-sm bg-background border border-border px-5 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                disabled={scanning}
                className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated shrink-0 disabled:opacity-60"
              >
                {scanning ? "Scanning…" : "Scan Now"}
              </button>
            </form>

            {/* Dynamic subtext when industry is selected */}
            {industrySubtext ? (
              <p className="font-body text-xs text-gold lg:text-left text-center italic animate-fade-in">
                {industrySubtext}
              </p>
            ) : (
              <p className="font-body text-xs text-muted-foreground lg:text-left text-center">
                Free instant score · No login required ·{" "}
                <a href="/sample-report" className="text-gold font-medium underline underline-offset-4 hover:text-gold/80 transition-colors">
                  Preview a Sample Report →
                </a>
              </p>
            )}

            {/* Pulsing "Analyzing..." initial state */}
            {!scoreResult && !scanning && (
              <div className="mt-8 gold-border-subtle p-8 shadow-card animate-fade-in">
                <div className="flex items-center gap-8">
                  <div className="relative w-28 h-28 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" className="stroke-parchment-dark" strokeWidth="6" />
                      <circle
                        cx="60" cy="60" r="54" fill="none"
                        className="stroke-gold/40"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference * 0.75}
                        style={{ animation: "spin 3s linear infinite", transformOrigin: "center" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-heading text-lg font-bold text-muted-foreground pulse">—</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-1">
                      Provenance Index
                    </span>
                    <h3 className="font-heading text-xl font-bold text-muted-foreground mb-2 pulse">
                      Analyzing…
                    </h3>
                    <p className="font-body text-xs text-muted-foreground">
                      Enter a URL to begin your provenance audit
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Inline Score Result */}
            {scanning && (
              <div className="mt-8">
                <ScanLoading />
              </div>
            )}
            {scoreResult && !scanning && (
              <div className="mt-8 gold-border-subtle p-8 shadow-card animate-fade-in">
                <div className="flex items-center gap-8">
                  <div className="relative w-28 h-28 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" className="stroke-parchment-dark" strokeWidth="6" />
                      <circle cx="60" cy="60" r="54" fill="none" className={strokeColor} strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference - (scoreResult.score / 100) * circumference}
                        style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-heading text-2xl font-bold text-foreground">{scoreResult.score}</span>
                      <span className="font-body text-[8px] tracking-[0.15em] uppercase text-muted-foreground">of 100</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className={`font-body text-[10px] tracking-[0.3em] uppercase ${scoreColor} block mb-1`}>
                      Provenance Index
                    </span>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">{scoreLabel}</h3>
                    <p className="font-body text-xs text-muted-foreground mb-4">{scoreResult.url}</p>
                    <button
                      onClick={() => navigate(`/auth?redirect=/scan&url=${encodeURIComponent(scoreResult.url)}`)}
                      className="bg-primary text-primary-foreground px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
                    >
                      Sign In for Full Report →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Image Side */}
          <div className="relative flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative w-full max-w-lg lg:max-w-none">
              <div className="hero-vignette relative overflow-hidden">
                <img
                  src={restoredHeart}
                  alt="Restored Heart — Renaissance anatomical illustration with gold leaf detail"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-20 gold-border-subtle p-10 shadow-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="grid grid-cols-3 gap-8">
            {[
              { value: "6", label: "Industry Verticals" },
              { value: "100%", label: "Schema Validity" },
              { value: "10", label: "Canonical Registry Blocks" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
