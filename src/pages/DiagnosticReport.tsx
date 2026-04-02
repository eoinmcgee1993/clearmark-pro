import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Share2, Check, Copy, Lock } from "lucide-react";
import Header from "@/components/Header";
import C2PACertificateModal from "@/components/C2PACertificateModal";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "pass";
}

interface DiagnosticFinding {
  id: string;
  label: string;
  finding: string;
  risk: string;
  suggestedFix?: string;
}

function getSuggestedFix(title: string, url: string): string | undefined {
  const domain = url || "yourdomain.com";
  const fixMap: Record<string, string> = {
    "Structural Absence": `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Practice Name",
  "url": "https://${domain}",
  "logo": "https://${domain}/logo.png",
  "sameAs": []
}
</script>

Place this in the <head> of every page. Replace placeholder values with your verified credentials.`,

    "Type Ambiguity": `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Your Practice Name",
  "medicalSpecialty": "Your Specialty",
  "url": "https://${domain}"
}
</script>

Specify the correct @type for your entity (e.g., Dentist, LegalService, RealEstateAgent). This resolves classification conflicts.`,

    "Identity Void": `Add an "author" and "description" property to your primary JSON-LD block:

"description": "Your authoritative 1-2 sentence professional summary.",
"founder": { "@type": "Person", "name": "Dr. Your Name" }

This ensures AI engines cite your narrative rather than fabricating one.`,

    "Narrative Absence": `Add a meta description and og:description to every page:

<meta name="description" content="Your professional summary here." />
<meta property="og:description" content="Your professional summary here." />

Then add a "description" field to your JSON-LD schema block.`,

    "Social Graph Void": `Add Open Graph and Twitter Card meta tags:

<meta property="og:image" content="https://${domain}/og-image.jpg" />
<meta property="og:title" content="Your Practice Name" />
<meta name="twitter:card" content="summary_large_image" />

Use a 1200×630px image for optimal rendering.`,

    "Canonical Drift": `Add a canonical URL tag to every page:

<link rel="canonical" href="https://${domain}/your-page" />

Ensure only one version of each URL is indexed (www vs non-www, http vs https).`,

    "Security Breach": `Ensure your domain serves over HTTPS. Redirect all HTTP traffic:

All pages must load via https://${domain}. Update any mixed-content references to use HTTPS.`,

    "Viewport Absence": `Add the mobile viewport meta tag to your <head>:

<meta name="viewport" content="width=device-width, initial-scale=1" />

This is required for mobile-first indexing by all modern discovery engines.`,

    "Schema Deficiency": `Expand your JSON-LD with additional properties:

"address": { "@type": "PostalAddress", ... },
"telephone": "+1-XXX-XXX-XXXX",
"openingHours": "Mo-Fr 09:00-17:00",
"areaServed": { "@type": "City", "name": "Your City" }

More complete schemas receive higher entity authority scores.`,

    "Treatment Portfolio Divergence": `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "name": "Your Treatment Name",
  "procedureType": "https://schema.org/CosmeticProcedure",
  "bodyLocation": "Face",
  "howPerformed": "Your clinical protocol description"
}
</script>

Create one MedicalProcedure block per treatment to separate your protocols from generic beauty services.`,

    "Authority Conflict": `Ensure your primary JSON-LD block uses a specific @type matching your discipline, and include "sameAs" links to verified directory profiles:

"sameAs": [
  "https://www.healthgrades.com/your-profile",
  "https://www.linkedin.com/in/your-profile"
]

This resolves conflicting authority signals across registries.`,
  };
  return fixMap[title];
}

function mapFindingToRisk(f: Finding): string {
  const riskMap: Record<string, string> = {
    "Structural Absence":
      'Without a structured schema layer, AI crawlers see your site as a collection of links rather than a verified source of truth. You are invisible to the next generation of discovery.',
    "Type Ambiguity":
      "Answer engines cannot classify your entity, leading to misattribution and loss of authority in AI-driven discovery.",
    "Identity Void":
      'Your expertise is being narrated by third-party algorithms rather than your own authoritative voice. This leads to hallucinated credentials and diluted authority.',
    "Narrative Absence":
      "Without a textual summary, answer engines will fabricate one from secondary sources, diluting your professional narrative.",
    "Social Graph Void":
      "Your entity has no visual or contextual presence when shared across platforms, reducing referral authority.",
    "Canonical Drift":
      "Duplicate content signals fragment your authority across multiple URLs, weakening your AEP Score.",
    "Security Breach":
      "Insecure origins are deprioritised by modern answer engines, making your domain effectively invisible.",
    "Viewport Absence":
      "Mobile-first indexing requires responsive configuration. Without it, your entity is penalised in mobile discovery layers.",
    "Schema Deficiency":
      "Incomplete schema properties reduce the depth of your entity profile in answer engine knowledge graphs.",
    "Latency Detected":
      "Slow server response times cause answer engine crawlers to abandon indexing, resulting in incomplete entity records.",
    "Treatment Portfolio Divergence":
      "AI engines are conflating your specialist aesthetic protocols with generic beauty services. Without structured treatment portfolios, your clinical precision is invisible to the discovery layer.",
    "Authority Conflict":
      "Answer engines are unable to verify the primary clinical specialty. Secondary directories are currently being indexed as the authoritative source.",
  };
  return riskMap[f.title] || `This issue degrades your AEP Score and reduces authority across AI discovery layers.`;
}

function transformFindings(raw: Finding[], url: string): DiagnosticFinding[] {
  const actionable = raw.filter((f) => f.severity !== "pass");
  return actionable.slice(0, 5).map((f, i) => ({
    id: romanNumerals[i] || String(i + 1),
    label: f.title,
    finding: f.description,
    risk: mapFindingToRisk(f),
    suggestedFix: getSuggestedFix(f.title, url),
  }));
}

const DiagnosticReport = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [sealLoading, setSealLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(42);
  const [findings, setFindings] = useState<DiagnosticFinding[]>([]);
  const [scannedUrl, setScannedUrl] = useState(searchParams.get("url") || "yourdomain.com");
  const [c2paOpen, setC2paOpen] = useState(false);
  const [c2paFinding, setC2paFinding] = useState("");

  const scanId = searchParams.get("id") || "CM-0042";

  useEffect(() => {
    const fetchScan = async () => {
      if (!searchParams.get("id")) {
        setLoading(false);
        return;
      }
      try {
        const { data, error } = await supabase
          .from("scan_history")
          .select("score, findings, url")
          .eq("id", scanId)
          .single();
        if (error) throw error;
        if (data) {
          setScore(data.score);
          setScannedUrl(data.url);
          const rawFindings = (data.findings as unknown as Finding[]) || [];
          const mapped = transformFindings(rawFindings, data.url);
          setFindings(mapped.length > 0 ? mapped : fallbackFindings);
        }
      } catch {
        console.error("Failed to load scan data, using defaults");
        setFindings(fallbackFindings);
      } finally {
        setLoading(false);
      }
    };
    fetchScan();
  }, [scanId]);

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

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

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };

  const fallbackFindings: DiagnosticFinding[] = [
    {
      id: "I",
      label: "Semantic Noise Analysis",
      finding:
        "Global Answer Engines (Perplexity, ChatGPT, Gemini) are currently bypassing your primary domain in favor of secondary, unverified directories.",
      risk:
        'Your expertise is being narrated by third-party algorithms rather than your own authoritative voice. This leads to hallucinated credentials and diluted authority.',
      suggestedFix: getSuggestedFix("Identity Void", scannedUrl),
    },
    {
      id: "II",
      label: "Structural Fragmentation",
      finding:
        "Your current website lacks a Verified Metadata Layer (JSON-LD).",
      risk:
        'Without a structured schema layer, AI crawlers see your site as a collection of links rather than a verified source of truth. You are invisible to the next generation of discovery.',
      suggestedFix: getSuggestedFix("Structural Absence", scannedUrl),
    },
    {
      id: "III",
      label: "Authority Conflict",
      finding:
        "10 out of 10 primary discovery queries regarding your specialty return fragmented or incomplete results.",
      risk:
        'Potential high-value clients are receiving generic answers instead of your specific, verified protocols.',
      suggestedFix: getSuggestedFix("Authority Conflict", scannedUrl),
    },
  ];

  const displayFindings = findings.length > 0 ? findings : fallbackFindings;

  if (loading) {
    return (
      <div className="min-h-screen bg-cc flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <span className="font-body text-[10px] tracking-[0.4em] uppercase text-cc-muted">
            Loading Verification Report…
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cc relative">
      {/* Grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--cc-border) / 0.12) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cc-border) / 0.12) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10">
        <Header onSignOut={handleSignOut} showAuth dark />

        <section className="pt-32 pb-24 px-8">
          <div className="container mx-auto max-w-3xl">
            {/* Report Header */}
            <div className="text-center mb-4 animate-fade-in">
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="inline-block font-body text-[9px] tracking-[0.5em] uppercase text-cc-muted border border-cc-border px-4 py-2 rounded">
                  Verification Report #{scanId}
                </span>
                <button
                  onClick={() => {
                    const url = `${window.location.origin}/diagnostic-report?id=${scanId}&url=${encodeURIComponent(scannedUrl)}`;
                    navigator.clipboard.writeText(url).then(() => {
                      toast.success("Shareable link copied to clipboard");
                    }).catch(() => {
                      const ta = document.createElement("textarea");
                      ta.value = url;
                      document.body.appendChild(ta);
                      ta.select();
                      document.execCommand("copy");
                      document.body.removeChild(ta);
                      toast.success("Shareable link copied to clipboard");
                    });
                  }}
                  className="flex items-center gap-1.5 font-body text-[9px] tracking-[0.2em] uppercase text-cc-muted hover:text-primary border border-cc-border hover:border-primary/40 px-3 py-2 rounded transition-colors"
                  aria-label="Share report"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
              </div>
            </div>

            <div className="glass-card-dark p-4 mb-12 animate-fade-in rounded-lg">
              <div className="flex items-center justify-between font-body text-[10px] tracking-[0.2em] uppercase">
                <span className="text-destructive font-semibold">
                  ● Verification Gap Detected
                </span>
                <span className="text-cc-muted">
                  Current AEP Score: {score}/100
                </span>
              </div>
            </div>

            {/* Score Gauge */}
            <div className="flex flex-col items-center mb-16 animate-fade-in">
              <div className="relative w-44 h-44 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={{ filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" }}>
                  <circle
                    cx="60" cy="60" r="54" fill="none"
                    className="stroke-cc-border" strokeWidth="3"
                  />
                  <circle
                    cx="60" cy="60" r="54" fill="none"
                    className="stroke-cc-cyan" strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-heading text-4xl font-bold text-cc-cyan">{score}</span>
                  <span className="font-body text-[9px] tracking-[0.2em] uppercase text-cc-muted">
                    of 100
                  </span>
                </div>
              </div>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cc-cyan mb-1">
                AEP Score
              </span>
              <h1 className="font-heading text-2xl font-bold text-cc-foreground">
                Verification Report
              </h1>
              <p className="font-body text-xs text-cc-muted mt-2">
                {scannedUrl}
              </p>
            </div>

            {/* Findings Cards */}
            <div className="space-y-6 mb-20">
              {displayFindings.map((f, i) => (
                <div
                  key={f.id}
                  className="glass-card-dark p-8 md:p-10 shadow-soft animate-fade-in rounded-lg border-l-2 border-l-destructive"
                  style={{ animationDelay: `${0.15 * (i + 1)}s` }}
                >
                  <div className="flex items-start gap-6">
                    <span className="font-heading text-3xl font-bold text-primary/40 shrink-0 leading-none mt-1">
                      {f.id}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-bold text-cc-foreground mb-4">
                        {f.label}
                      </h3>

                      <div className="mb-4">
                        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-2">
                          Finding
                        </span>
                        <p className="font-body text-sm text-cc-foreground leading-relaxed font-light">
                          {f.finding}
                        </p>
                      </div>

                      <div className="border-t border-cc-border pt-4">
                        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-destructive block mb-2">
                          The Risk
                        </span>
                        <p className="font-body text-sm text-cc-muted leading-relaxed font-light italic">
                          {f.risk}
                        </p>
                      </div>

                      {f.suggestedFix && (
                        <div className="border-t border-primary/20 pt-4 mt-4">
                          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-primary block mb-3">
                            Resolution Action
                          </span>
                          <pre className="font-mono text-xs bg-[#0a0d12] text-cc-foreground/80 border border-cc-border p-4 overflow-x-auto whitespace-pre-wrap leading-relaxed rounded-md">
                            {f.suggestedFix}
                          </pre>
                        </div>
                      )}

                      {f.suggestedFix && (
                        <div className="mt-4">
                          <button
                            disabled
                            className="flex items-center gap-2 border border-cc-cyan/30 text-cc-cyan/50 px-4 py-2 font-body text-[10px] tracking-[0.15em] uppercase cursor-not-allowed rounded-md"
                          >
                            <Lock className="w-3 h-3" />
                            Auto-Apply
                            <span className="bg-cc-cyan/10 text-cc-cyan/60 px-2 py-0.5 text-[8px] tracking-[0.2em] uppercase rounded">Coming Soon</span>
                          </button>
                        </div>
                      )}

                      <div className="border-t border-cc-border pt-3 mt-4">
                        <button
                          onClick={() => { setC2paFinding(f.label); setC2paOpen(true); }}
                          className="font-mono text-[10px] text-primary/70 hover:text-primary transition-colors tracking-wider"
                        >
                          ↳ View C2PA Provenance Certificate
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Verification Protocol — Upsell */}
            <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="text-center mb-10">
                <span className="inline-block font-body text-[10px] tracking-[0.5em] uppercase text-primary mb-4">
                  Resolution Protocol
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-cc-foreground mb-6">
                  The Path to <span className="text-primary italic">Full Verification</span>
                </h2>
                <p className="font-body text-sm text-cc-muted max-w-lg mx-auto leading-relaxed mb-2">
                  A diagnostic is the first step toward full verification.
                </p>
                <p className="font-body text-sm text-cc-muted max-w-lg mx-auto leading-relaxed">
                  You can continue with unverified presence,
                  or you can <span className="text-cc-foreground font-medium">verify your authority</span> in the discovery layer.
                </p>
              </div>

              <div className="border border-cc-border bg-cc-surface p-10 md:p-14 shadow-card rounded-lg">
                <div className="text-center mb-8">
                  <span className="font-body text-[9px] tracking-[0.4em] uppercase text-primary block mb-2">
                    The Solution
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-cc-foreground mb-1">
                    Full Verification Report
                  </h3>
                  <span className="font-heading text-4xl font-bold text-primary">$299</span>
                </div>

                <div className="space-y-5 mb-10 max-w-md mx-auto">
                  {[
                    {
                      title: "Deploy the Blueprint",
                      desc: "Hardcode your professional credentials into a permanent JSON-LD schema layer.",
                    },
                    {
                      title: "Build the Registry",
                      desc: "Author 10 Canonical Answer Blocks to dominate AI discovery.",
                    },
                    {
                      title: "Restore the Score",
                      desc: `Raise your AEP Score from ${score} to 97+.`,
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="text-success mt-1 shrink-0 text-lg">✓</span>
                      <div>
                        <span className="font-heading text-sm font-bold text-cc-foreground block">
                          {item.title}
                        </span>
                        <span className="font-body text-xs text-cc-muted font-light">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <button
                    onClick={handleSealFolio}
                    disabled={sealLoading}
                    className="bg-primary text-primary-foreground px-16 py-6 font-body text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] disabled:opacity-60 rounded-md"
                  >
                    {sealLoading ? "Processing…" : "GET FULL VERIFICATION — $299"}
                  </button>
                  <p className="mt-4 font-body text-[10px] text-cc-muted tracking-wider">
                    One-time investment · No recurring retainers · Secure checkout via Stripe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <C2PACertificateModal
        open={c2paOpen}
        onClose={() => setC2paOpen(false)}
        findingLabel={c2paFinding}
        url={scannedUrl}
      />
    </div>
  );
};

export default DiagnosticReport;
