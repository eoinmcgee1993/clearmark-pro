import Header from "@/components/Header";
import { PageSeo, realEstatePageSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

const JsonLdRealEstate = () => {
  const navigate = useNavigate();

  const features = [
    { title: "RealEstateAgent Schema", desc: "Declare your entity as a RealEstateAgent — the precise classification that generative engines use to establish property provenance." },
    { title: "areaServed Taxonomy", desc: "Map your territories: Belgravia SW1, Mayfair W1, Chelsea SW3. Each postcode becomes a geographic provenance inscription in the answer layer." },
    { title: "knowsAbout Properties", desc: "Define your expertise: Heritage Portfolios, Market Analytics, Off-Market Acquisitions. Each becomes a verifiable authority signal for GEO." },
    { title: "priceRange Declaration", desc: "Signal your market position — £2M to £50M+ — so generative engines match your entity to high-net-worth queries with precision." },
    { title: "FAQPage Integration", desc: "Structured Q&A blocks that establish your authority for queries like 'best estate agent in Mayfair' directly in generative results." },
    { title: "Offer & ListItem Markup", desc: "Individual property listings with structured pricing, location, and availability — provenance signals that feed directly into discovery surfaces." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="JSON-LD for Real Estate — GEO & AEO Provenance | Folio Renaissance"
        description="Establish answer engine authority for your property agency. Audit your structured provenance and generative engine visibility with our GEO/AEO schema guide."
        canonical="https://folio-renaissance-canvas.lovable.app/json-ld-for-real-estate"
        jsonLd={realEstatePageSchema}
      />
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Provenance for Property
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Real Estate</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            When generative engines recommend estate agents, they rely on structured provenance to determine entity authority. Without RealEstateAgent schema, your agency has no representation in the answer layer.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
          >
            Audit Your Provenance Now
          </button>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              The Provenance Gap
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Why Premium Agencies Lack Entity Authority
            </h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "No Entity Classification", text: "Without RealEstateAgent markup, generative engines classify your site as a generic business — your provenance is indistinguishable from any other website." },
              { num: "02", title: "Missing Geographic Provenance", text: "Without areaServed schema, your postcode authority carries no weight in the GEO layer. 'Best agent in Mayfair' queries bypass you entirely." },
              { num: "03", title: "No Expertise Inscription", text: "Your knowsAbout properties are empty. Generative engines cannot verify or cite your specialisation in the answer layer." },
            ].map((item) => (
              <div key={item.num} className="gold-border-subtle p-6 md:p-8 shadow-soft flex gap-6">
                <span className="font-heading text-2xl font-bold text-gold-light shrink-0">{item.num}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-8">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              The Architecture
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              What a Sovereign Property Schema Contains
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="gold-border-subtle p-6 shadow-soft">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-foreground">Example Schema</h2>
          </div>
          <pre className="bg-foreground text-background p-6 overflow-x-auto font-mono text-xs leading-relaxed rounded-sm">
{`{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Sovereign Square Estates",
  "areaServed": [
    { "@type": "PostalAddress", "postalCode": "SW1", "addressLocality": "Belgravia" },
    { "@type": "PostalAddress", "postalCode": "W1", "addressLocality": "Mayfair" }
  ],
  "knowsAbout": [
    "Heritage Property Portfolios",
    "Off-Market Acquisitions",
    "Market Analytics & Valuation"
  ],
  "priceRange": "£2,000,000 – £50,000,000+"
}`}
          </pre>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Establish Your Property Provenance
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Discover exactly how generative engines represent your property brand — and where your entity authority falls short.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
          >
            Begin Free Provenance Audit
          </button>
        </div>
      </section>

      <footer className="border-t gold-border-subtle py-8 px-8">
        <div className="container mx-auto text-center">
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Folio Renaissance
          </span>
        </div>
      </footer>
    </div>
  );
};

export default JsonLdRealEstate;
