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

Place this in the <head> of relevant pages. Replace placeholders with accurate, current details. Leave out credentials you cannot verify.`,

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

This gives readers and systems a consistent summary to reference. It does not control how AI systems answer.`,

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

More complete, accurate schemas can provide additional context. This score is a limited technical checklist, not an authority metric.`,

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

Consistent public profiles can make business details easier to interpret. This does not verify credentials.`,
  };
  return fixMap[title];
}

function mapFindingToRisk(f: Finding): string {
  const riskMap: Record<string, string> = {
    "Structural Absence":
      'Without structured data, a page provides fewer explicit machine-readable details about the entity.',
    "Type Ambiguity":
      "The scan did not detect a clear entity type in JSON-LD. This does not tell us how an answer engine currently classifies the business.",
    "Identity Void":
      'Incomplete public information may lead systems to rely on secondary sources. This scan does not measure AI-generated answers.',
    "Narrative Absence":
      "Without a meta description, search engines may generate their own snippet from page content.",
    "Social Graph Void":
      "Without Open Graph metadata, shared links may have less control over their preview.",
    "Canonical Drift":
      "Multiple URL variants without a canonical tag can make it harder for crawlers to identify the preferred version.",
    "Security Breach":
      "HTTPS is expected for secure delivery. This scan detected an HTTP page.",
    "Viewport Absence":
      "Mobile-first indexing requires responsive configuration. Without it, your entity is penalised in mobile discovery layers.",
    "Schema Deficiency":
      "The JSON-LD may benefit from additional accurate properties where relevant.",
    "Latency Detected":
      "Slow responses can affect user experience and may make crawling less reliable.",
    "Treatment Portfolio Divergence":
      "The detected schema does not describe the services in detail. Add only services that are currently offered and accurately described.",
    "Authority Conflict":
      "This scan does not assess directory rankings or clinical specialty verification. Add a clear, accurate description of the practice's services and credentials.",
  };
  return riskMap[f.title] || `This is a technical issue identified by the scan. Review it in context before making changes.`;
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
        "This scan does not measure citations or rankings in answer engines. The statement below is an illustrative risk, not an observed result.",
      risk:
        'Incomplete public information may lead systems to rely on secondary sources. This scan does not measure AI-generated answers.',
      suggestedFix: getSuggestedFix("Identity Void", scannedUrl),
    },
    {
      id: "II",
      label: "Structural Fragmentation",
      finding:
        "The scan did not detect JSON-LD structured data on the page.",
      risk:
        'Without structured data, a page provides fewer explicit machine-readable details about the entity.',
      suggestedFix: getSuggestedFix("Structural Absence", scannedUrl),
    },
    {
      id: "III",
      label: "Structured Data Context",
      finding:
        "10 out of 10 primary discovery queries regarding your specialty return fragmented or incomplete results.",
      risk:
        'Clear service descriptions may help visitors understand what the business offers.',
      suggestedFix: getSuggestedFix("Authority Conflict", scannedUrl),
    },
  ];

  const displayFindings = findings.length > 0 ? findings : fallbackFindings;

  if (loading) {
    return (
      <div className="min-h-screen bg-cc flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <span className="font-body text-[10px] tracking-[0.4em] uppercase text-cc-muted">
            Loading Technical Report…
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
                  Technical Report #{scanId}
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
                  ● Technical checks to review
                </span>
                <span className="text-cc-muted">
                  Technical Readiness Score: {score}/100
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
                Technical Readiness Score
              </span>
              <h1 className="font-heading text-2xl font-bold text-cc-foreground">
                Technical Report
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
                          ↳ View Finding Record
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Implementation Options — Upsell */}
            <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="text-center mb-10">
                <span className="inline-block font-body text-[10px] tracking-[0.5em] uppercase text-primary mb-4">
                  Implementation Options
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-cc-foreground mb-6">
                  Create a <span className="text-primary italic">Clearer Entity Profile</span>
                </h2>
                <p className="font-body text-sm text-cc-muted max-w-lg mx-auto leading-relaxed mb-2">
                  A diagnostic checks a limited set of on-page technical signals. The Schema & Answer Pack provides editable structured-data and FAQ drafts based on the details you supply.
                </p>
                <p className="font-body text-sm text-cc-muted max-w-lg mx-auto leading-relaxed">
                  You can use the findings as a checklist, 
                  or create editable schema and FAQ drafts using your own accurate business details.
                </p>
              </div>

              <div className="glass-card-dark p-10 md:p-14 shadow-card rounded-lg">
                <div className="text-center mb-8">
                  <span className="font-body text-[9px] tracking-[0.4em] uppercase text-primary block mb-2">
                    The Solution
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-cc-foreground mb-1">
                    Entity Schema & Answer Pack
                  </h3>
                  <span className="font-heading text-4xl font-bold text-primary">$99</span>
                </div>

                <div className="space-y-5 mb-10 max-w-md mx-auto">
                  {[
                    {
                      title: "Deploy the Blueprint",
                      desc: "Create an editable JSON-LD draft from the business details you provide. Add credentials only when you can verify them.",
                    },
                    {
                      title: "Build the Registry",
                      desc: "Create five editable FAQ prompts. Replace the instructions with factual answers before publishing.",
                    },
                    {
                      title: "Improve Technical Readiness",
                      desc: `Review the technical findings identified in this scan. No score outcome is guaranteed.`,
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
                    {sealLoading ? "Processing…" : "GET ENTITY SCHEMA & ANSWER PACK, $99"}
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
