import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

const sampleScore = 42;
const sampleUrl = "https://example-clinic.com";

const sampleFindings = [
  {
    id: "I",
    label: "Semantic Noise Analysis",
    finding:
      "Global Answer Engines (Perplexity, ChatGPT, Gemini) are currently bypassing this domain in favor of secondary, unverified directories.",
    risk:
      'Clinical mastery is being narrated by third-party algorithms rather than an authoritative voice. This leads to "Hallucinated" credentials and diluted prestige.',
  },
  {
    id: "II",
    label: "Structural Fragmentation",
    finding:
      "The website lacks a Sovereign Metadata Layer (JSON-LD). MedicalBusiness detected but missing medicalSpecialty and hasCredential properties.",
    risk:
      'Without a hardcoded architectural blueprint, AI crawlers see the site as a collection of "Ranked Links" rather than a Canonical Source of Truth.',
  },
  {
    id: "III",
    label: "Narrative Absence",
    finding:
      "No meta description found. Answer engines have no textual summary to reference when constructing entity profiles.",
    risk:
      "Without a textual summary, answer engines will fabricate one from secondary sources, diluting the professional narrative.",
  },
  {
    id: "IV",
    label: "Social Graph Void",
    finding:
      "No Open Graph metadata detected. The entity has no visual or contextual presence when shared across platforms.",
    risk:
      "Shared links render as generic text, reducing referral authority and click-through from social discovery layers.",
  },
  {
    id: "V",
    label: "Canonical Drift",
    finding:
      "No canonical URL declared. Duplicate content signals may fragment authority across multiple URLs.",
    risk:
      "Search and answer engines split ranking signals across variants, weakening the Provenance Index by up to 40%.",
  },
];

const circumference = 2 * Math.PI * 54;
const offset = circumference - (sampleScore / 100) * circumference;

const SampleReport = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Sample Diagnostic Report — Folio Renaissance</title>
        <meta
          name="description"
          content="Preview a full Provenance Diagnostic Report. See the exact findings, risk analysis, and restoration protocol included in every $9 audit."
        />
        <link rel="canonical" href="https://folio-renaissance-canvas.lovable.app/sample-report" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Sample Diagnostic Report",
            description:
              "Example Provenance Index diagnostic report showing AI visibility findings and risk analysis.",
            isPartOf: { "@type": "WebSite", name: "Folio Renaissance" },
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background relative">
        {/* Blueprint grid overlay */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--border) / 0.25) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.25) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10">
          <Header />

          <section className="pt-32 pb-24 px-8">
            <div className="container mx-auto max-w-3xl">
              {/* Sample Banner */}
              <div className="bg-primary/5 border border-primary/20 px-6 py-3 mb-10 text-center animate-fade-in">
                <p className="font-body text-sm text-foreground">
                  This is a <strong>sample report</strong> using demo data.{" "}
                  <button
                    onClick={() => navigate("/")}
                    className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                  >
                    Scan your own site →
                  </button>
                </p>
              </div>

              {/* Report Header */}
              <div className="text-center mb-4 animate-fade-in">
                <span className="inline-block font-body text-[9px] tracking-[0.5em] uppercase text-muted-foreground mb-6 border border-border px-4 py-2">
                  Provenance Diagnostic Record #FR-SAMPLE
                </span>
              </div>

              <div className="gold-border-subtle p-4 mb-12 animate-fade-in">
                <div className="flex items-center justify-between font-body text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-destructive font-semibold">
                    ● Critical Identity Divergence Detected
                  </span>
                  <span className="text-muted-foreground">
                    Current Index: {sampleScore}/100
                  </span>
                </div>
              </div>

              {/* Score Gauge */}
              <div className="flex flex-col items-center mb-16 animate-fade-in">
                <div className="relative w-44 h-44 mb-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" className="stroke-border" strokeWidth="3" />
                    <circle
                      cx="60" cy="60" r="54" fill="none"
                      className="stroke-orange-500" strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-4xl font-bold text-foreground">{sampleScore}</span>
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground">of 100</span>
                  </div>
                </div>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-orange-500 mb-1">
                  Provenance Index
                </span>
                <h1 className="font-heading text-2xl font-bold text-foreground">
                  The Anatomy of Divergence
                </h1>
                <p className="font-body text-xs text-muted-foreground mt-2">{sampleUrl}</p>
              </div>

              {/* Findings Cards */}
              <div className="space-y-6 mb-20">
                {sampleFindings.map((f, i) => (
                  <div
                    key={f.id}
                    className="gold-border-subtle p-8 md:p-10 shadow-soft animate-fade-in"
                    style={{ animationDelay: `${0.15 * (i + 1)}s` }}
                  >
                    <div className="flex items-start gap-6">
                      <span className="font-heading text-3xl font-bold text-gold/60 shrink-0 leading-none mt-1">
                        {f.id}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-heading text-lg font-bold text-foreground mb-4">
                          {f.label}
                        </h3>

                        <div className="mb-4">
                          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-muted-foreground block mb-2">
                            Finding
                          </span>
                          <p className="font-body text-sm text-foreground leading-relaxed font-light">
                            {f.finding}
                          </p>
                        </div>

                        <div className="border-t border-border pt-4">
                          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-destructive block mb-2">
                            The Risk
                          </span>
                          <p className="font-body text-sm text-muted-foreground leading-relaxed font-light italic">
                            {f.risk}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Restoration Protocol — CTA */}
              <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
                <div className="text-center mb-10">
                  <span className="inline-block font-body text-[10px] tracking-[0.5em] uppercase text-gold mb-4">
                    Restoration Protocol
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                    The Path to <span className="text-gold italic">Permanence</span>
                  </h2>
                  <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed mb-2">
                    This sample shows what a real diagnostic reveals about any domain.
                  </p>
                  <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
                    Ready to see <span className="text-foreground font-medium">your own</span> Anatomy of Divergence?
                  </p>
                </div>

                <div className="gold-border-subtle p-10 md:p-14 shadow-card bg-card">
                  <div className="text-center mb-8">
                    <span className="font-body text-[9px] tracking-[0.4em] uppercase text-gold block mb-2">
                      Start Here
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-1">
                      Scan Your Domain
                    </h3>
                    <p className="font-body text-xs text-muted-foreground mt-2 max-w-sm mx-auto">
                      Get your free Provenance Index score instantly. Unlock the full diagnostic for $9.
                    </p>
                  </div>

                  <div className="space-y-5 mb-10 max-w-md mx-auto">
                    {[
                      { title: "Free Score", desc: "See your Provenance Index in seconds — no login required." },
                      { title: "$9 Diagnostic", desc: "Unlock the full Anatomy of Divergence with personalized risk analysis." },
                      { title: "$299 Master Folio", desc: "Seal your credentials permanently into the AI discovery layer." },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-3">
                        <span className="text-gold mt-1 shrink-0 text-lg">✓</span>
                        <div>
                          <span className="font-heading text-sm font-bold text-foreground block">{item.title}</span>
                          <span className="font-body text-xs text-muted-foreground font-light">{item.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => navigate("/")}
                      className="bg-primary text-primary-foreground px-16 py-6 font-body text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98]"
                    >
                      SCAN YOUR SITE FREE
                    </button>
                    <p className="mt-4 font-body text-[10px] text-muted-foreground tracking-wider">
                      Free score · No credit card required
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default SampleReport;
