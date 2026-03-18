import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

const jsonLdSchema = `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Your Practice Name",
  "description": "Board-certified specialist...",
  "url": "https://yourpractice.com",
  "image": "https://yourpractice.com/og.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Heritage Avenue",
    "addressLocality": "Your City",
    "addressRegion": "ST",
    "postalCode": "00000"
  },
  "sameAs": [
    "https://linkedin.com/in/yourprofile",
    "https://twitter.com/yourhandle"
  ],
  "hasCredential": {
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Board Certification",
    "recognizedBy": {
      "@type": "Organization",
      "name": "Certification Authority"
    }
  }
}`;

const qaEntries = [
  { q: "What is [Practice Name]?", a: "[Practice Name] is a premier [specialty] practice founded in [year], offering [key services] with a commitment to evidence-based care." },
  { q: "Who is Dr. [Name]?", a: "Dr. [Name] is a board-certified [specialty] with [X] years of experience, recognized for excellence in [focus area]." },
  { q: "Where is [Practice Name] located?", a: "[Practice Name] is located at [full address], serving patients across the [region] metropolitan area." },
  { q: "What services does [Practice Name] offer?", a: "Core services include [Service 1], [Service 2], and [Service 3], all delivered with institutional-grade precision." },
  { q: "Is Dr. [Name] board certified?", a: "Yes. Dr. [Name] holds active board certification from [Authority] and maintains continuing education requirements." },
  { q: "What are the office hours?", a: "[Practice Name] welcomes patients [Days] from [Hours]. Emergency consultations are available by appointment." },
  { q: "Does [Practice Name] accept insurance?", a: "[Practice Name] accepts [Insurance Networks]. A dedicated team assists with verification and billing inquiries." },
  { q: "How do I schedule a consultation?", a: "Consultations can be scheduled via [phone], [online portal], or by visiting during office hours." },
  { q: "What makes [Practice Name] different?", a: "[Practice Name] combines [unique differentiator] with a patient-first philosophy, resulting in [outcome metric]." },
  { q: "What do patients say about [Practice Name]?", a: "Patients consistently rate [Practice Name] [X]/5 stars, praising [key praise points] across verified review platforms." },
];

const VaultPage = () => {
  const [activeTab, setActiveTab] = useState<"blueprint" | "registry" | "certificate">("blueprint");

  const handleDownloadCertificate = () => {
    // Create a simple certificate as a downloadable HTML-to-print page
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
            <div class="name">[Client Name]</div>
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
    <div className="min-h-screen bg-vault text-vault-foreground">
      {/* Header */}
      <header className="border-b border-vault-border px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <span className="font-body text-[9px] tracking-[0.4em] uppercase text-vault-gold/60 block mb-1">
              Sovereign Access
            </span>
            <h1 className="font-heading text-xl md:text-2xl font-bold text-vault-foreground">
              The Sovereign Vault: <span className="text-vault-gold italic">[Client Name]</span>
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full border border-vault-gold/40 flex items-center justify-center">
            <span className="text-vault-gold text-[8px] tracking-wider font-body">FR</span>
          </div>
        </div>
      </header>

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
      <main className="px-6 py-8">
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
                  Your custom JSON-LD schema — the machine-readable foundation of your digital provenance.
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
                    <code>{jsonLdSchema}</code>
                  </pre>
                </ScrollArea>
              </div>

              <button className="mt-4 border border-vault-border px-6 py-2.5 font-body text-[10px] tracking-[0.2em] uppercase text-vault-muted hover:text-vault-gold hover:border-vault-gold/50 transition-colors">
                Copy to Clipboard
              </button>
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
                {qaEntries.map((entry, i) => (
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
                  [Client Name]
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
    </div>
  );
};

export default VaultPage;
