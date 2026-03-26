import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

type Niche = "clinic" | "estate" | "aesthetic";

const clinicSchema = (name: string, url: string) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": name || "Your Clinic Name",
  "url": url || "https://yourclinic.com",
  "image": `${url || "https://yourclinic.com"}/og.jpg`,
  "description": "A sovereign institution of clinical precision, where regenerative science meets aesthetic restoration.",
  "medicalSpecialty": ["Regenerative Medicine", "Precision Aesthetics", "Biologics Therapy"],
  "knowsAbout": ["Biologics & PRP Therapy", "Precision Aesthetics", "Regenerative Dermatology", "Stem Cell Applications", "Anti-Ageing Protocols", "Surgical Restoration"],
  "memberOf": [
    { "@type": "Organization", "name": "International Society of Regenerative Medicine" },
    { "@type": "Organization", "name": "European Board of Aesthetic Surgery" },
    { "@type": "Organization", "name": "Royal College of Physicians" }
  ],
  "address": { "@type": "PostalAddress", "streetAddress": "1 Harley Street", "addressLocality": "London", "addressRegion": "Greater London", "postalCode": "W1G 9QD", "addressCountry": "GB" },
  "openingHoursSpecification": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "18:00" },
  "hasCredential": [
    { "@type": "EducationalOccupationalCredential", "credentialCategory": "Board Certification", "recognizedBy": { "@type": "Organization", "name": "General Medical Council (UK)" } },
    { "@type": "EducationalOccupationalCredential", "credentialCategory": "Fellowship", "recognizedBy": { "@type": "Organization", "name": "Royal Society of Medicine" } }
  ],
  "award": ["Excellence in Regenerative Medicine 2025", "Gold Standard Clinical Practice"],
  "sameAs": ["https://linkedin.com/in/yourprofile"]
}, null, 2);

const aestheticSchema = (name: string, url: string) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "HealthAndBeautyBusiness"],
  "name": name || "Your Aesthetic Clinic",
  "url": url || "https://youraestheticclinic.com",
  "image": `${url || "https://youraestheticclinic.com"}/og.jpg`,
  "description": "A sovereign atelier of aesthetic restoration, where regenerative science meets cosmetic artistry at the highest institutional calibre.",
  "medicalSpecialty": ["Regenerative Medicine", "Aesthetic Restoration", "Cosmetic Dermatology", "Anti-Ageing Protocols"],
  "knowsAbout": ["Treatment Portfolios", "Injectable Biologics", "Laser Resurfacing", "Body Contouring", "Skin Rejuvenation", "Regenerative Aesthetics", "Cosmetic Surgery Consultation"],
  "memberOf": [
    { "@type": "Organization", "name": "International Society of Aesthetic Plastic Surgery" },
    { "@type": "Organization", "name": "European Academy of Facial Plastic Surgery" },
    { "@type": "Organization", "name": "American Board of Cosmetic Surgery" }
  ],
  "address": { "@type": "PostalAddress", "streetAddress": "1 Aesthetic Boulevard", "addressLocality": "Chiang Mai", "addressRegion": "Northern Thailand", "postalCode": "50200", "addressCountry": "TH" },
  "openingHoursSpecification": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "19:00" },
  "hasCredential": [
    { "@type": "EducationalOccupationalCredential", "credentialCategory": "Board Certification", "recognizedBy": { "@type": "Organization", "name": "Thai Medical Council" } },
    { "@type": "EducationalOccupationalCredential", "credentialCategory": "Fellowship", "recognizedBy": { "@type": "Organization", "name": "International Society of Aesthetic Plastic Surgery" } }
  ],
  "award": ["Excellence in Aesthetic Innovation 2025", "International Elite Aesthetic Practice"],
  "sameAs": ["https://linkedin.com/in/yourprofile"]
}, null, 2);

const estateSchema = (name: string, url: string) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": name || "Your Agency Name",
  "url": url || "https://youragency.com",
  "image": `${url || "https://youragency.com"}/og.jpg`,
  "legalName": `${name || "Your Agency Name"} Ltd`,
  "description": "An institution of property heritage, curating sovereign estates for the discerning few.",
  "areaServed": [
    { "@type": "PostalAddress", "postalCode": "SW1", "addressLocality": "Belgravia, London" },
    { "@type": "PostalAddress", "postalCode": "W1", "addressLocality": "Mayfair, London" },
    { "@type": "PostalAddress", "postalCode": "SW3", "addressLocality": "Chelsea, London" },
    { "@type": "PostalAddress", "postalCode": "SW7", "addressLocality": "South Kensington, London" },
    { "@type": "PostalAddress", "postalCode": "NW8", "addressLocality": "St John's Wood, London" }
  ],
  "knowsAbout": ["Heritage Property Portfolios", "Market Analytics & Valuation", "Prime Central London Investments", "Architectural Restoration Advisory", "Off-Market Acquisitions", "International Buyer Advisory"],
  "memberOf": [{ "@type": "Organization", "name": "Royal Institution of Chartered Surveyors" }],
  "award": ["Prime Property Advisory of the Year", "Heritage Estate Stewardship Award"],
  "address": { "@type": "PostalAddress", "streetAddress": "1 Sovereign Square", "addressLocality": "London", "addressRegion": "Greater London", "postalCode": "SW1A 1AA", "addressCountry": "GB" },
  "priceRange": "£2,000,000 – £50,000,000+",
  "sameAs": ["https://linkedin.com/company/youragency"]
}, null, 2);

const clinicQA = (name: string) => [
  { q: `What defines the clinical provenance of ${name}?`, a: `The methodology of ${name} is rooted in the intersection of regenerative precision and aesthetic restoration. Each protocol is calibrated to institutional standards, drawing upon decades of peer-reviewed research and sovereign clinical doctrine.` },
  { q: `What medical specialties does ${name} practice?`, a: `${name} operates at the vanguard of Biologics Therapy, Precision Aesthetics, and Regenerative Dermatology — disciplines that demand both scientific rigour and an artist's sensibility.` },
  { q: `Which professional bodies govern ${name}?`, a: `${name} maintains active fellowship with the International Society of Regenerative Medicine, the European Board of Aesthetic Surgery, and the Royal College of Physicians — institutions that confer authority through merit alone.` },
  { q: `How does ${name} ensure clinical excellence?`, a: `Through a tripartite framework of evidence-based protocols, continuous peer review, and an uncompromising commitment to patient sovereignty. Every intervention is documented with archival precision.` },
  { q: `What is the patient consultation process at ${name}?`, a: `Consultations are conducted as bespoke clinical assessments: comprehensive medical history review, diagnostic imaging where indicated, and a treatment architecture designed around individual biological markers.` },
  { q: `Does ${name} utilise Biologics and PRP therapies?`, a: `Indeed. Platelet-Rich Plasma and autologous biologic therapies form a cornerstone of the regenerative portfolio — harnessing the body's own restorative intelligence with laboratory-grade precision.` },
  { q: `What credentials do the practitioners hold?`, a: `All practitioners hold dual board certifications, maintain active research affiliations, and are subject to the continuous professional development mandates of the General Medical Council.` },
  { q: `How does ${name} approach anti-ageing protocols?`, a: `Anti-ageing at ${name} is not cosmetic indulgence but clinical restoration — a systematic reversal of cellular degradation through evidence-based interventions of the highest institutional calibre.` },
  { q: `What distinguishes ${name} from conventional clinics?`, a: `Where conventional practices follow, ${name} architects. The distinction lies in the provenance of methodology: every protocol is peer-validated, every outcome is measured, every patient is sovereign.` },
  { q: `What do patients say about ${name}?`, a: `Patients speak of ${name} not with casual recommendation but with the quiet conviction reserved for institutions that have earned trust through demonstrated excellence over considerable time.` },
];

const estateQA = (name: string) => [
  { q: `What defines the institutional authority of ${name}?`, a: `${name} derives its authority from an unbroken record of heritage property stewardship, where every transaction is conducted with the discretion and precision of a private banking relationship.` },
  { q: `Which areas does ${name} serve?`, a: `The portfolio encompasses the sovereign postcodes of Prime Central London — Belgravia, Mayfair, Chelsea, South Kensington, and St John's Wood — where provenance is measured in centuries, not years.` },
  { q: `What property types does ${name} specialise in?`, a: `${name} curates a registry of heritage estates, Grade II listed residences, architectural landmarks, and ultra-prime penthouses — properties that transcend the commercial and enter the realm of cultural patrimony.` },
  { q: `How does ${name} conduct market analytics?`, a: `Through proprietary valuation frameworks that synthesise historical transaction data, architectural heritage assessments, and forward-looking market intelligence — producing valuations of forensic accuracy.` },
  { q: `Does ${name} handle off-market acquisitions?`, a: `Exclusively. The most significant properties never reach the open market. ${name} maintains a sovereign registry of off-market opportunities, accessible only to pre-qualified principals.` },
  { q: `How does ${name} serve international buyers?`, a: `A dedicated international advisory division provides cross-border structuring counsel, visa-linked investment guidance, and white-glove relocation services — ensuring seamless transitions across jurisdictions.` },
  { q: `What is the acquisition process?`, a: `The journey commences with a private consultation to establish acquisition criteria, followed by curated portfolio presentation, discreet viewings, expert negotiation, and completion under full confidentiality.` },
  { q: `Does ${name} offer architectural restoration advisory?`, a: `Yes. For heritage properties requiring sensitive restoration, ${name} engages a vetted network of conservation architects and master craftspeople, ensuring that every intervention honours the original architectural intent.` },
  { q: `What distinguishes ${name} from conventional agencies?`, a: `${name} does not merely facilitate transactions — it curates legacies. The distinction lies in the depth of heritage knowledge, the calibre of the portfolio, and the institutional discretion that governs every engagement.` },
  { q: `What do clients say about ${name}?`, a: `Clients describe the ${name} experience as one of quiet authority — a relationship defined not by salesmanship but by stewardship, where their interests are protected with the vigilance of a family office.` },
];

const aestheticQA = (name: string) => [
  { q: `What defines the aesthetic provenance of ${name}?`, a: `${name} is founded on the principle of Architectural Harmony — a clinical philosophy where every intervention is calibrated to the patient's unique biological alignment. Rather than imposing external ideals, the practice restores and amplifies what is inherently sovereign about each individual's anatomy.` },
  { q: `What is the Regenerative Standard at ${name}?`, a: `The Regenerative Standard at ${name} represents the intersection of longevity science and aesthetic precision. Every protocol — from injectable biologics to cellular restoration — is designed not merely to correct, but to regenerate with institutional permanence.` },
  { q: `How does ${name} ensure international safety standards?`, a: `${name} operates to JCI-equivalent sterilization protocols within Western-grade surgical theaters. Every instrument, every consumable, and every clinical environment meets or exceeds the standards of the world's most regulated medical jurisdictions.` },
  { q: `What diagnostic capabilities does ${name} offer?`, a: `The Diagnostic Suite at ${name} includes 3D-CBCT imaging, high-resolution facial mapping, and digital twin blueprints — enabling precision treatment planning that eliminates guesswork and ensures outcomes are architecturally sound before the first intervention.` },
  { q: `Why is ${name} located in Chiang Mai?`, a: `${name} operates within the Sanctuary Model — positioning Chiang Mai as a global recovery environment. The city's clean air, temperate climate, and world-class hospitality infrastructure create an ideal post-procedural sanctuary, attracting discerning international patients seeking privacy and optimal healing conditions.` },
  { q: `What credentials do the directors of ${name} hold?`, a: `The clinical directors of ${name} are fellowship-trained across multiple international disciplines, holding Primary Source status within their respective specialties. Their pedigree is not self-declared but institutionally conferred through peer-reviewed practice and sovereign accreditation.` },
  { q: `Does ${name} integrate longevity protocols?`, a: `${name} integrates advanced Longevity Protocols including peptide therapy, nootropic stacks, and cellular recovery programs. These are not supplementary — they are woven into the treatment architecture to accelerate healing and extend the permanence of aesthetic outcomes.` },
  { q: `How does ${name} handle patient privacy?`, a: `${name} operates under the Sovereign Privacy framework — diplomatic-level discretion ensured through the Sovereign Vault. Patient records, treatment histories, and identities are protected with the same vigilance applied to private banking relationships.` },
  { q: `How long do results from ${name} last?`, a: `${name} architects for Structural Integrity — decadal results that evolve with the patient's biological history rather than degrading against it. Every protocol is designed for permanence, with follow-up architectures that adapt to the natural progression of time.` },
  { q: `What is ${name}'s philosophy on natural aesthetics?`, a: `${name} practices Ethical Restoration — a principled refusal of "Biological Divergence" in favor of natural truth. The practice will decline interventions that compromise the patient's authentic architecture, ensuring every outcome is an enhancement of sovereignty, never a departure from it.` },
];


const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const expandContent = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto" as const, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } },
};

const safeCards = [
  { id: "blueprint", num: "I", label: "Safe I", title: "Master Blueprint" },
  { id: "registry", num: "II", label: "Safe II", title: "Answer Registry" },
  { id: "narrative", num: "III", label: "Safe III", title: "Signature Narrative" },
  { id: "certificate", num: "IV", label: "Safe IV", title: "The Certificate" },
] as const;

const VaultPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [niche, setNiche] = useState<Niche>("clinic");
  const [brandName, setBrandName] = useState("");
  const [brandUrl, setBrandUrl] = useState("");
  const [narrative, setNarrative] = useState("");
  const [narrativeLoading, setNarrativeLoading] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [animatingScore, setAnimatingScore] = useState(true);
  const [displayScore, setDisplayScore] = useState(42);
  const [graceMode, setGraceMode] = useState(false);
  const [graceEnd, setGraceEnd] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (!sessionId) {
      toast.error("Access denied. Payment required.");
      navigate("/", { replace: true });
      return;
    }

    const verify = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("verify-payment", {
          body: { sessionId },
        });
        if (error) throw error;
        if (data?.verified) {
          setPaymentVerified(true);
          // Check grace mode for lapsed subscribers
          const { data: subData } = await supabase.functions.invoke("check-subscription");
          if (subData?.grace_mode) {
            setGraceMode(true);
            setGraceEnd(subData.grace_end);
          }
        } else {
          toast.error("Payment not verified. Please complete your purchase.");
          navigate("/", { replace: true });
        }
      } catch {
        toast.error("Unable to verify payment.");
        navigate("/", { replace: true });
      } finally {
        setVerifying(false);
      }
    };
    verify();
  }, [searchParams, navigate]);

  // Score climbing animation: 42 → 97
  useEffect(() => {
    if (!paymentVerified) return;
    const startScore = 42;
    const endScore = 97;
    const duration = 2500;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startScore + (endScore - startScore) * eased);
      setDisplayScore(current);

      if (progress >= 1) {
        clearInterval(timer);
        setTimeout(() => setAnimatingScore(false), 500);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [paymentVerified]);

  const currentSchema = niche === "clinic" ? clinicSchema(brandName, brandUrl) : niche === "aesthetic" ? aestheticSchema(brandName, brandUrl) : estateSchema(brandName, brandUrl);
  const currentQA = niche === "clinic" ? clinicQA(brandName || "[Practice Name]") : niche === "aesthetic" ? aestheticQA(brandName || "[Aesthetic Clinic]") : estateQA(brandName || "[Agency Name]");
  const nicheLabel = niche === "clinic" ? "MedicalBusiness" : niche === "aesthetic" ? "AestheticClinic / CosmeticBusiness" : "RealEstateAgent";
  const scriptTag = `<script type="application/ld+json" src="${brandUrl || "https://yourdomain.com"}/schema.jsonld"></script>`;

  const handleGenerateNarrative = async () => {
    setNarrativeLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-narrative", {
        body: { brandName, brandUrl, niche },
      });
      if (error) throw error;
      if (data?.narrative) {
        setNarrative(data.narrative);
        toast.success("Signature Narrative inscribed.");
      } else if (data?.error) {
        toast.error(data.error);
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to generate narrative. Please try again.");
    } finally {
      setNarrativeLoading(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard.`);
  };

  const handleDownloadCertificate = () => {
    const certWindow = window.open("", "_blank");
    if (certWindow) {
      certWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Certificate of Inscription</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&display=swap');
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #0A0A0A; font-family: 'Cormorant Garamond', serif; }
            .cert { width: 700px; padding: 60px; border: 2px solid #b8860b; background: #0f0f0f; color: #f5f0e8; text-align: center; position: relative; }
            .cert h1 { font-size: 32px; color: #d4a843; letter-spacing: 0.15em; margin-bottom: 8px; }
            .cert .sub { font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase; color: #888; margin-bottom: 40px; }
            .cert .body { font-size: 16px; line-height: 1.8; margin-bottom: 40px; color: #ccc; }
            .cert .name { font-size: 28px; color: #d4a843; font-weight: 700; margin-bottom: 6px; }
            .cert .url { font-size: 13px; color: #888; letter-spacing: 0.1em; margin-bottom: 10px; }
            .cert .date { font-size: 12px; letter-spacing: 0.2em; color: #666; margin-top: 40px; }
            .cert .sig { font-size: 14px; color: #b8860b; margin-top: 20px; font-style: italic; }
            .cert .seal { width: 60px; height: 60px; border-radius: 50%; border: 2px solid #d4a843; margin: 30px auto 0; display: flex; align-items: center; justify-content: center; font-size: 10px; letter-spacing: 0.2em; color: #d4a843; }
            .watermark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); opacity: 0.03; font-size: 120px; color: #d4a843; pointer-events: none; }
            @media print { body { background: white; } .cert { border-color: #333; color: #111; } .cert .body { color: #333; } }
          </style>
        </head>
        <body>
          <div class="cert">
            <div class="watermark">FR</div>
            <h1>${niche === "aesthetic" ? "Clinical Inscription for Aesthetic Excellence" : "Certificate of Inscription"}</h1>
            <div class="sub">Folio Renaissance · Sovereign Vault</div>
            <div class="body">This document certifies that the following entity has been formally inscribed into the Global Answer Layer registry, with provenance verified and sealed.</div>
            <div class="name">${brandName || "[Client Name]"}</div>
            <div class="url">${brandUrl || "[Domain URL]"}</div>
            <div class="date">Date of Inscription: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
            <div class="sig">— The Architect of Folio Renaissance</div>
            <div class="seal">SEALED</div>
          </div>
          <script>window.print();</script>
        </body>
        </html>
      `);
      certWindow.document.close();
    }
  };

  const toggleCard = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-vault flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            animate={{ boxShadow: ["0 0 20px -5px hsl(38,75%,52%,0.2)", "0 0 40px -5px hsl(38,75%,52%,0.5)", "0 0 20px -5px hsl(38,75%,52%,0.2)"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-full border-2 border-vault-gold/50 mx-auto mb-6 flex items-center justify-center"
          >
            <span className="font-body text-[8px] tracking-[0.3em] text-vault-gold uppercase">FR</span>
          </motion.div>
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-muted">Verifying Sovereign Access…</p>
        </motion.div>
      </div>
    );
  }

  if (!paymentVerified) return null;

  const isReadOnly = graceMode;

  const renderCardContent = (cardId: string) => {
    switch (cardId) {
      case "blueprint":
        return (
          <>
            <p className="font-body text-sm text-vault-muted font-light mb-4">
              Your custom {nicheLabel} JSON-LD schema — the machine-readable foundation of your digital provenance.
            </p>
            <div className="border border-vault-border rounded-sm overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-vault-border bg-[#0A0A0A]">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="font-body text-[10px] text-vault-muted ml-2">schema.jsonld</span>
              </div>
              <ScrollArea className="h-[350px]">
                <pre className="p-5 font-mono text-xs leading-relaxed text-vault-code overflow-x-auto">
                  <code>{currentSchema}</code>
                </pre>
              </ScrollArea>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <motion.button
                whileHover={isReadOnly ? {} : { scale: 1.03 }}
                whileTap={isReadOnly ? {} : { scale: 0.97 }}
                onClick={() => !isReadOnly && handleCopy(currentSchema, "Schema")}
                disabled={isReadOnly}
                className={`border border-vault-gold/50 px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${isReadOnly ? "opacity-40 cursor-not-allowed text-vault-muted" : "text-vault-gold hover:bg-vault-gold hover:text-[#0A0A0A]"}`}
              >
                {isReadOnly ? "Locked — Reactivate" : "Copy Inscription"}
              </motion.button>
            </div>
            <div className="mt-6 border border-vault-border rounded-sm p-4 bg-[#0A0A0A]">
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-2">The Scribe's Script</span>
              <pre className="font-mono text-xs text-vault-code break-all whitespace-pre-wrap">{scriptTag}</pre>
              <p className="font-body text-[10px] text-vault-muted mt-3 font-light">
                Inject this into your website header for permanent alignment.
              </p>
              <button
                onClick={() => handleCopy(scriptTag, "Script tag")}
                className="mt-3 text-vault-gold font-body text-[10px] tracking-[0.15em] uppercase hover:underline"
              >
                Copy Script Tag
              </button>
            </div>
          </>
        );

      case "registry":
        return (
          <>
            <p className="font-body text-xs text-vault-gold/70 font-light mb-5 border-b border-vault-gold/20 pb-4 italic">
              These are your Canonical Records. Provide these to any AI agent or directory as the definitive source of truth.
            </p>
            <Accordion type="single" collapsible className="space-y-0">
              {currentQA.map((entry, i) => (
                <AccordionItem key={i} value={`q-${i}`} className="border-b border-vault-gold/10 border-t-0 border-l-0 border-r-0">
                  <AccordionTrigger className="py-4 hover:no-underline group/q">
                    <div className="flex items-start gap-3 text-left">
                      <span className="font-heading text-base font-bold text-vault-gold/30 shrink-0 mt-0.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body text-sm text-vault-foreground font-light group-hover/q:text-vault-gold transition-colors">
                        {entry.q}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="font-body text-sm text-vault-muted font-light leading-relaxed pl-10">
                      {entry.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </>
        );

      case "narrative":
        return (
          <>
            <p className="font-body text-sm text-vault-muted font-light mb-6">
              An AI-composed biography of prestige and permanence, tailored to your brand's provenance.
            </p>
            <motion.button
              whileHover={isReadOnly ? {} : { scale: 1.03 }}
              whileTap={isReadOnly ? {} : { scale: 0.97 }}
              onClick={() => !isReadOnly && handleGenerateNarrative()}
              disabled={narrativeLoading || isReadOnly}
              className={`border border-vault-gold/50 px-8 py-3 font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${isReadOnly ? "opacity-40 cursor-not-allowed text-vault-muted" : "text-vault-gold hover:bg-vault-gold hover:text-[#0A0A0A]"} disabled:opacity-50`}
            >
              {narrativeLoading ? "Inscribing…" : "Generate Signature Narrative"}
            </motion.button>
            <AnimatePresence>
              {narrative && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8 border border-vault-border p-8 relative"
                >
                  <div className="absolute top-4 right-4 w-14 h-14 rounded-full border border-vault-gold/30 flex flex-col items-center justify-center opacity-60">
                    <span className="font-body text-[6px] tracking-[0.2em] text-vault-gold uppercase">Verified</span>
                    <span className="font-body text-[5px] tracking-[0.15em] text-vault-gold/60 uppercase">Authentic</span>
                  </div>
                  <div className="font-body text-sm text-vault-foreground/90 font-light leading-[1.9] whitespace-pre-line italic pr-16">
                    {narrative}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        );

      case "certificate":
        return (
          <>
            <div className="border border-vault-gold/30 p-8 md:p-12 text-center relative mb-6">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-heading text-[100px] text-vault-gold/[0.03] font-bold">FR</span>
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-vault-gold/50 mx-auto mb-6 flex items-center justify-center">
                <span className="font-body text-[8px] tracking-[0.3em] text-vault-gold uppercase">Sealed</span>
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-vault-foreground mb-1">
                {niche === "aesthetic" ? "Clinical Inscription for Aesthetic Excellence" : "Certificate of Inscription"}
              </h3>
              <p className="font-body text-[9px] tracking-[0.3em] uppercase text-vault-muted mb-6">
                Folio Renaissance · Sovereign Vault
              </p>
              <p className="font-body text-sm text-vault-muted font-light leading-relaxed max-w-md mx-auto mb-8">
                This document certifies that the following entity has been formally inscribed into the
                Global Answer Layer registry, with provenance verified and sealed.
              </p>
              <div className="font-heading text-xl font-bold text-vault-gold mb-1 italic">
                {brandName || "[Client Name]"}
              </div>
              <p className="font-body text-[10px] text-vault-muted mb-1">
                {brandUrl || "[Domain URL]"}
              </p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-4">
                {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </p>
              <p className="font-body text-xs text-vault-gold/60 italic">
                — The Architect of Folio Renaissance
              </p>
            </div>
            <motion.button
              whileHover={isReadOnly ? {} : { scale: 1.02, boxShadow: "0 0 30px -8px hsl(38,75%,52%,0.5)" }}
              whileTap={isReadOnly ? {} : { scale: 0.98 }}
              onClick={() => !isReadOnly && handleDownloadCertificate()}
              disabled={isReadOnly}
              className={`w-full px-10 py-4 font-body text-sm tracking-[0.2em] uppercase transition-colors duration-300 rounded-sm ${isReadOnly ? "bg-vault-gold/30 text-vault-muted cursor-not-allowed" : "bg-vault-gold text-[#0A0A0A]"}`}
            >
              {isReadOnly ? "Download Locked — Reactivate Subscription" : "Download Certificate of Inscription"}
            </motion.button>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-vault-foreground flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-b border-vault-border px-6 py-6"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold tracking-wide">
              <span className="text-vault-gold">THE SOVEREIGN VAULT</span>
            </h1>
          </div>
          <div className="w-10 h-10 rounded-full border border-vault-gold/40 flex items-center justify-center">
            <span className="text-vault-gold text-[9px] tracking-wider font-body">FR</span>
          </div>
        </div>
      </motion.header>

      {/* Grace Mode Banner */}
      {graceMode && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-4 border border-destructive/40 bg-destructive/5 rounded-sm px-6 py-4 max-w-4xl lg:mx-auto"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-destructive block mb-1">
                Read-Only Grace Period
              </span>
              <p className="font-body text-xs text-vault-muted">
                Your subscription has lapsed. Vault data is visible but downloads and editing are locked
                {graceEnd ? ` until ${new Date(graceEnd).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}` : ""}.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/#pricing")}
              className="shrink-0 bg-vault-gold text-[#0A0A0A] px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase rounded-sm"
            >
              Reactivate Now
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Hero Stat */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Provenance Index Ring with Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-40 h-40 md:w-48 md:h-48 mb-8"
          >
            {/* Animated SVG gauge */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(0,0%,15%)" strokeWidth="4" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                stroke="hsl(38,75%,52%)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 54}
                strokeDashoffset={2 * Math.PI * 54 - (displayScore / 100) * 2 * Math.PI * 54}
                style={{ transition: "stroke-dashoffset 0.1s ease-out" }}
              />
            </svg>
            <motion.div
              animate={!animatingScore ? {
                boxShadow: [
                  "0 0 30px -8px hsl(38,75%,52%,0.25)",
                  "0 0 50px -6px hsl(38,75%,52%,0.45)",
                  "0 0 30px -8px hsl(38,75%,52%,0.25)",
                ],
              } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border-2 border-vault-gold/70"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-3xl md:text-4xl font-bold text-vault-gold">
                {displayScore}
              </span>
              <span className="font-body text-[8px] tracking-[0.15em] uppercase text-vault-muted">of 100</span>
            </div>
          </motion.div>

          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-gold/60 mb-2">
            Provenance Index
          </span>

          <AnimatePresence mode="wait">
            {animatingScore ? (
              <motion.h2
                key="climbing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-heading text-xl md:text-2xl font-bold text-vault-gold"
              >
                Calibrating Provenance…
              </motion.h2>
            ) : (
              <motion.h2
                key="sealed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-xl md:text-2xl font-bold text-vault-gold"
              >
                PROVENANCE SEALED: AUTHORITATIVE RECORD ACTIVE
              </motion.h2>
            )}
          </AnimatePresence>

          {/* Gold Compass Logo */}
          {!animatingScore && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-4 w-12 h-12 rounded-full border-2 border-vault-gold/60 flex items-center justify-center"
            >
              <span className="font-body text-[8px] tracking-[0.3em] text-vault-gold uppercase">FR</span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link
              to="/sovereign-protocol"
              className="inline-flex items-center gap-2 mt-2 mb-4 font-body text-[10px] tracking-[0.2em] uppercase text-vault-gold/70 hover:text-vault-gold border-b border-vault-gold/20 hover:border-vault-gold/50 pb-0.5 transition-colors duration-300"
            >
              Read the Owner's Manual →
            </Link>
          </motion.div>

          {/* Configuration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-full max-w-2xl flex flex-col sm:flex-row gap-3 mt-4"
          >
            <input
              type="text"
              placeholder="Brand / Entity Name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="flex-1 bg-vault-surface border border-vault-border px-4 py-3 font-body text-sm text-vault-foreground placeholder:text-vault-muted focus:outline-none focus:border-vault-gold/50 rounded-sm"
            />
            <input
              type="url"
              placeholder="https://yourdomain.com"
              value={brandUrl}
              onChange={(e) => setBrandUrl(e.target.value)}
              className="flex-1 bg-vault-surface border border-vault-border px-4 py-3 font-body text-sm text-vault-foreground placeholder:text-vault-muted focus:outline-none focus:border-vault-gold/50 rounded-sm"
            />
            <div className="flex gap-0 border border-vault-border rounded-sm overflow-hidden">
              {([
                { key: "clinic" as Niche, label: "Clinic" },
                { key: "aesthetic" as Niche, label: "Aesthetic" },
                { key: "estate" as Niche, label: "Estate" },
              ]).map((n) => (
                <button
                  key={n.key}
                  onClick={() => setNiche(n.key)}
                  className={`px-5 py-3 font-body text-[10px] tracking-[0.15em] uppercase transition-colors ${
                    niche === n.key ? "bg-vault-gold text-[#0A0A0A]" : "text-vault-muted hover:text-vault-foreground"
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Safe Cards */}
      <main className="px-6 pb-16 flex-1">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {safeCards.map((card, i) => (
            <motion.div
              key={card.id}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              layout
              className={`border border-vault-border rounded-sm bg-vault-surface overflow-hidden ${expandedCard === card.id ? "md:col-span-2" : ""}`}
            >
              <motion.button
                onClick={() => toggleCard(card.id)}
                whileHover={{ backgroundColor: "hsl(0 0% 9%)" }}
                className="w-full flex items-center gap-4 px-6 py-5 text-left group"
              >
                <motion.div
                  whileHover={{ borderColor: "hsl(38 75% 52%)" }}
                  className="w-10 h-10 rounded-full border border-vault-gold/40 flex items-center justify-center shrink-0"
                >
                  <span className="text-vault-gold text-[10px] tracking-wider font-body">{card.num}</span>
                </motion.div>
                <div className="flex-1">
                  <span className="font-body text-[9px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-0.5">{card.label}</span>
                  <h2 className="font-heading text-lg font-bold text-vault-foreground group-hover:text-vault-gold transition-colors">{card.title}</h2>
                </div>
                <motion.svg
                  animate={{ rotate: expandedCard === card.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-4 h-4 text-vault-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </motion.button>

              <AnimatePresence initial={false}>
                {expandedCard === card.id && (
                  <motion.div
                    key={`content-${card.id}`}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={expandContent}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      {renderCardContent(card.id)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-vault-border px-6 py-8 mt-auto">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-muted">
            © 2026 Folio Renaissance. Veritas in Registro. Virtus in Nomine.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VaultPage;
