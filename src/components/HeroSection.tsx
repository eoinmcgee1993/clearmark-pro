import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ScanLoading from "@/components/scan/ScanLoading";
import CodeTerminal from "@/components/CodeTerminal";
import ClearmarkBadge from "@/components/ClearmarkBadge";
import AEPGauge from "@/components/AEPGauge";

interface HeroSectionProps {
  onSelectIndustry?: (industry: string, subtext: string) => void;
}

const HeroSection = ({ onSelectIndustry }: HeroSectionProps) => {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ score: number; url: string } | null>(null);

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
      setScoreResult({ score: 42, url: data.url });
    } catch (err: any) {
      toast.error(err.message || "Scan failed. Please check the URL and try again.");
    } finally {
      setScanning(false);
    }
  };

  return (
    <section id="scanner" className="min-h-screen flex items-center pt-24 pb-16 px-8">
      <div className="container mx-auto">
        {/* Centered Hero */}
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Verification Standard
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            Every Answer
            <br />
            <span className="text-primary italic">Deserves a Source.</span>
          </h1>

          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto mb-12">
            Verify your Answer Engine Presence. See how AI cites your brand — and where it doesn't.
          </p>
          {/* Editorial separator */}
          <div className="border-t border-border max-w-xs mx-auto mb-10" />

          {/* URL Input — Radar Scan Style */}
          <form onSubmit={handleScan} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <div className="relative w-full sm:w-auto flex-1 max-w-sm">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourbrand.com"
                className="w-full bg-background border border-border px-5 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all rounded-md"
              />
              {scanning && (
                <>
                  <div className="absolute inset-0 rounded-md border-2 border-primary/40 animate-radar-sweep pointer-events-none" />
                  <div className="absolute inset-0 rounded-md border-2 border-primary/25 animate-radar-sweep pointer-events-none" style={{ animationDelay: "0.5s" }} />
                  <div className="absolute inset-0 rounded-md border-2 border-primary/15 animate-radar-sweep pointer-events-none" style={{ animationDelay: "1s" }} />
                  <div className="absolute inset-0 rounded-md overflow-hidden pointer-events-none">
                    <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-scan-line" />
                  </div>
                </>
              )}
            </div>
            <button
              type="submit"
              disabled={scanning}
              className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-elevated shrink-0 disabled:opacity-60 rounded-md"
            >
              {scanning ? "Scanning…" : "Verify Now"}
            </button>
          </form>

          <p className="font-body text-xs text-muted-foreground">
            Free instant score · No login required ·{" "}
            <a href="/sample-report" className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors">
              Preview a Sample Report →
            </a>
          </p>

          {/* Scanning State */}
          {scanning && (
            <div className="mt-8">
              <ScanLoading />
            </div>
          )}

          {/* Score Result */}
          {scoreResult && !scanning && (
            <div className="mt-8 border border-border rounded-lg p-8 shadow-card animate-fade-in max-w-md mx-auto">
              <AEPGauge score={scoreResult.score} size={112} />
              <h3 className="font-heading text-xl font-bold text-foreground mt-4 mb-2">Verification Gap Detected</h3>
              <p className="font-body text-xs text-muted-foreground mb-4">{scoreResult.url}</p>
              <button
                onClick={() => navigate(`/auth?redirect=/scan&url=${encodeURIComponent(scoreResult.url)}`)}
                className="bg-primary text-primary-foreground px-6 py-2.5 font-body text-[10px] tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-elevated rounded-md"
              >
                Sign In for Full Report →
              </button>
            </div>
          )}

          {/* Pre-scan placeholder */}
          {!scoreResult && !scanning && (
            <div className="mt-8 border border-border rounded-lg p-8 shadow-card animate-fade-in max-w-md mx-auto">
              <AEPGauge score={0} animate={false} label="AEP Score" />
              <h3 className="font-heading text-xl font-bold text-muted-foreground mt-4 mb-2 pulse">
                Awaiting Verification…
              </h3>
              <p className="font-body text-xs text-muted-foreground">
                Enter a URL to verify your Answer Engine Presence
              </p>
            </div>
          )}
        </div>

        {/* Bottom Row: Code Terminal + Badge */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <CodeTerminal />
          <ClearmarkBadge />
        </div>

        {/* Stats Bar */}
        <div className="mt-16 border border-border rounded-lg p-10 shadow-card animate-fade-in max-w-4xl mx-auto glass-card" style={{ animationDelay: "0.4s" }}>
          <div className="grid grid-cols-3 gap-8">
            {[
              { value: "6", label: "Industry Verticals" },
              { value: "100%", label: "Schema Validity" },
              { value: "10", label: "Canonical Registry Blocks" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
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
