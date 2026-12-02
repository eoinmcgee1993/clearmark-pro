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
      "This fictional example does not measure citations or rankings in Perplexity, ChatGPT, Gemini, or other answer engines.",
    risk:
      'Incomplete public information may lead systems to rely on secondary sources. This is an illustrative risk, not an observed result.',
  },
  {
    id: "II",
    label: "Structural Fragmentation",
    finding:
      "The example page contains no JSON-LD block. This check does not verify credentials or medical registrations.",
    risk:
      'Without structured data, a page provides fewer explicit machine-readable details about the entity.',
  },
  {
    id: "III",
    label: "Narrative Absence",
    finding:
      "No meta description was detected. Search engines may generate their own snippet from page content.",
    risk:
      "Without a meta description, search engines may choose a snippet from the page content.",
  },
  {
    id: "IV",
    label: "Social Graph Void",
    finding:
      "No Open Graph metadata was detected. Shared links may have less control over their preview.",
    risk:
      "Shared links may have less control over their preview image and description.",
  },
  {
    id: "V",
    label: "Canonical Drift",
    finding:
      "No canonical URL was detected. If URL variants exist, crawlers may have difficulty identifying the preferred version.",
    risk:
      "Multiple URL variants without a canonical tag can make it harder for crawlers to identify the preferred version. No ranking impact is measured here.",
  },
];

const circumference = 2 * Math.PI * 54;
const offset = circumference - (sampleScore / 100) * circumference;

const SampleReport = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Sample Technical Report — Clearmark</title>
        <meta
          name="description"
          content="Preview an illustrative technical report. Scores and findings on this page are fictional demo data, not results from a real website."
        />
        <link rel="canonical" href="https://clearmarkio.lovable.app/sample-report" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Sample Technical Report",
            description:
              "Illustrative technical-readiness report using fictional scan data. It does not measure AI citations or business verification.",
            isPartOf: { "@type": "WebSite", name: "Clearmark" },
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background relative">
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
          <Header />

          <section className="pt-32 pb-24 px-8">
            <div className="container mx-auto max-w-3xl">
              {/* Sample Banner */}
              <div className="glass-card-dark border-cc-cyan/20 px-6 py-3 mb-10 text-center animate-fade-in rounded-lg">
                <p className="font-body text-sm text-foreground">
                  This is a <strong>fictional sample report</strong>. The score, findings and risk statements are illustrative only and are not measurements of a real website.{" "}
                  <button
                    onClick={() => navigate("/")}
                    className="text-cc-cyan underline underline-offset-2 hover:text-cc-cyan/80 transition-colors"
                  >
                    Scan your own site →
                  </button>
                </p>
              </div>

              {/* Report Header */}
              <div className="text-center mb-4 animate-fade-in">
                <span className="inline-block font-body text-[9px] tracking-[0.5em] uppercase text-muted-foreground mb-6 border border-border px-4 py-2 rounded">
                  Technical Report #CM-SAMPLE
                </span>
              </div>

              <div className="glass-card-dark p-4 mb-12 animate-fade-in rounded-lg">
                <div className="flex items-center justify-between font-body text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-destructive font-semibold">
                    ● Technical checks to review
                  </span>
                  <span className="text-muted-foreground">
                    Current Technical Readiness Score: {sampleScore}/100
                  </span>
                </div>
              </div>

              {/* Score Gauge */}
              <div className="flex flex-col items-center mb-16 animate-fade-in">
                <div className="relative w-44 h-44 mb-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={{ filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" }}>
                    <circle cx="60" cy="60" r="54" fill="none" className="stroke-border" strokeWidth="3" />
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
                    <span className="font-heading text-4xl font-bold text-cc-cyan">{sampleScore}</span>
                    <span className="font-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground">of 100</span>
                  </div>
                </div>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cc-cyan mb-1">
                  Technical Readiness Score
                </span>
                <h1 className="font-heading text-2xl font-bold text-foreground">
                  Technical Report
                </h1>
                <p className="font-body text-xs text-muted-foreground mt-2">{sampleUrl}</p>
              </div>

              {/* Findings Cards */}
              <div className="space-y-6 mb-20">
                {sampleFindings.map((f, i) => (
                  <div
                    key={f.id}
                    className={`glass-card-dark p-8 md:p-10 animate-fade-in rounded-lg ${
                      i === 0 ? "border-l-2 border-l-destructive" : "border-l-2 border-l-primary/40"
                    }`}
                    style={{ animationDelay: `${0.15 * (i + 1)}s` }}
                  >
                    <div className="flex items-start gap-6">
                      <span className="font-heading text-3xl font-bold text-cc-cyan/40 shrink-0 leading-none mt-1">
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

              {/* CTA */}
              <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
                <div className="text-center mb-10">
                  <span className="inline-block font-body text-[10px] tracking-[0.5em] uppercase text-cc-cyan mb-4">
                    Resolution Protocol
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Create a <span className="text-cc-cyan italic">Clearer Entity Profile</span>
                  </h2>
                  <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed mb-2">
                    This sample shows what a real diagnostic reveals about any domain.
                  </p>
                  <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
                    Ready to see <span className="text-foreground font-medium">your own</span> Technical Report?
                  </p>
                </div>

                <div className="glass-card-dark p-10 md:p-14 rounded-lg" style={{ boxShadow: "0 0 40px -10px hsl(185 100% 55% / 0.1)" }}>
                  <div className="text-center mb-8">
                    <span className="font-body text-[9px] tracking-[0.4em] uppercase text-cc-cyan block mb-2">
                      Start Here
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-1">
                      Scan Your Domain
                    </h3>
                    <p className="font-body text-xs text-muted-foreground mt-2 max-w-sm mx-auto">
                      Get a free technical-readiness scan. Unlock the detailed technical report for $9.
                    </p>
                  </div>

                  <div className="space-y-5 mb-10 max-w-md mx-auto">
                    {[
                      { title: "Free Score", desc: "See your Technical Readiness Score in seconds — no login required." },
                      { title: "$9 Diagnostic", desc: "Unlock the full Technical Report with personalized risk analysis." },
                      { title: "$99 Schema & Answer Pack", desc: "Create editable JSON-LD and FAQ drafts from details you supply. No third-party verification or ranking guarantee." },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-3">
                        <span className="text-success mt-1 shrink-0 text-lg">✓</span>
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
                      className="bg-primary text-primary-foreground px-16 py-6 font-body text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] rounded-md"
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
