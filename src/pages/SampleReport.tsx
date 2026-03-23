import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

const sampleResult = {
  score: 62,
  url: "https://example-clinic.com",
  findings: [
    { id: "01", title: "Schema Detected", description: "Valid JSON-LD found with type(s): MedicalBusiness. Entity classification is possible.", severity: "pass" as const },
    { id: "02", title: "Schema Deficiency", description: "MedicalBusiness missing 'medicalSpecialty' — answer engines cannot determine clinical focus.", severity: "warning" as const },
    { id: "03", title: "Schema Deficiency", description: "Medical entity missing credentials. Without hasCredential, authority signals are absent.", severity: "warning" as const },
    { id: "04", title: "Narrative Absence", description: "No meta description found. Answer engines have no textual summary to reference.", severity: "warning" as const },
    { id: "05", title: "Canonical Drift", description: "No canonical URL declared. Duplicate content signals may fragment authority across multiple URLs.", severity: "warning" as const },
    { id: "06", title: "Social Graph Void", description: "No Open Graph metadata detected. The entity has no visual presence in shared contexts.", severity: "critical" as const },
  ],
  meta: {
    title: "Example Clinic — Board Certified Dermatology",
    description: null,
    ogTitle: null,
    ogDescription: null,
    ogImage: null,
    canonical: null,
    robotsMeta: null,
  },
  performance: {
    responseTime: 1240,
    statusCode: 200,
    hasHttps: true,
    hasMobileViewport: true,
  },
  jsonLd: {
    found: true,
    types: ["MedicalBusiness"],
    raw: [],
    issues: ["MedicalBusiness missing 'medicalSpecialty'", "Medical entity missing credentials"],
  },
};

const SampleReport = () => {
  const navigate = useNavigate();
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (sampleResult.score / 100) * circumference;

  const scoreLabel = "Partial Alignment";
  const scoreColor = "text-yellow-600";

  return (
    <>
      <Helmet>
        <title>Sample Scan Report — Folio Renaissance</title>
        <meta name="description" content="See a full example of our AI visibility audit. Understand exactly what your Provenance Index report includes before scanning your own site." />
        <link rel="canonical" href="https://folio-renaissance-canvas.lovable.app/sample-report" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Sample Scan Report",
            description: "Example Provenance Index audit report showing JSON-LD schema analysis and AI search visibility scoring.",
            isPartOf: { "@type": "WebSite", name: "Folio Renaissance" },
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <section className="pt-32 pb-16 px-8">
          <div className="container mx-auto max-w-4xl">
            {/* Banner */}
            <div className="bg-primary/5 border border-primary/20 px-6 py-3 mb-10 text-center animate-fade-in">
              <p className="font-body text-sm text-foreground">
                This is a <strong>sample report</strong> using demo data.{" "}
                <button onClick={() => navigate("/")} className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">
                  Scan your own site for free →
                </button>
              </p>
            </div>

            <div className="text-center mb-12 animate-fade-in">
              <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
                Example Report
              </span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Sample <span className="text-gold italic">Provenance Audit</span>
              </h1>
              <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto">
                Here's what a full scan report looks like — including the score, diagnostic findings, and page identity analysis.
              </p>
            </div>

            {/* Score Gauge */}
            <div className="gold-border-subtle p-10 md:p-14 shadow-card mb-10 animate-fade-in">
              <div className="flex flex-col items-center">
                <div className="relative w-36 h-36 mb-8">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" className="stroke-parchment-dark" strokeWidth="6" />
                    <circle cx="60" cy="60" r="54" fill="none" className="stroke-gold" strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={circumference} strokeDashoffset={offset}
                      style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-3xl font-bold text-foreground">{sampleResult.score}</span>
                    <span className="font-body text-[9px] tracking-[0.15em] uppercase text-muted-foreground">of 100</span>
                  </div>
                </div>
                <span className={`font-body text-[10px] tracking-[0.3em] uppercase ${scoreColor} mb-3`}>Provenance Index</span>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center">{scoreLabel}</h3>
                <p className="font-body text-xs text-muted-foreground mt-2">{sampleResult.url}</p>
              </div>
            </div>

            {/* Meta Summary */}
            <div className="gold-border-subtle p-6 md:p-8 shadow-soft mb-6 animate-fade-in">
              <h4 className="font-heading text-lg font-bold text-foreground mb-4">Page Identity</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-sm">
                <div>
                  <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Title</span>
                  <p className="text-foreground">{sampleResult.meta.title}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Description</span>
                  <p className="text-foreground">—</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Schema Types</span>
                  <p className="text-foreground">{sampleResult.jsonLd.types.join(", ")}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Response</span>
                  <p className="text-foreground">{sampleResult.performance.statusCode} · {sampleResult.performance.responseTime}ms</p>
                </div>
              </div>
            </div>

            {/* Findings */}
            <div className="space-y-4 mb-14">
              <h4 className="font-heading text-lg font-bold text-foreground mb-2">Diagnostic Findings</h4>
              {sampleResult.findings.map((finding, i) => (
                <div key={finding.id} className="gold-border-subtle p-6 md:p-8 shadow-soft animate-fade-in flex gap-6"
                  style={{ animationDelay: `${0.1 * (i + 1)}s` }}>
                  <div className="shrink-0">
                    <span className={`font-heading text-2xl font-bold ${
                      finding.severity === "critical" ? "text-destructive" :
                      finding.severity === "warning" ? "text-gold-light" : "text-green-500"
                    }`}>{finding.id}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading text-lg font-bold text-foreground">{finding.title}</h4>
                      <span className={`font-body text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 ${
                        finding.severity === "critical" ? "bg-destructive/10 text-destructive" :
                        finding.severity === "warning" ? "bg-gold/10 text-gold" : "bg-green-500/10 text-green-600"
                      }`}>{finding.severity}</span>
                    </div>
                    <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{finding.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center gold-border-subtle p-10 shadow-card animate-fade-in">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-3">Ready to see your own score?</h3>
              <p className="font-body text-sm text-muted-foreground mb-8 max-w-md mx-auto">
                Enter your URL on the homepage to get your Provenance Index instantly — no login required for the score.
              </p>
              <button onClick={() => navigate("/")}
                className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98]">
                Scan Your Site Free
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default SampleReport;
