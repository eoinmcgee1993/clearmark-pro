import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronRight,
  ArrowRight,
  Globe,
  FileCode,
  MessageSquare,
  Search,
  Sparkles,
  Code,
  Download,
  ExternalLink,
  Lock,
  Clock,
  BarChart3,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";

/* ============================================================
   AEP Gauge (Sample Report version)
   ============================================================ */
const SampleGauge = ({ score }: { score: number }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const size = 180;
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - score) / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return "hsl(var(--verified-green-500))";
    if (s >= 50) return "hsl(var(--cm-warning))";
    return "hsl(var(--cm-gap))";
  };

  useEffect(() => {
    const duration = 1500;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / duration, 1);
      setDisplayScore(Math.round((1 - Math.pow(1 - p, 3)) * score));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth="7" />
        <circle
          cx={size/2} cy={size/2} r={radius} fill="none"
          stroke={getColor(score)} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={progress}
          className="transition-all duration-[1500ms] ease-out"
          style={{ filter: `drop-shadow(0 0 8px ${getColor(score)}40)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-5xl font-bold" style={{ color: getColor(score) }}>
          {displayScore}
        </span>
        <span className="cm-score-label mt-1">AEP Score</span>
      </div>
    </div>
  );
};

/* ============================================================
   Sample Data
   ============================================================ */
const sampleUrl = "https://example-clinic.com";
const sampleScore = 58;

const sampleEngines = [
  { name: "Google AI Overview", status: "citing" as const },
  { name: "Perplexity", status: "citing" as const },
  { name: "Bing Copilot", status: "partial" as const },
  { name: "You.com", status: "citing" as const },
  { name: "Brave Search AI", status: "absent" as const },
  { name: "Phind", status: "citing" as const },
  { name: "ChatGPT Browse", status: "absent" as const },
  { name: "Claude", status: "absent" as const },
  { name: "Gemini", status: "partial" as const },
  { name: "Meta AI", status: "absent" as const },
  { name: "Arc Search", status: "absent" as const },
  { name: "Kagi", status: "partial" as const },
  { name: "SearchGPT", status: "absent" as const },
  { name: "Apple Intelligence", status: "absent" as const },
];

const sampleFindings = [
  {
    id: "f1",
    type: "pass" as const,
    title: "Organization Schema Present",
    description: "Valid JSON-LD Organization markup detected with name, address, telephone, and openingHours fields.",
    category: "Structured Data",
    resolution: null,
  },
  {
    id: "f2",
    type: "pass" as const,
    title: "LocalBusiness Schema Valid",
    description: "MedicalClinic subtype correctly implemented with geo coordinates and service area.",
    category: "Structured Data",
    resolution: null,
  },
  {
    id: "f3",
    type: "gap" as const,
    title: "FAQ Schema Missing",
    description: "No FAQPage structured data found. Your service pages contain question-answer content that is not marked up. AI engines reference FAQ content 3.2x more than standard paragraphs.",
    category: "FAQ Schema",
    resolution: {
      action: "Generate FAQPage JSON-LD",
      preview: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What services do you offer?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "We offer comprehensive..."
    }
  }]
}`,
    },
  },
  {
    id: "f4",
    type: "gap" as const,
    title: "Speakable Markup Absent",
    description: "SpeakableSpecification not implemented on any page. Voice assistants and AI readers cannot identify which sections of your content are suitable for audio playback or text-to-speech citation.",
    category: "Structured Data",
    resolution: {
      action: "Generate SpeakableSpecification",
      preview: `{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".service-description"]
  }
}`,
    },
  },
  {
    id: "f5",
    type: "warning" as const,
    title: "Partial AI Citation Coverage",
    description: "Content cited by 4 of 14 tracked generative engines. Google AI Overview and Perplexity are referencing your clinic, but ChatGPT, Claude, and 8 other engines show no citation. This indicates your content is discoverable but not broadly indexed across the AI ecosystem.",
    category: "AI Citation",
    resolution: null,
  },
  {
    id: "f6",
    type: "gap" as const,
    title: "HowTo Schema Missing",
    description: "Service pages describe processes ('What to expect at your first visit', 'How our treatment works') but lack HowTo structured data. Process queries are a high-intent category in AI search.",
    category: "Structured Data",
    resolution: {
      action: "Generate HowTo JSON-LD",
      preview: `{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "What to Expect at Your First Visit",
  "step": [{
    "@type": "HowToStep",
    "name": "Book your consultation",
    "text": "Schedule online or call..."
  }]
}`,
    },
  },
  {
    id: "f7",
    type: "gap" as const,
    title: "Physician Schema Missing",
    description: "Practitioner profiles exist on the site but lack Physician structured data. AI engines cannot verify credentials, specialties, or institutional affiliations for your team members.",
    category: "Structured Data",
    resolution: {
      action: "Generate Physician JSON-LD",
      preview: `{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. Sarah Chen",
  "medicalSpecialty": "Family Medicine",
  "hospitalAffiliation": {...}
}`,
    },
  },
  {
    id: "f8",
    type: "pass" as const,
    title: "Canonical URLs Valid",
    description: "All canonical references resolve correctly. No duplicate content or conflicting canonical signals detected across crawled pages.",
    category: "Search Presence",
  },
];

/* ============================================================
   Finding Card with Resolution Preview
   ============================================================ */
const SampleFindingCard = ({
  finding,
  index,
}: {
  finding: (typeof sampleFindings)[0];
  index: number;
}) => {
  const [showResolution, setShowResolution] = useState(false);

  const icons = {
    pass: <CheckCircle2 className="w-5 h-5 text-verified-green" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    gap: <XCircle className="w-5 h-5 text-red-500" />,
  };

  const borders = {
    pass: "border-verified-green-200",
    warning: "border-amber-200",
    gap: "border-red-200",
  };

  const categoryIcons: Record<string, JSX.Element> = {
    "Structured Data": <FileCode className="w-3.5 h-3.5" />,
    "FAQ Schema": <MessageSquare className="w-3.5 h-3.5" />,
    "Search Presence": <Search className="w-3.5 h-3.5" />,
    "AI Citation": <Sparkles className="w-3.5 h-3.5" />,
  };

  return (
    <div
      className={`cm-glass rounded-xl border ${borders[finding.type]} overflow-hidden animate-cm-slide-right`}
      style={{ animationDelay: `${index * 0.06}s`, animationFillMode: "both" }}
    >
      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex-shrink-0">{icons[finding.type]}</div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              {finding.title}
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {finding.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-xs font-medium text-muted-foreground">
                {categoryIcons[finding.category] || <FileCode className="w-3.5 h-3.5" />}
                {finding.category}
              </span>
              {finding.resolution && (
                <button
                  onClick={() => setShowResolution(!showResolution)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-trust-blue hover:text-trust-blue-700 transition-colors"
                >
                  {showResolution ? "Hide Fix" : "View Resolution"}
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      showResolution ? "rotate-90" : ""
                    }`}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Resolution Preview */}
      {finding.resolution && showResolution && (
        <div className="border-t border-gray-200 bg-gray-50/50 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-trust-blue">
              Resolution Action
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-trust-blue-50 text-xs font-semibold text-trust-blue">
              <Code className="w-3 h-3" />
              {finding.resolution.action}
            </span>
          </div>
          <div className="cm-terminal">
            <div className="cm-terminal-header">
              <div className="cm-terminal-dot bg-red-400" />
              <div className="cm-terminal-dot bg-yellow-400" />
              <div className="cm-terminal-dot bg-green-400" />
              <span className="ml-2 text-[11px] text-gray-500 font-mono">
                generated-fix.jsonld
              </span>
            </div>
            <pre className="cm-terminal-code text-[12px] leading-relaxed">
              <code>{finding.resolution.preview}</code>
            </pre>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Copy this schema to your page's {"<head>"} or use the Clearmark API to inject automatically.
          </p>
        </div>
      )}
    </div>
  );
};

/* ============================================================
   Main SampleReport Page
   ============================================================ */
const SampleReport = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const gapCount = sampleFindings.filter((f) => f.type === "gap").length;
  const passCount = sampleFindings.filter((f) => f.type === "pass").length;
  const warningCount = sampleFindings.filter((f) => f.type === "warning").length;
  const citingCount = sampleEngines.filter((e) => e.status === "citing").length;

  const statusConfig = {
    citing: { color: "bg-verified-green", label: "Citing", textColor: "text-verified-green-700" },
    partial: { color: "bg-amber-400", label: "Partial", textColor: "text-amber-700" },
    absent: { color: "bg-gray-200", label: "Absent", textColor: "text-muted-foreground" },
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <JsonLd
        pageTitle="Sample Verification Report — Clearmark"
        pageDescription="See a complete Clearmark verification report. AEP Score, AI engine citations, structured data gaps, and auto-generated Resolution Actions."
        breadcrumbs={[{ name: "Sample Report", url: "/sample-report" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 mb-4">
            <FileCode className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-xs font-semibold text-amber-700">
              Sample Report
            </span>
          </div>
          <h1 className="font-display text-display-lg text-foreground mb-3">
            Verification Report
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            This is an example of a complete Clearmark Professional Verification
            report. Your report will contain findings specific to your URL.
          </p>
        </div>

        {/* Report Content */}
        <div className="space-y-6">
          {/* URL + Timestamp Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-mono text-muted-foreground">
                {sampleUrl}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              Scanned April 2, 2026 · 3.1s
            </div>
          </div>

          {/* Score + Summary Card */}
          <div className="cm-card p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Gauge */}
              <div className="flex flex-col items-center">
                {isVisible && <SampleGauge score={sampleScore} />}
                <div className="grid grid-cols-3 gap-4 mt-6 w-full max-w-xs">
                  <div className="text-center">
                    <div className="text-lg font-bold text-verified-green">{passCount}</div>
                    <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Passed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-amber-500">{warningCount}</div>
                    <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Warnings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-500">{gapCount}</div>
                    <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Gaps</div>
                  </div>
                </div>
              </div>

              {/* Summary Text */}
              <div>
                <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider">
                  Executive Summary
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  This URL has foundational structured data in place (Organization,
                  LocalBusiness) but is missing critical schemas for AI discovery.
                  {gapCount} verification gaps were identified that prevent full AI
                  engine citation coverage.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <BarChart3 className="w-4 h-4 text-trust-blue" />
                    <span className="text-foreground font-medium">
                      {citingCount} of {sampleEngines.length} engines citing
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Code className="w-4 h-4 text-trust-blue" />
                    <span className="text-foreground font-medium">
                      {gapCount} auto-generated fixes available
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="w-4 h-4 text-trust-blue" />
                    <span className="text-foreground font-medium">
                      C2PA provenance signature included
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Engine Citations */}
          <div className="cm-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">
                AI Engine Citations
              </h3>
              <span className="text-xs font-mono text-trust-blue font-semibold">
                {citingCount}/{sampleEngines.length} citing
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {sampleEngines.map((engine) => {
                const config = statusConfig[engine.status];
                return (
                  <div
                    key={engine.name}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-gray-50 border border-gray-100"
                  >
                    <div className={`w-2 h-2 rounded-full ${config.color} flex-shrink-0`} />
                    <span className="text-xs font-medium text-foreground truncate flex-1">
                      {engine.name}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-verified-green" />
                <span className="text-[10px] text-muted-foreground font-medium">Citing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-[10px] text-muted-foreground font-medium">Partial</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-200" />
                <span className="text-[10px] text-muted-foreground font-medium">Absent</span>
              </div>
            </div>
          </div>

          {/* Findings */}
          <div>
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">
                Verification Findings
              </h3>
              <span className="text-xs text-muted-foreground">
                {sampleFindings.length} checks completed
              </span>
            </div>
            <div className="space-y-3">
              {sampleFindings.map((finding, index) => (
                <SampleFindingCard
                  key={finding.id}
                  finding={finding}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="cm-card p-8 text-center border-trust-blue-200 bg-trust-blue-50/30">
            <Shield className="w-8 h-8 text-trust-blue mx-auto mb-3" />
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Get Your Own Verification Report
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              Scan your URL and receive a complete AEP analysis with
              auto-generated Resolution Actions, C2PA provenance signature,
              and your Clearmark Verified certificate.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/scan"
                className="px-8 py-3 rounded-xl bg-trust-blue text-white text-sm font-bold shadow-cm-trust hover:bg-trust-blue-600 hover:shadow-lg active:scale-[0.98] transition-all flex items-center gap-2"
              >
                Start Free Scan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#pricing"
                className="px-6 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-foreground hover:bg-gray-50 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </div>

          {/* Report Footer */}
          <div className="text-center space-y-2 pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 shadow-cm-sm">
              <div className="w-4 h-4 rounded-full bg-verified-green flex items-center justify-center">
                <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                  <path d="M3 6l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-foreground">
                Clearmark Verified
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Clearmark v4.0 · GEO Verification Standard · C2PA Software Attestation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SampleReport;
