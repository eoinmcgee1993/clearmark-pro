import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

type Niche = "clinic" | "estate" | "aesthetic";

const normaliseWebsite = (value: string): string => {
  const raw = value.trim();
  if (!raw) return "";
  try {
    const candidate = /^https?:\/\//i.test(raw) ? raw : "https://" + raw;
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    return parsed.toString().replace(/\/$/, "");
  } catch {
    return "";
  }
};

const buildEntitySchema = (type: string, name: string, url: string, description: string) => {
  const canonicalUrl = normaliseWebsite(url);
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    ...(name.trim() ? { name: name.trim() } : {}),
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    ...(description.trim() ? { description: description.trim() } : {}),
  };
  return JSON.stringify(schema, null, 2);
};

const clinicSchema = (name: string, url: string, description: string) =>
  buildEntitySchema("MedicalBusiness", name, url, description);
const aestheticSchema = (name: string, url: string, description: string) =>
  buildEntitySchema("HealthAndBeautyBusiness", name, url, description);
const estateSchema = (name: string, url: string, description: string) =>
  buildEntitySchema("RealEstateAgent", name, url, description);

const clinicQA = (name: string) => [
  { q: "What services does " + name + " provide?", a: "[Add the services this practice currently provides. Include only services shown on its official website or service list.]" },
  { q: "Where is " + name + " located?", a: "[Add the verified public business address or service area. Omit this answer if the information is not publicly available.]" },
  { q: "Who provides care at " + name + "?", a: "[Add practitioner names and credentials exactly as published by the relevant licensing or registration body.]" },
  { q: "How can someone book a consultation with " + name + "?", a: "[Describe the actual booking or contact process, including a working official link.]" },
  { q: "Which professional memberships does " + name + " hold?", a: "[List only current memberships that can be independently verified. Include a source link or omit this answer.]" },
];

const estateQA = (name: string) => [
  { q: "Which locations does " + name + " serve?", a: "[List only the towns, cities or regions where the agency currently operates.]" },
  { q: "What property types does " + name + " handle?", a: "[Describe the property categories currently listed or serviced by the agency.]" },
  { q: "How can a client contact " + name + "?", a: "[Add the official contact method and a working link to the agency's contact page.]" },
  { q: "Which professional memberships does " + name + " hold?", a: "[List only current memberships that can be independently verified. Include a source link or omit this answer.]" },
  { q: "What fees does " + name + " charge?", a: "[Describe the agency's actual published fee structure. Do not estimate or invent fees.]" },
];

const aestheticQA = (name: string) => [
  { q: "What services does " + name + " provide?", a: "[List only treatments or services currently offered by the business. Do not imply medical services unless the business is licensed to provide them.]" },
  { q: "Which practitioners work at " + name + "?", a: "[Add practitioner names and current credentials exactly as verified by the relevant regulator.]" },
  { q: "Where is " + name + " located?", a: "[Add the verified public business address or service area. Omit this answer if it is not publicly available.]" },
  { q: "How does " + name + " explain treatment risks?", a: "[Describe the business's actual consultation, informed consent and aftercare process.]" },
  { q: "Which professional memberships does " + name + " hold?", a: "[List only current memberships that can be independently verified. Include a source link or omit this answer.]" },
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
  { id: "blueprint", num: "I", label: "Section I", title: "Schema Draft" },
  { id: "registry", num: "II", label: "Section II", title: "FAQ Draft" },
  { id: "narrative", num: "III", label: "Section III", title: "Business Summary" },
  { id: "certificate", num: "IV", label: "Section IV", title: "Implementation Record" },
] as const;

const VaultPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [niche, setNiche] = useState<Niche>("clinic");
  const [brandName, setBrandName] = useState("");
  const [brandUrl, setBrandUrl] = useState("");
  const [brandDescription, setBrandDescription] = useState("");
  const [narrative, setNarrative] = useState("");
  const [narrativeLoading, setNarrativeLoading] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [verifying, setVerifying] = useState(true);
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


  const currentSchema = niche === "clinic"
    ? clinicSchema(brandName, brandUrl, brandDescription)
    : niche === "aesthetic"
      ? aestheticSchema(brandName, brandUrl, brandDescription)
      : estateSchema(brandName, brandUrl, brandDescription);
  const currentQA = niche === "clinic"
    ? clinicQA(brandName.trim() || "this practice")
    : niche === "aesthetic"
      ? aestheticQA(brandName.trim() || "this business")
      : estateQA(brandName.trim() || "this agency");
  const nicheLabel = niche === "clinic" ? "MedicalBusiness" : niche === "aesthetic" ? "HealthAndBeautyBusiness" : "RealEstateAgent";
  const safeSchema = currentSchema.replace(/</g, "\\u003c");
  const scriptTag = '<script type="application/ld+json">\n' + safeSchema + '\n</script>';

  const handleGenerateNarrative = async () => {
    setNarrativeLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-narrative", {
        body: { brandName, brandUrl, brandDescription, niche },
      });
      if (error) throw error;
      if (data?.narrative) {
        setNarrative(data.narrative);
        toast.success("Business summary generated from supplied details.");
      } else if (data?.error) {
        toast.error(data.error);
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to generate the business summary. Please try again.");
    } finally {
      setNarrativeLoading(false);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard.`);
  };

  const escapeHtml = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const handleDownloadCertificate = () => {
    const certWindow = window.open("", "_blank");
    if (!certWindow) {
      toast.error("Allow pop-ups to create the implementation record.");
      return;
    }
    const safeName = escapeHtml(brandName.trim() || "No business name supplied");
    const safeUrl = escapeHtml(normaliseWebsite(brandUrl) || "No canonical URL supplied");
    const generatedDate = new Date().toLocaleDateString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const html = [
      "<!DOCTYPE html><html><head><title>Schema Implementation Record</title>",
      "<style>",
      "@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&display=swap');",
      "*{margin:0;padding:0;box-sizing:border-box}body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0A0A0A;font-family:Fraunces,serif;padding:24px}",
      ".record{width:700px;max-width:100%;padding:56px;border:2px solid #0066FF;background:#0f0f0f;color:#f5f0e8;text-align:center}",
      "h1{font-size:30px;color:#7aa7ff;margin-bottom:12px}.sub{font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:#888;margin-bottom:32px}",
      ".body{font-size:15px;line-height:1.8;margin-bottom:32px;color:#ccc}.name{font-size:25px;color:#7aa7ff;font-weight:700;margin-bottom:8px;overflow-wrap:anywhere}",
      ".url{font-size:13px;color:#aaa;margin-bottom:10px;overflow-wrap:anywhere}.date{font-size:12px;color:#888;margin-top:32px}.note{font-size:12px;line-height:1.7;color:#999;margin-top:24px}",
      "@media print{body{background:white}.record{border-color:#333;color:#111}.body,.note{color:#333}}",
      "</style></head><body><main class='record'>",
      "<h1>Schema Implementation Record</h1><div class='sub'>Clearmark · Generated Draft</div>",
      "<p class='body'>This record confirms only that a structured-data draft was generated in Clearmark using details supplied by the user. It does not verify the business, its credentials, its website, its AI visibility, or any C2PA provenance.</p>",
      "<div class='name'>" + safeName + "</div><div class='url'>" + safeUrl + "</div>",
      "<div class='date'>Generated on: " + generatedDate + "</div>",
      "<p class='note'>Generated by Clearmark. This is not a third-party certification, regulatory approval, or guarantee of search ranking or AI citations. Review all details before publishing.</p>",
      "</main><script>window.print();</script></body></html>"
    ].join("");
    certWindow.document.write(html);
    certWindow.document.close();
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
            animate={{ boxShadow: ["0 0 20px -5px hsl(var(--trust-blue)/0.2)", "0 0 40px -5px hsl(var(--trust-blue)/0.5)", "0 0 20px -5px hsl(var(--trust-blue)/0.2)"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-full border-2 border-primary/50 mx-auto mb-6 flex items-center justify-center"
          >
            <span className="font-body text-[8px] tracking-[0.3em] text-primary uppercase">CM</span>
          </motion.div>
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-muted">Verifying Access…</p>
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
              Your custom {nicheLabel} JSON-LD schema — the editable structured-data draft for the business details you supplied.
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
                className={`border border-primary/50 px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${isReadOnly ? "opacity-40 cursor-not-allowed text-vault-muted" : "text-primary hover:bg-primary hover:text-white"}`}
              >
                {isReadOnly ? "Locked — Reactivate" : "Copy Schema"}
              </motion.button>
            </div>
            <div className="mt-6 border border-vault-border rounded-sm p-4 bg-[#0A0A0A]">
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-primary/60 block mb-2">Implementation Code</span>
              <pre className="font-mono text-xs text-vault-code break-all whitespace-pre-wrap">{scriptTag}</pre>
              <p className="font-body text-[10px] text-vault-muted mt-3 font-light">
                Add the inline JSON-LD script to your site only after checking every field. It does not certify the business or guarantee rankings.
              </p>
              <button
                onClick={() => handleCopy(scriptTag, "Script tag")}
                className="mt-3 text-primary font-body text-[10px] tracking-[0.15em] uppercase hover:underline"
              >
                Copy Script Tag
              </button>
            </div>
          </>
        );

      case "registry":
        return (
          <>
            <p className="font-body text-xs text-primary/70 font-light mb-5 border-b border-primary/20 pb-4 italic">
              These are your Draft FAQ content. Replace every bracketed instruction with a factual answer before publishing.
            </p>
            <Accordion type="single" collapsible className="space-y-0">
              {currentQA.map((entry, i) => (
                <AccordionItem key={i} value={`q-${i}`} className="border-b border-primary/10 border-t-0 border-l-0 border-r-0">
                  <AccordionTrigger className="py-4 hover:no-underline group/q">
                    <div className="flex items-start gap-3 text-left">
                      <span className="font-heading text-base font-bold text-primary/30 shrink-0 mt-0.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body text-sm text-vault-foreground font-light group-hover/q:text-primary transition-colors">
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
              A concise business summary based only on the information you provide. Review every claim before publishing.
            </p>
            <motion.button
              whileHover={isReadOnly ? {} : { scale: 1.03 }}
              whileTap={isReadOnly ? {} : { scale: 0.97 }}
              onClick={() => !isReadOnly && handleGenerateNarrative()}
              disabled={narrativeLoading || isReadOnly}
              className={`border border-primary/50 px-8 py-3 font-body text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${isReadOnly ? "opacity-40 cursor-not-allowed text-vault-muted" : "text-primary hover:bg-primary hover:text-white"} disabled:opacity-50`}
            >
              {narrativeLoading ? "Generating…" : "Generate Business Summary"}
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
                  <div className="absolute top-4 right-4 w-14 h-14 rounded-full border border-primary/30 flex flex-col items-center justify-center opacity-60">
                    <span className="font-body text-[6px] tracking-[0.2em] text-primary uppercase">Draft</span>
                    <span className="font-body text-[5px] tracking-[0.15em] text-primary/60 uppercase">User-supplied</span>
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
            <div className="border border-primary/30 p-8 md:p-12 text-center relative mb-6">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-heading text-[100px] text-primary/[0.03] font-bold">CM</span>
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-vault-foreground mb-2">
                Schema Implementation Record
              </h3>
              <p className="font-body text-[9px] tracking-[0.3em] uppercase text-vault-muted mb-6">
                Clearmark · Generated Draft
              </p>
              <p className="font-body text-sm text-vault-muted font-light leading-relaxed max-w-md mx-auto mb-8">
                This record confirms only that a schema draft was generated from details you supplied. It does not verify the business, its credentials, its website, its AI visibility, or any C2PA provenance.
              </p>
              <div className="font-heading text-xl font-bold text-primary mb-1 italic">
                {brandName || "Business name not supplied"}
              </div>
              <p className="font-body text-[10px] text-vault-muted mb-1">
                {normaliseWebsite(brandUrl) || "Canonical website not supplied"}
              </p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-4">
                Generated on {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
              </p>
              <p className="font-body text-xs text-primary/60 italic">
                Generated by Clearmark. Not a third-party certification.
              </p>
              <p className="font-body text-[9px] text-vault-muted mt-4">
                No independent verification or C2PA signature is included.
              </p>
            </div>
            <motion.button
              whileHover={isReadOnly ? {} : { scale: 1.02, boxShadow: "0 0 30px -8px hsl(var(--trust-blue)/0.5)" }}
              whileTap={isReadOnly ? {} : { scale: 0.98 }}
              onClick={() => !isReadOnly && handleDownloadCertificate()}
              disabled={isReadOnly}
              className={`w-full px-10 py-4 font-body text-sm tracking-[0.2em] uppercase transition-colors duration-300 rounded-sm ${isReadOnly ? "bg-primary/30 text-vault-muted cursor-not-allowed" : "bg-primary text-white"}`}
            >
              {isReadOnly ? "Download Locked, Reactivate Subscription" : "Download Implementation Record"}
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
              <span className="text-primary">CLEARMARK VAULT</span>
            </h1>
          </div>
          <div className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center">
            <span className="text-primary text-[9px] tracking-wider font-body">CM</span>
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
              className="shrink-0 bg-primary text-white px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase rounded-sm"
            >
              Reactivate Now
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Business details */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-body text-[10px] tracking-[0.25em] uppercase text-primary">Paid access confirmed</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl text-vault-foreground mb-4">Build your entity profile</h1>
            <p className="font-body text-sm md:text-base text-vault-muted max-w-2xl mx-auto leading-relaxed">
              Create editable schema and FAQ drafts from information you provide. Clearmark does not independently verify credentials, awards, addresses, licences, or AI citations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-2">Business name</label>
              <input value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="Enter the official business name" readOnly={isReadOnly} className="w-full bg-vault-card border border-vault-border rounded-lg px-4 py-3 text-vault-foreground font-body text-sm focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-2">Canonical website</label>
              <input value={brandUrl} onChange={(e) => setBrandUrl(e.target.value)} placeholder="https://example.com" readOnly={isReadOnly} className="w-full bg-vault-card border border-vault-border rounded-lg px-4 py-3 text-vault-foreground font-body text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>
          <div className="mb-6">
            <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-2">Business description (use verified facts)</label>
            <textarea value={brandDescription} onChange={(e) => setBrandDescription(e.target.value)} placeholder="Describe what the business actually does. Avoid claims you cannot substantiate." readOnly={isReadOnly} rows={4} maxLength={700} className="w-full bg-vault-card border border-vault-border rounded-lg px-4 py-3 text-vault-foreground font-body text-sm focus:outline-none focus:border-primary resize-y" />
            <p className="font-body text-[10px] text-vault-muted mt-2">Only include current, verifiable information. Leave the field blank if you do not have a confirmed description.</p>
          </div>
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
                  whileHover={{ borderColor: "hsl(217 100% 50%)" }}
                  className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center shrink-0"
                >
                  <span className="text-primary text-[10px] tracking-wider font-body">{card.num}</span>
                </motion.div>
                <div className="flex-1">
                  <span className="font-body text-[9px] tracking-[0.3em] uppercase text-primary/60 block mb-0.5">{card.label}</span>
                  <h2 className="font-heading text-lg font-bold text-vault-foreground group-hover:text-primary transition-colors">{card.title}</h2>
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
            © 2026 Clearmark. Every answer deserves a source.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VaultPage;
