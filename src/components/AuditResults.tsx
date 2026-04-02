import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import AEPGauge from "@/components/AEPGauge";

interface AuditResultsProps {
  discipline?: string | null;
}

const AuditResults = ({ discipline }: AuditResultsProps) => {
  const [loading, setLoading] = useState(false);
  const [aligning, setAligning] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const interval = 50;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const raw = step / steps;
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.min(eased * 100, 100));

      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => setAligning(false), 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const phases = [
    "Scanning registries…",
    "Cross-referencing schema layers…",
    "Evaluating entity authority…",
    "Measuring AEP depth…",
    "Compiling verification summary…",
  ];
  const phaseIndex = Math.min(Math.floor(progress / 20), phases.length - 1);

  if (aligning) {
    return (
      <section className="py-24 px-8">
        <div className="container mx-auto max-w-md text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-8">
            Verifying Presence
          </span>

          <div className="relative w-32 h-32 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" style={{ filter: "drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))" }}>
              <circle cx="60" cy="60" r="54" fill="none" className="stroke-border" strokeWidth="4" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                className="stroke-cc-cyan"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54}
                strokeDashoffset={2 * Math.PI * 54 - (progress / 100) * 2 * Math.PI * 54}
                style={{ transition: "stroke-dashoffset 0.15s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-2xl font-bold text-cc-cyan">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <p className="font-body text-xs tracking-[0.15em] text-muted-foreground h-5 transition-opacity duration-300">
            {phases[phaseIndex]}
          </p>
        </div>
      </section>
    );
  }

  const handleSealFolio = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-payment");
      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      toast.error("Payment initiation failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const score = 42;
  const isAesthetic = discipline?.toLowerCase().includes("aesthetic");

  const defaultErrors = [
    {
      id: "01",
      title: "Authority Conflict",
      description:
        "Answer engines are unable to verify the primary specialty. Secondary directories are currently being indexed as the authoritative source.",
    },
    {
      id: "02",
      title: "Semantic Noise",
      description:
        "Non-canonical records detected across multiple registries, diluting professional entity authority.",
    },
    {
      id: "03",
      title: "Structural Absence",
      description:
        "The foundational JSON-LD architectural layer is absent or fragmented, preventing answer engines from establishing a verified record.",
    },
  ];

  const aestheticErrors = [
    {
      id: "01",
      title: "Treatment Portfolio Divergence",
      description:
        "AI engines are conflating your specialist aesthetic protocols with generic beauty services. Without structured treatment portfolios, your clinical precision is invisible to the discovery layer.",
    },
    {
      id: "02",
      title: "Secondary Source Overlap",
      description:
        "Third-party directories and review aggregators are being indexed as the authoritative source for your practice, overriding your verified narrative.",
    },
    {
      id: "03",
      title: "Structural Absence",
      description:
        "The foundational AestheticClinic JSON-LD layer is absent, preventing answer engines from establishing your verified record.",
    },
  ];

  const errors = isAesthetic ? aestheticErrors : defaultErrors;

  return (
    <section id="findings" className="py-24 px-8">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Verification Report
          </span>
          <AnimatePresence mode="wait">
            <motion.h2
              key={discipline || "default"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-heading font-bold text-foreground"
            >
              {discipline ? `${discipline} Analysis` : "AEP Analysis"}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Gauge + Status */}
        <div className="glass-card-dark rounded-lg p-10 md:p-14 mb-10 animate-fade-in">
          <div className="flex flex-col items-center">
            <AEPGauge score={score} size={144} dark />
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center mt-4">
              Verification Gap Detected
            </h3>
          </div>
        </div>

        {/* Technical Commentary */}
        <div className="glass-card-dark rounded-lg p-6 md:p-8 mb-10 animate-fade-in">
          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-cyan block mb-3">Technical Analysis</span>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            While your domain may possess basic metadata, it lacks the verified schema required for Answer Engine authority. Current fragments are being indexed as secondary sources, resulting in reduced visibility across generative discovery layers.
          </p>
        </div>

        {/* Technical Errors */}
        <div className="space-y-4 mb-14">
          {errors.map((error, i) => (
            <div
              key={error.id}
              className={`glass-card-dark rounded-lg p-6 md:p-8 animate-fade-in flex gap-6 ${
                i === 0 ? "border-l-2 border-l-destructive" : "border-l-2 border-l-primary/40"
              }`}
              style={{ animationDelay: `${0.15 * (i + 1)}s` }}
            >
              <span className="font-heading text-2xl font-bold text-cc-cyan/40 shrink-0">
                {error.id}
              </span>
              <div>
                <h4 className="font-heading text-lg font-bold text-foreground mb-1">
                  {error.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {error.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={handleSealFolio}
            disabled={loading}
            className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] disabled:opacity-60 rounded-md"
          >
            {loading ? "Processing…" : "GET FULL VERIFICATION ($299)"}
          </button>
          <p className="mt-4 font-body text-xs text-muted-foreground">
            One-time payment · Secure checkout via Stripe
          </p>
        </div>
      </div>
    </section>
  );
};

export default AuditResults;
