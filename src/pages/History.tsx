import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";

interface ScanRecord {
  id: string;
  url: string;
  score: number;
  findings: { severity: string }[];
  meta: { title: string | null };
  performance: { responseTime: number };
  created_at: string;
}

const History = () => {
  const navigate = useNavigate();
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth", { replace: true });
        return;
      }
      fetchHistory();
    });
  }, [navigate]);

  const fetchHistory = async () => {
    const { data, error } = await supabase
      .from("scan_history")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setScans(data as unknown as ScanRecord[]);
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };

  const scoreColor = (score: number) =>
    score >= 80 ? "text-verified-green" :
    score >= 50 ? "text-yellow-600" :
    "text-destructive";

  const scoreLabel = (score: number) =>
    score >= 80 ? "Verified" :
    score >= 50 ? "Partial" :
    "Gap Detected";

  return (
    <div className="min-h-screen bg-background">
      <Header onSignOut={handleSignOut} showAuth />
      <section className="pt-32 pb-16 px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Verification Archive
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Scan <span className="text-primary italic">History</span>
            </h1>
            <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto">
              Review your past verification audits and track AEP Score alignment over time.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <span className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground animate-pulse">
                Loading Archive…
              </span>
            </div>
          ) : scans.length === 0 ? (
            <div className="cm-border p-12 shadow-card text-center">
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">No Scans Yet</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Run your first verification audit to begin building your archive.
              </p>
              <button
                onClick={() => navigate("/scan")}
                className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
              >
                Start Scanning
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {scans.map((scan, i) => {
                const criticalCount = scan.findings?.filter((f) => f.severity === "critical").length || 0;
                const warningCount = scan.findings?.filter((f) => f.severity === "warning").length || 0;
                const date = new Date(scan.created_at);

                return (
                  <button
                    key={scan.id}
                    onClick={() => navigate(`/scan?url=${encodeURIComponent(scan.url)}`)}
                    className="w-full cm-border p-6 md:p-8 shadow-soft animate-fade-in flex items-center gap-6 text-left transition-all duration-300 hover:shadow-card hover:border-primary/40"
                    style={{ animationDelay: `${0.05 * i}s` }}
                  >
                    {/* Score circle */}
                    <div className="relative w-16 h-16 shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="54" fill="none" className="stroke-muted" strokeWidth="6" />
                        <circle
                          cx="60" cy="60" r="54" fill="none"
                          className="stroke-primary"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 54}
                          strokeDashoffset={2 * Math.PI * 54 - (scan.score / 100) * 2 * Math.PI * 54}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-heading text-sm font-bold text-foreground">{scan.score}</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm text-foreground truncate">{scan.url}</p>
                      <p className="font-body text-xs text-muted-foreground mt-1">
                        {scan.meta?.title || "Untitled Page"}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`font-body text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 ${scoreColor(scan.score)} bg-current/10`}>
                          {scoreLabel(scan.score)}
                        </span>
                        {criticalCount > 0 && (
                          <span className="font-body text-[9px] tracking-[0.1em] uppercase text-destructive">
                            {criticalCount} critical
                          </span>
                        )}
                        {warningCount > 0 && (
                          <span className="font-body text-[9px] tracking-[0.1em] uppercase text-primary">
                            {warningCount} warning{warningCount !== 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Date */}
                    <div className="text-right shrink-0 hidden sm:block">
                      <p className="font-body text-[10px] tracking-[0.1em] uppercase text-muted-foreground">
                        {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                      <p className="font-body text-[10px] text-muted-foreground">
                        {date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default History;
