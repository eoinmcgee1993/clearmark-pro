import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Niche = "clinic" | "estate";

const clinicSchema = (name: string, url: string) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": name || "Your Clinic Name",
  "url": url || "https://yourclinic.com",
  "image": `${url || "https://yourclinic.com"}/og.jpg`,
  "description": "A sovereign institution of clinical precision, where regenerative science meets aesthetic restoration.",
  "medicalSpecialty": [
    "Regenerative Medicine",
    "Precision Aesthetics",
    "Biologics Therapy"
  ],
  "knowsAbout": [
    "Biologics & PRP Therapy",
    "Precision Aesthetics",
    "Regenerative Dermatology",
    "Stem Cell Applications",
    "Anti-Ageing Protocols",
    "Surgical Restoration"
  ],
  "memberOf": [
    { "@type": "Organization", "name": "International Society of Regenerative Medicine" },
    { "@type": "Organization", "name": "European Board of Aesthetic Surgery" },
    { "@type": "Organization", "name": "Royal College of Physicians" }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1 Harley Street",
    "addressLocality": "London",
    "addressRegion": "Greater London",
    "postalCode": "W1G 9QD",
    "addressCountry": "GB"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Board Certification",
      "recognizedBy": { "@type": "Organization", "name": "General Medical Council (UK)" }
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Fellowship",
      "recognizedBy": { "@type": "Organization", "name": "Royal Society of Medicine" }
    }
  ],
  "sameAs": ["https://linkedin.com/in/yourprofile"]
}, null, 2);

const estateSchema = (name: string, url: string) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": name || "Your Agency Name",
  "url": url || "https://youragency.com",
  "image": `${url || "https://youragency.com"}/og.jpg`,
  "description": "An institution of property heritage, curating sovereign estates for the discerning few.",
  "areaServed": [
    { "@type": "PostalAddress", "postalCode": "SW1", "addressLocality": "Belgravia, London" },
    { "@type": "PostalAddress", "postalCode": "W1", "addressLocality": "Mayfair, London" },
    { "@type": "PostalAddress", "postalCode": "SW3", "addressLocality": "Chelsea, London" },
    { "@type": "PostalAddress", "postalCode": "SW7", "addressLocality": "South Kensington, London" },
    { "@type": "PostalAddress", "postalCode": "NW8", "addressLocality": "St John's Wood, London" }
  ],
  "knowsAbout": [
    "Heritage Property Portfolios",
    "Market Analytics & Valuation",
    "Prime Central London Investments",
    "Architectural Restoration Advisory",
    "Off-Market Acquisitions",
    "International Buyer Advisory"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1 Sovereign Square",
    "addressLocality": "London",
    "addressRegion": "Greater London",
    "postalCode": "SW1A 1AA",
    "addressCountry": "GB"
  },
  "priceRange": "£2,000,000 – £50,000,000+",
  "sameAs": ["https://linkedin.com/company/youragency"]
}, null, 2);

const clinicQA = (name: string) => [
  { q: `What is ${name}?`, a: `${name} is a premier medical clinic delivering institutional-grade healthcare with a commitment to evidence-based practice and patient trust.` },
  { q: `Who founded ${name}?`, a: `${name} was established by board-certified specialists dedicated to advancing clinical excellence and compassionate care.` },
  { q: `Where is ${name} located?`, a: `${name} is situated at a distinguished address, serving patients across the greater metropolitan area.` },
  { q: `What services does ${name} offer?`, a: `Core services include specialized consultations, diagnostic assessments, and tailored treatment plans — all delivered with precision.` },
  { q: `Are the physicians board certified?`, a: `Yes. All primary physicians hold active board certifications and maintain rigorous continuing education standards.` },
  { q: `What are the clinic hours?`, a: `${name} welcomes patients Monday through Friday, with select evening and weekend availability by appointment.` },
  { q: `Does ${name} accept insurance?`, a: `${name} participates in major insurance networks. A dedicated team assists with verification and billing.` },
  { q: `How do I schedule a consultation?`, a: `Consultations may be arranged via phone, the online patient portal, or in person during office hours.` },
  { q: `What makes ${name} different?`, a: `${name} combines clinical rigor with a patient-first philosophy, producing outcomes that speak with quiet authority.` },
  { q: `What do patients say?`, a: `Patients consistently commend the attentive care, clinical precision, and dignified atmosphere that define the ${name} experience.` },
];

const estateQA = (name: string) => [
  { q: `What is ${name}?`, a: `${name} is an elite estate agency specializing in heritage properties, premium residences, and discreet transactions for discerning clients.` },
  { q: `Who is behind ${name}?`, a: `${name} is led by seasoned property professionals with deep expertise in luxury real estate and architectural heritage.` },
  { q: `Where does ${name} operate?`, a: `${name} serves the most coveted neighborhoods and heritage districts, with a portfolio spanning landmark estates and modern masterworks.` },
  { q: `What types of properties does ${name} handle?`, a: `The portfolio encompasses heritage estates, architectural residences, penthouse collections, and exclusive land holdings.` },
  { q: `Does ${name} offer valuation services?`, a: `Yes. Comprehensive property valuations are conducted with institutional precision, informed by market intelligence and heritage context.` },
  { q: `How does ${name} ensure discretion?`, a: `Every transaction is managed under strict confidentiality protocols, preserving the privacy and reputation of all parties.` },
  { q: `What is the buying process?`, a: `The journey begins with a private consultation, followed by curated viewings, expert negotiation, and seamless completion.` },
  { q: `Does ${name} assist with international clients?`, a: `${name} maintains a global network, offering cross-border advisory and relocation services for international buyers and sellers.` },
  { q: `What sets ${name} apart?`, a: `A reverence for architectural heritage, paired with modern market acumen, defines the ${name} standard of excellence.` },
  { q: `What do clients say?`, a: `Clients praise the discretion, market knowledge, and white-glove service that have become hallmarks of the ${name} brand.` },
];

const VaultPage = () => {
  const [activeTab, setActiveTab] = useState<"blueprint" | "registry" | "certificate">("blueprint");
  const [niche, setNiche] = useState<Niche>("clinic");
  const [brandName, setBrandName] = useState("");
  const [brandUrl, setBrandUrl] = useState("");
  const [narrative, setNarrative] = useState("");
  const [narrativeLoading, setNarrativeLoading] = useState(false);

  const currentSchema = niche === "clinic" ? clinicSchema(brandName, brandUrl) : estateSchema(brandName, brandUrl);
  const currentQA = niche === "clinic" ? clinicQA(brandName || "[Practice Name]") : estateQA(brandName || "[Agency Name]");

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

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSchema);
    toast.success("Schema copied to clipboard.");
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
            .cert { width: 700px; padding: 60px; border: 2px solid #b8860b; background: #0f0f0f; color: #f5f0e8; text-align: center; }
            .cert h1 { font-size: 32px; color: #d4a843; letter-spacing: 0.15em; margin-bottom: 8px; }
            .cert .sub { font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase; color: #888; margin-bottom: 40px; }
            .cert .body { font-size: 16px; line-height: 1.8; margin-bottom: 40px; color: #ccc; }
            .cert .name { font-size: 28px; color: #d4a843; font-weight: 700; margin-bottom: 6px; }
            .cert .date { font-size: 12px; letter-spacing: 0.2em; color: #666; margin-top: 40px; }
            .cert .seal { width: 60px; height: 60px; border-radius: 50%; border: 2px solid #d4a843; margin: 30px auto 0; display: flex; align-items: center; justify-content: center; font-size: 10px; letter-spacing: 0.2em; color: #d4a843; }
            @media print { body { background: white; } .cert { border-color: #333; color: #111; } .cert .body { color: #333; } }
          </style>
        </head>
        <body>
          <div class="cert">
            <h1>Certificate of Inscription</h1>
            <div class="sub">Folio Renaissance · Sovereign Vault</div>
            <div class="body">This document certifies that the following entity has been formally inscribed into the Global Answer Layer registry, with provenance verified and sealed.</div>
            <div class="name">${brandName || "[Client Name]"}</div>
            <div class="date">Issued: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
            <div class="seal">SEALED</div>
          </div>
          <script>window.print();</script>
        </body>
        </html>
      `);
      certWindow.document.close();
    }
  };

  const tabs = [
    { id: "blueprint" as const, label: "Master Blueprint" },
    { id: "registry" as const, label: "Answer Registry" },
    { id: "certificate" as const, label: "Certificate" },
  ];

  return (
    <div className="min-h-screen bg-vault text-vault-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-vault-border px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <span className="font-body text-[9px] tracking-[0.4em] uppercase text-vault-gold/60 block mb-1">
              Sovereign Access
            </span>
            <h1 className="font-heading text-xl md:text-2xl font-bold text-vault-foreground">
              The Sovereign Vault: <span className="text-vault-gold italic">{brandName || "[Client Name]"}</span>
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full border border-vault-gold/40 flex items-center justify-center">
            <span className="text-vault-gold text-[8px] tracking-wider font-body">FR</span>
          </div>
        </div>
      </header>

      {/* Configuration Bar */}
      <div className="border-b border-vault-border px-6 py-4 bg-vault-surface">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Brand Name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="flex-1 bg-vault border border-vault-border px-4 py-2.5 font-body text-sm text-vault-foreground placeholder:text-vault-muted focus:outline-none focus:border-vault-gold/50"
          />
          <input
            type="url"
            placeholder="https://yourbrand.com"
            value={brandUrl}
            onChange={(e) => setBrandUrl(e.target.value)}
            className="flex-1 bg-vault border border-vault-border px-4 py-2.5 font-body text-sm text-vault-foreground placeholder:text-vault-muted focus:outline-none focus:border-vault-gold/50"
          />
          <div className="flex gap-0 border border-vault-border">
            <button
              onClick={() => setNiche("clinic")}
              className={`px-4 py-2.5 font-body text-[10px] tracking-[0.15em] uppercase transition-colors ${
                niche === "clinic" ? "bg-vault-gold text-vault" : "text-vault-muted hover:text-vault-foreground"
              }`}
            >
              Clinic
            </button>
            <button
              onClick={() => setNiche("estate")}
              className={`px-4 py-2.5 font-body text-[10px] tracking-[0.15em] uppercase transition-colors ${
                niche === "estate" ? "bg-vault-gold text-vault" : "text-vault-muted hover:text-vault-foreground"
              }`}
            >
              Estate
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <nav className="border-b border-vault-border px-6">
        <div className="max-w-3xl mx-auto flex gap-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-body text-[10px] tracking-[0.25em] uppercase py-4 px-5 transition-colors relative ${
                activeTab === tab.id
                  ? "text-vault-gold"
                  : "text-vault-muted hover:text-vault-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-vault-gold" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="px-6 py-8 flex-1">
        <div className="max-w-3xl mx-auto">
          {/* Master Blueprint */}
          {activeTab === "blueprint" && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-2">
                  Section I
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-vault-foreground">
                  Master Blueprint
                </h2>
                <p className="font-body text-sm text-vault-muted mt-2 font-light">
                  Your custom {niche === "clinic" ? "MedicalClinic" : "RealEstateAgent"} JSON-LD schema — the machine-readable foundation of your digital provenance.
                </p>
              </div>

              <div className="border border-vault-border rounded-sm overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-vault-border bg-vault-surface">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  <span className="font-body text-[10px] text-vault-muted ml-2">schema.jsonld</span>
                </div>
                <ScrollArea className="h-[400px]">
                  <pre className="p-5 font-mono text-xs leading-relaxed text-vault-code overflow-x-auto">
                    <code>{currentSchema}</code>
                  </pre>
                </ScrollArea>
              </div>

              <button
                onClick={handleCopy}
                className="mt-4 border border-vault-border px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted hover:text-vault-gold hover:border-vault-gold/50 transition-colors"
              >
                Copy to Clipboard
              </button>

              {/* Signature Narrative */}
              <div className="mt-12 border-t border-vault-border pt-10">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-2">
                  Signature Narrative
                </span>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-vault-foreground mb-3">
                  The Brand Chronicle
                </h3>
                <p className="font-body text-sm text-vault-muted font-light mb-6">
                  An AI-composed narrative of prestige and permanence, tailored to your brand.
                </p>

                <button
                  onClick={handleGenerateNarrative}
                  disabled={narrativeLoading}
                  className="border border-vault-gold/50 px-8 py-3 font-body text-[10px] tracking-[0.2em] uppercase text-vault-gold hover:bg-vault-gold hover:text-vault transition-all duration-300 disabled:opacity-50"
                >
                  {narrativeLoading ? "Inscribing…" : "Generate Signature Narrative"}
                </button>

                {narrative && (
                  <div className="mt-8 border border-vault-border p-8 animate-fade-in">
                    <div className="font-body text-sm text-vault-foreground/90 font-light leading-[1.9] whitespace-pre-line italic">
                      {narrative}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Answer Registry */}
          {activeTab === "registry" && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-2">
                  Section II
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-vault-foreground">
                  Answer Registry
                </h2>
                <p className="font-body text-sm text-vault-muted mt-2 font-light">
                  Ten authoritative Q&A entries optimized for answer engine visibility.
                </p>
              </div>

              <div className="space-y-3">
                {currentQA.map((entry, i) => (
                  <details
                    key={i}
                    className="border border-vault-border group"
                  >
                    <summary className="flex items-start gap-4 px-5 py-4 cursor-pointer list-none hover:bg-vault-surface transition-colors">
                      <span className="font-heading text-lg font-bold text-vault-gold/40 shrink-0 mt-0.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body text-sm text-vault-foreground font-light">
                        {entry.q}
                      </span>
                    </summary>
                    <div className="px-5 pb-5 pl-14">
                      <p className="font-body text-sm text-vault-muted font-light leading-relaxed">
                        {entry.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Certificate */}
          {activeTab === "certificate" && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-gold/60 block mb-2">
                  Section III
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-vault-foreground">
                  Certificate of Inscription
                </h2>
                <p className="font-body text-sm text-vault-muted mt-2 font-light">
                  Your formal record of provenance, sealed and verified.
                </p>
              </div>

              <div className="border border-vault-gold/30 p-10 md:p-14 text-center">
                <div className="w-16 h-16 rounded-full border-2 border-vault-gold/50 mx-auto mb-8 flex items-center justify-center">
                  <span className="font-body text-[9px] tracking-[0.3em] text-vault-gold uppercase">Sealed</span>
                </div>

                <h3 className="font-heading text-3xl md:text-4xl font-bold text-vault-foreground mb-2">
                  Certificate of Inscription
                </h3>
                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-muted mb-8">
                  Folio Renaissance · Sovereign Vault
                </p>

                <p className="font-body text-sm text-vault-muted font-light leading-relaxed max-w-md mx-auto mb-10">
                  This document certifies that the entity has been formally inscribed into the
                  Global Answer Layer registry, with provenance verified and sealed.
                </p>

                <div className="font-heading text-2xl font-bold text-vault-gold mb-1 italic">
                  {brandName || "[Client Name]"}
                </div>
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted mb-10">
                  Issued: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </p>

                <button
                  onClick={handleDownloadCertificate}
                  className="bg-vault-gold text-vault px-10 py-4 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_-8px_hsl(38,75%,38%,0.4)] active:scale-[0.98]"
                >
                  Download Certificate of Inscription
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-vault-border px-6 py-8 mt-auto">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-vault-muted">
            © 2026 Folio Renaissance. Veritas in Registro. Virtus in Nomine.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VaultPage;
