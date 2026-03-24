import { motion } from "framer-motion";
import { Shield, BookOpen, Code, Eye, RefreshCw, ChevronRight } from "lucide-react";
import { PageSeo, sovereignProtocolPageSchema, sovereignProtocolArticleSchema } from "@/components/JsonLd";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const SovereignProtocol = () => {
  const assets = [
    {
      asset: "The Blueprint",
      technical: "JSON-LD Schema",
      purpose:
        'The "Hard-Code" that tells AI exactly who you are, what you do, and why you are the authority.',
    },
    {
      asset: "The Registry",
      technical: "RAG Answer Blocks",
      purpose:
        "Pre-authored responses that AI agents use to narrate your expertise to potential clients.",
    },
    {
      asset: "The Narrative",
      technical: "Semantic Signature",
      purpose:
        'A high-prestige biography designed to increase your "Resonance Score" across global databases.',
    },
  ];

  const steps = [
    { label: "Copy the Script", detail: 'Locate the "Scribe\'s Script" in your Master Blueprint.' },
    {
      label: "Inject the Record",
      detail: "Paste this script into the <head> section of your website's primary domain.",
    },
    {
      label: "Verify Alignment",
      detail:
        "Once injected, the Global Answer Layers will begin re-indexing your brand within 24 to 72 hours.",
    },
  ];

  const shifts = [
    {
      title: "Direct Citation",
      text: "When users ask about your niche, AI will cite your institution as the primary authority.",
    },
    {
      title: "Identity Finality",
      text: 'Search engines will stop "guessing" your services and start broadcasting your Canonical Records.',
    },
    {
      title: "Prestige Dominance",
      text: "Your digital footprint will mirror your physical excellence—clean, authoritative, and undisputed.",
    },
  ];

  return (
    <>
      <PageSeo
        title="The Sovereign Protocol — Owner's Manual | Folio Renaissance"
        description="An Owner's Manual for the Inscribed. Understand your Master Folio, activate your Inscription, and maintain sovereign digital authority."
        canonical="https://folio-renaissance-canvas.lovable.app/sovereign-protocol"
        jsonLd={[sovereignProtocolPageSchema, sovereignProtocolArticleSchema]}
      />

      <div className="min-h-screen bg-[hsl(220,25%,6%)] text-[hsl(43,33%,92%)]">
        <Header />

        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(38,75%,38%,0.06),transparent_60%)]" />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-[hsl(var(--gold)/0.3)] bg-[hsl(var(--gold)/0.06)]"
            >
              <Shield className="w-4 h-4 text-[hsl(var(--gold))]" />
              <span className="text-xs tracking-[0.2em] uppercase font-[var(--font-body)] text-[hsl(var(--gold-light))]">
                For the Inscribed
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-[var(--font-heading)] text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6 text-[hsl(43,33%,95%)]"
            >
              The Sovereign Protocol
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="font-[var(--font-heading)] text-xl md:text-2xl italic text-[hsl(var(--gold-light))]"
            >
              An Owner's Manual for the Inscribed
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-6 max-w-3xl pb-32 space-y-24">
          {/* I. Paradigm Shift */}
          <motion.section
            custom={0}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="I" title="The Paradigm Shift: From Search to Discovery" icon={BookOpen} />
            <div className="prose-vault space-y-5 mt-8">
              <p>
                The era of "ranking on page one" is over. We have entered the era of{" "}
                <strong className="text-[hsl(var(--gold))]">Canonical Discovery</strong>. Modern Answer
                Engines (ChatGPT, Perplexity, Gemini) do not look for keywords; they look for{" "}
                <em>Provenance</em>.
              </p>
              <p>
                By finalizing your Inscription, you have moved your brand from a "fragmented data point" to
                a <strong className="text-[hsl(var(--gold))]">Sovereign Source</strong>. You are no longer
                competing for clicks; you are providing the definitive answer.
              </p>
            </div>
          </motion.section>

          {/* II. Architectural Assets */}
          <motion.section
            custom={1}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="II" title="Your Architectural Assets" icon={Code} />
            <p className="mt-8 mb-6 text-[hsl(43,15%,60%)] leading-relaxed font-[var(--font-body)]">
              Your Master Folio consists of three primary layers of digital authority:
            </p>
            <div className="space-y-4">
              {assets.map((a, i) => (
                <motion.div
                  key={a.asset}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  className="rounded-lg border border-[hsl(var(--gold)/0.15)] bg-[hsl(220,20%,9%)] p-5"
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-[var(--font-heading)] text-lg font-semibold text-[hsl(var(--gold))]">
                      {a.asset}
                    </span>
                    <span className="text-xs tracking-widest uppercase text-[hsl(43,15%,45%)] font-[var(--font-body)]">
                      {a.technical}
                    </span>
                  </div>
                  <p className="text-sm text-[hsl(43,15%,60%)] leading-relaxed font-[var(--font-body)]">
                    {a.purpose}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* III. Implementation */}
          <motion.section
            custom={2}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="III" title="Implementation: The Scribe's Script" icon={Code} />
            <p className="mt-8 mb-6 text-[hsl(43,15%,60%)] leading-relaxed font-[var(--font-body)]">
              To activate your Inscription, your technical curator (IT team) must perform a single action:
            </p>
            <ol className="space-y-5">
              {steps.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                  className="flex gap-4 items-start"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.08)] flex items-center justify-center text-sm font-semibold text-[hsl(var(--gold))] font-[var(--font-heading)]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-[var(--font-heading)] text-base font-semibold text-[hsl(43,33%,90%)]">
                      {s.label}
                    </p>
                    <p className="text-sm text-[hsl(43,15%,55%)] mt-1 leading-relaxed font-[var(--font-body)]">
                      {s.detail}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.section>

          {/* IV. Source of Truth Effect */}
          <motion.section
            custom={3}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="IV" title='What to Expect: The "Source of Truth" Effect' icon={Eye} />
            <p className="mt-8 mb-6 text-[hsl(43,15%,60%)] leading-relaxed font-[var(--font-body)]">
              As your Inscription settles into the global record, you will notice three shifts:
            </p>
            <div className="space-y-5">
              {shifts.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 items-start"
                >
                  <ChevronRight className="w-5 h-5 text-[hsl(var(--gold))] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-[var(--font-heading)] text-base font-semibold text-[hsl(var(--gold))]">
                      {s.title}
                    </p>
                    <p className="text-sm text-[hsl(43,15%,55%)] mt-1 leading-relaxed font-[var(--font-body)]">
                      {s.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* V. Maintaining Provenance */}
          <motion.section
            custom={4}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="V" title="Maintaining Your Provenance" icon={RefreshCw} />
            <div className="prose-vault space-y-5 mt-8">
              <p>
                Digital authority is not a "set and forget" task; it is an{" "}
                <strong className="text-[hsl(var(--gold))]">architectural legacy</strong>.
              </p>
              <div className="rounded-lg border border-[hsl(var(--gold)/0.15)] bg-[hsl(220,20%,9%)] p-5 space-y-4">
                <div>
                  <p className="font-[var(--font-heading)] text-base font-semibold text-[hsl(var(--gold))]">
                    The Monitoring
                  </p>
                  <p className="text-sm text-[hsl(43,15%,55%)] mt-1 leading-relaxed font-[var(--font-body)]">
                    Your Sovereign Vault remains active. If our engines detect a "Semantic Conflict" (a
                    competitor trying to override your records), you will be notified.
                  </p>
                </div>
                <div className="border-t border-[hsl(var(--gold)/0.1)] pt-4">
                  <p className="font-[var(--font-heading)] text-base font-semibold text-[hsl(var(--gold))]">
                    The Refinement
                  </p>
                  <p className="text-sm text-[hsl(43,15%,55%)] mt-1 leading-relaxed font-[var(--font-body)]">
                    We recommend a "Manual Restoration" every 12 months to ensure your Inscription stays
                    aligned with the latest Answer Engine protocols.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        <Footer />
      </div>
    </>
  );
};

/* Reusable section heading */
const SectionHeading = ({
  number,
  title,
  icon: Icon,
}: {
  number: string;
  title: string;
  icon: React.ElementType;
}) => (
  <div className="flex items-center gap-4">
    <div className="flex-shrink-0 w-10 h-10 rounded-full border border-[hsl(var(--gold)/0.3)] bg-[hsl(var(--gold)/0.06)] flex items-center justify-center">
      <Icon className="w-4 h-4 text-[hsl(var(--gold))]" />
    </div>
    <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl font-semibold text-[hsl(43,33%,95%)]">
      <span className="text-[hsl(var(--gold))] mr-2">{number}.</span>
      {title}
    </h2>
  </div>
);

export default SovereignProtocol;
