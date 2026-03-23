import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo, lawyerPageSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

const JsonLdLawyers = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Attorney Schema", desc: "Declare your entity as an Attorney or LegalService — the precise classifications that generative engines use to establish legal provenance." },
    { title: "knowsAbout Taxonomy", desc: "Define your practice areas: Corporate Law, Intellectual Property, Family Law. Each becomes a verifiable expertise inscription in the GEO layer." },
    { title: "hasCredential & memberOf", desc: "Link your firm to the Bar Association, Law Society, or state bar. Credentials become machine-verifiable authority provenance." },
    { title: "areaServed Jurisdiction", desc: "Map your jurisdictions: England & Wales, California, New York. Geographic provenance signals match your entity to location-specific queries." },
    { title: "FAQPage Integration", desc: "Structured Q&A blocks that establish your authority for queries like 'best divorce lawyer near me' directly in generative results." },
    { title: "Review & Rating Markup", desc: "AggregateRating schema that surfaces star ratings and client testimonials as provenance signals in generative answer citations." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="JSON-LD for Lawyers — GEO & AEO Provenance | Folio Renaissance"
        description="Establish answer engine authority for your law firm. Audit your structured provenance and generative engine visibility with our GEO/AEO schema guide."
        canonical="https://folio-renaissance-canvas.lovable.app/json-ld-for-lawyers"
        jsonLd={lawyerPageSchema}
      />
      <Header />

      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Provenance for Legal
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Lawyers</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            When potential clients ask generative engines "best lawyer for my case," structured provenance determines who gets cited. Without Attorney schema, your firm has no entity representation in the answer layer.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Audit Your Provenance Now
          </button>
        </div>
      </section>

      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Provenance Gap</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Why Most Law Firms Lack Entity Authority</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "No Entity Classification", text: "Without Attorney or LegalService markup, generative engines classify your firm as a generic business — your provenance is indistinguishable from any other website." },
              { num: "02", title: "Missing Practice Area Inscriptions", text: "Without knowsAbout properties, generative engines cannot match your entity to specific legal queries. 'Best IP lawyer in London' bypasses you entirely." },
              { num: "03", title: "No Credential Provenance", text: "Without hasCredential and memberOf, your bar admissions and professional affiliations carry no weight in the GEO layer that now refers clients." },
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

      <section className="py-20 px-8">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Architecture</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">What a Sovereign Legal Schema Contains</h2>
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

      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-foreground">Example Schema</h2>
          </div>
          <pre className="bg-foreground text-background p-6 overflow-x-auto font-mono text-xs leading-relaxed rounded-sm">
{`{
  "@context": "https://schema.org",
  "@type": "Attorney",
  "name": "Sovereign & Associates LLP",
  "knowsAbout": [
    "Corporate Law",
    "Intellectual Property",
    "Mergers & Acquisitions"
  ],
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "England & Wales" },
    { "@type": "AdministrativeArea", "name": "New York" }
  ],
  "memberOf": [{
    "@type": "Organization",
    "name": "The Law Society of England and Wales"
  }],
  "hasCredential": [{
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Bar Admission",
    "recognizedBy": {
      "@type": "Organization",
      "name": "Solicitors Regulation Authority"
    }
  }]
}`}
          </pre>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">Establish Your Legal Provenance</h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Enter your URL and discover exactly how generative engines represent your law firm — and where your entity authority falls short.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Begin Free Provenance Audit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JsonLdLawyers;
