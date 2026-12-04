import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Header from "@/components/Header";
import ScanInput from "@/components/scan/ScanInput";
import ScanLoading from "@/components/scan/ScanLoading";
import ScanResults from "@/components/scan/ScanResults";

export interface ScanResult {
  score: number;
  url: string;
  scanId?: string;
  findings: {
    id: string;
    title: string;
    description: string;
    severity: "critical" | "warning" | "pass";
  }[];
  jsonLd: {
    found: boolean;
    types: string[];
    raw: string[];
    issues: string[];
  };
  meta: {
    title: string | null;
    description: string | null;
    ogTitle: string | null;
    ogDescription: string | null;
    ogImage: string | null;
    canonical: string | null;
    robotsMeta: string | null;
  };
  performance: {
    responseTime: number;
    statusCode: number;
    hasHttps: boolean;
    hasMobileViewport: boolean;
  };
}

const Scan = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [verifying, setVerifying] = useState(!!searchParams.get("unlocked") && !!searchParams.get("session_id"));

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth", { replace: true });
        return;
      }
      supabase.functions.invoke("check-subscription").then(({ data }) => {
        if (data?.subscribed) setSubscribed(true);
      });
    });
  }, [navigate]);

  // Verify the exact Stripe Checkout Session before unlocking a saved scan.
  useEffect(() => {
    const unlockedId = searchParams.get("unlocked");
    const sessionId = searchParams.get("session_id");
    const returnedUrl = searchParams.get("url");
    if (!unlockedId) return;
    if (!sessionId) {
      setVerifying(false);
      toast.error("Missing checkout reference. Contact support if payment was taken.");
      return;
    }

    setVerifying(true);
    supabase.functions.invoke("verify-scan-payment", {
      body: { scanId: unlockedId, sessionId },
    }).then(({ data, error }) => {
      if (!error && data?.paid) {
        toast.success("Scan report unlocked.");
        navigate(`/diagnostic-report?id=${unlockedId}&url=${encodeURIComponent(returnedUrl || "")}`, { replace: true });
      } else {
        setVerifying(false);
        toast.error("Payment could not be verified. Please try again.");
      }
    }).catch(() => {
      setVerifying(false);
      toast.error("Verification failed. Please try again.");
    });
  }, [searchParams, navigate]);

  const handleScan = async (url: string) => {
    setScanning(true);
    setResult(null);
    setUnlocked(false);
    try {
      const { data, error } = await supabase.functions.invoke("scan-url", {
        body: { url },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      if (data?.cached) {
        toast.success("Returning your previously unlocked report.");
        setUnlocked(true);
      }
      setResult(data as ScanResult);
    } catch (err: any) {
      toast.error(err.message || "Scan failed. Please check the URL and try again.");
    } finally {
      setScanning(false);
    }
  };

  const handleUnlock = async () => {
    if (!result?.scanId) {
      toast.error("No scan to unlock.");
      return;
    }
    try {
      const { data, error } = await supabase.functions.invoke("unlock-scan", {
        body: { scanId: result.scanId, scannedUrl: result.url },
      });
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch {
      toast.error("Unable to start checkout.");
    }
  };

  const handleSubscribe = async () => {
    try {
      const { data, error } = await supabase.functions.invoke("create-subscription");
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch {
      toast.error("Unable to start subscription checkout.");
    }
  };

  const handleManageBilling = async () => {
    try {
      const { data, error } = await supabase.functions.invoke("customer-portal");
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch {
      toast.error("Unable to open billing portal.");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-cc flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <svg className="w-full h-full -rotate-90 animate-spin" style={{ animationDuration: "2s" }} viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" className="stroke-cc-border" strokeWidth="4" />
              <circle cx="60" cy="60" r="54" fill="none" className="stroke-primary" strokeWidth="4" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54} strokeDashoffset={2 * Math.PI * 54 * 0.7} />
            </svg>
          </div>
          <span className="font-body text-[10px] tracking-[0.4em] uppercase text-cc-muted">
            Verifying payment…
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cc">
      <Header onSignOut={handleSignOut} showAuth dark />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--cc-border) / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cc-border) / 0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <section className="relative z-10 pt-32 pb-16 px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-cc-muted mb-4">
              Clearmark Scanner
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-cc-foreground mb-4">
              Verify Your <span className="text-primary italic">Presence</span>
            </h1>
            <p className="font-body text-sm text-cc-muted max-w-lg mx-auto">
              Enter any URL to scan for JSON-LD schema, structured data integrity, and Answer Engine Presence.
            </p>
          </div>

          <ScanInput onScan={handleScan} loading={scanning} dark />

          {scanning && <ScanLoading dark />}
          {result && !scanning && (
            <ScanResults
              result={result}
              subscribed={subscribed}
              unlocked={unlocked}
              onSubscribe={handleSubscribe}
              onUnlock={handleUnlock}
              onManageBilling={handleManageBilling}
              dark
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default Scan;
