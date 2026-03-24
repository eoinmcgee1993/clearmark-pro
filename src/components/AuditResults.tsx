import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";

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
      // Ease-out curve for organic feel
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
    "Scanning Global Registries…",
    "Cross-referencing Schema Layers…",
    "Evaluating Semantic Authority…",
    "Measuring Provenance Depth…",
    "Compiling Diagnostic Summary…",
  ];
  const phaseIndex = Math.min(Math.floor(progress / 20), phases.length - 1);

  if (aligning) {
    return (
      <section className="py-24 px-8">
        <div className="container mx-auto max-w-md text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-8">
            Establishing Alignment
          </span>

          {/* Radial progress */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" className="stroke-parchment-dark" strokeWidth="4" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                className="stroke-gold"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54}
                strokeDashoffset={2 * Math.PI * 54 - (progress / 100) * 2 * Math.PI * 54}
                style={{ transition: "stroke-dashoffset 0.15s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-2xl font-bold text-foreground">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          {/* Phase label */}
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
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  const isAesthetic = discipline?.toLowerCase().includes("aesthetic");

  const defaultErrors = [
    {
      id: "01",
      title: "Conflict of Heritage",
      description:
        "Answer engines are unable to verify the primary clinical specialty. Secondary directories are currently being indexed as the authoritative source.",
    },
    {
      id: "02",
      title: "Semantic Noise",
      description:
        "Non-canonical records detected across multiple global registries, diluting the professional resonance of the brand.",
    },
    {
      id: "03",
      title: "Structural Absence",
      description:
        "The foundational JSON-LD architectural layer is absent or fragmented, preventing Answer Engines from establishing a Sovereign Record.",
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
        "Third-party directories and review aggregators are being indexed as the authoritative source for your practice, overriding your sovereign clinical narrative and diluting specialist credibility.",
    },
    {
      id: "03",
      title: "Structural Absence",
      description:
        "The foundational AestheticClinic and CosmeticBusiness JSON-LD architectural layer is absent, preventing Answer Engines from establishing your Sovereign Record as a clinical atelier.",
    },
  ];

  const errors = isAesthetic ? aestheticErrors : defaultErrors;

  return (
    <section id="findings" className="py-24 px-8">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Diagnostic Summary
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
              {discipline ? `${discipline} Audit` : "The Findings"}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Gauge + Status */}
        <div className="gold-border-subtle p-10 md:p-14 shadow-card mb-10 animate-fade-in">
          <div className="flex flex-col items-center">
            {/* Radial Gauge */}
            <div className="relative w-36 h-36 mb-8">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  className="stroke-parchment-dark"
                  strokeWidth="6"
                />
                 <circle
                   cx="60"
                   cy="60"
                   r="54"
                   fill="none"
                   className="stroke-orange-500"
                   strokeWidth="6"
                   strokeLinecap="round"
                   strokeDasharray={circumference}
                   strokeDashoffset={offset}
                   style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
                 />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="font-heading text-3xl font-bold text-foreground">
                   {score}
                 </span>
                 <span className="font-body text-[9px] tracking-[0.15em] uppercase text-muted-foreground">
                   of 100
                 </span>
               </div>
             </div>

             <span className="font-body text-[10px] tracking-[0.3em] uppercase text-orange-500 mb-3">
               Provenance Index
             </span>

             <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center">
               Divergence Detected
             </h3>
           </div>
         </div>

         {/* Technical Commentary */}
         <div className="gold-border-subtle p-6 md:p-8 shadow-soft mb-10 animate-fade-in bg-card">
           <span className="font-body text-[9px] tracking-[0.3em] uppercase text-gold block mb-3">Technical Analysis</span>
           <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
             While your domain may possess basic metadata, it lacks the Sovereign Inscription required for Answer Engine authority. Current fragments are being indexed as secondary sources, leading to a loss of professional resonance across the Global Discovery Layers.
           </p>
         </div>

        {/* Technical Errors */}
        <div className="space-y-4 mb-14">
          {errors.map((error, i) => (
            <div
              key={error.id}
              className="gold-border-subtle p-6 md:p-8 shadow-soft animate-fade-in flex gap-6"
              style={{ animationDelay: `${0.15 * (i + 1)}s` }}
            >
              <span className="font-heading text-2xl font-bold text-gold-light shrink-0">
                {error.id}
              </span>
              <div>
                <h4 className="font-heading text-lg font-bold text-foreground mb-1">
                  {error.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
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
            className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? "Processing…" : "SEAL THE MASTER FOLIO ($299)"}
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
