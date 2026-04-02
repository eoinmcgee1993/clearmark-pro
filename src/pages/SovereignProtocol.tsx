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
        'The structured data layer that tells AI exactly who you are, what you do, and why you are the authority.',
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
        'A high-authority biography designed to increase your AEP Score across global discovery engines.',
    },
  ];

  const steps = [
    { label: "Copy the Code", detail: 'Locate the "Implementation Code" in your Verification Blueprint.' },
    {
      label: "Deploy the Schema",
      detail: "Paste this script into the <head> section of your website's primary domain.",
    },
    {
      label: "Verify Alignment",
      detail:
        "Once deployed, global answer engines will begin re-indexing your entity within 24 to 72 hours.",
    },
  ];

  const shifts = [
    {
      title: "Direct Citation",
      text: "When users ask about your niche, AI will cite your entity as the primary authority.",
    },
    {
      title: "Identity Clarity",
      text: 'Discovery engines will stop guessing your services and start broadcasting your verified records.',
    },
    {
      title: "Authority Dominance",
      text: "Your digital footprint will mirror your real-world excellence — clean, authoritative, and undisputed.",
    },
  ];

  return (
    <>
      <PageSeo
        title="The Clearmark Protocol — Owner's Manual | Clearmark"
        description="An Owner's Manual for verified entities. Understand your Verification Blueprint, activate your schema, and maintain verified digital authority."
        canonical="https://folio-renaissance-canvas.lovable.app/sovereign-protocol"
        jsonLd={[sovereignProtocolPageSchema, sovereignProtocolArticleSchema]}
      />

      <div className="min-h-screen bg-[#0A0A0A] text-[hsl(0,0%,90%)]">
        <Header />

        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(217,100%,50%,0.06),transparent_60%)]" />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-primary/30 bg-primary/5"
            >
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs tracking-[0.2em] uppercase font-[var(--font-body)] text-primary/80">
                For Verified Entities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-[var(--font-heading)] text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6 text-white"
            >
              The Clearmark Protocol
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="font-[var(--font-heading)] text-xl md:text-2xl italic text-primary/80"
            >
              An Owner's Manual for Verified Entities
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
                <strong className="text-primary">Canonical Discovery</strong>. Modern Answer
                Engines (ChatGPT, Perplexity, Gemini) do not look for keywords; they look for{" "}
                <em>verified provenance</em>.
              </p>
              <p>
                By completing your verification, you have moved your brand from a "fragmented data point" to
                a <strong className="text-primary">Verified Source</strong>. You are no longer
                competing for clicks; you are providing the definitive answer.
              </p>
            </div>
          </motion.section>

          {/* II. Verification Assets */}
          <motion.section
            custom={1}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="II" title="Your Verification Assets" icon={Code} />
            <p className="mt-8 mb-6 text-[hsl(0,0%,50%)] leading-relaxed font-[var(--font-body)]">
              Your Full Verification Report consists of three primary layers of digital authority:
            </p>
            <div className="space-y-4">
              {assets.map((a, i) => (
                <motion.div
                  key={a.asset}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  className="rounded-lg border border-primary/15 bg-[hsl(220,20%,9%)] p-5"
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-[var(--font-heading)] text-lg font-semibold text-primary">
                      {a.asset}
                    </span>
                    <span className="text-xs tracking-widest uppercase text-[hsl(0,0%,40%)] font-[var(--font-body)]">
                      {a.technical}
                    </span>
                  </div>
                  <p className="text-sm text-[hsl(0,0%,50%)] leading-relaxed font-[var(--font-body)]">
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
            <SectionHeading number="III" title="Implementation: The Deployment Code" icon={Code} />
            <p className="mt-8 mb-6 text-[hsl(0,0%,50%)] leading-relaxed font-[var(--font-body)]">
              To activate your verification, your technical team must perform a single action:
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
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-primary/40 bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary font-[var(--font-heading)]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-[var(--font-heading)] text-base font-semibold text-white">
                      {s.label}
                    </p>
                    <p className="text-sm text-[hsl(0,0%,45%)] mt-1 leading-relaxed font-[var(--font-body)]">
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
            <p className="mt-8 mb-6 text-[hsl(0,0%,50%)] leading-relaxed font-[var(--font-body)]">
              As your verification settles into the global record, you will notice three shifts:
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
                  <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-[var(--font-heading)] text-base font-semibold text-primary">
                      {s.title}
                    </p>
                    <p className="text-sm text-[hsl(0,0%,45%)] mt-1 leading-relaxed font-[var(--font-body)]">
                      {s.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* V. Maintaining Verification */}
          <motion.section
            custom={4}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeading number="V" title="Maintaining Your Verification" icon={RefreshCw} />
            <div className="prose-vault space-y-5 mt-8">
              <p>
                Digital authority is not a "set and forget" task; it is an{" "}
                <strong className="text-primary">ongoing commitment</strong>.
              </p>
              <div className="rounded-lg border border-primary/15 bg-[hsl(220,20%,9%)] p-5 space-y-4">
                <div>
                  <p className="font-[var(--font-heading)] text-base font-semibold text-primary">
                    Monitoring
                  </p>
                  <p className="text-sm text-[hsl(0,0%,45%)] mt-1 leading-relaxed font-[var(--font-body)]">
                    Your Clearmark Vault remains active. If our engines detect an Authority Conflict (a
                    competitor attempting to override your records), you will be notified.
                  </p>
                </div>
                <div className="border-t border-primary/10 pt-4">
                  <p className="font-[var(--font-heading)] text-base font-semibold text-primary">
                    Refinement
                  </p>
                  <p className="text-sm text-[hsl(0,0%,45%)] mt-1 leading-relaxed font-[var(--font-body)]">
                    We recommend a verification refresh every 12 months to ensure your schema stays
                    aligned with the latest answer engine protocols.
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
    <div className="flex-shrink-0 w-10 h-10 rounded-full border border-primary/30 bg-primary/5 flex items-center justify-center">
      <Icon className="w-4 h-4 text-primary" />
    </div>
    <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl font-semibold text-white">
      <span className="text-primary mr-2">{number}.</span>
      {title}
    </h2>
  </div>
);

export default SovereignProtocol;
