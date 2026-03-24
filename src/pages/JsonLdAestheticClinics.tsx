import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const JsonLdAestheticClinics = () => {
  const navigate = useNavigate();

  const features = [
    { title: "AestheticClinic Schema", desc: "Declare your entity as a sovereign aesthetic institution — combining MedicalBusiness and HealthAndBeautyBusiness types for maximum generative engine classification." },
    { title: "Treatment Portfolios", desc: "Enumerate your disciplines: Injectable Biologics, Laser Resurfacing, Body Contouring, Skin Rejuvenation. Each becomes a verifiable provenance signal in the answer layer." },
    { title: "medicalSpecialty Fields", desc: "Map your specialties — Regenerative Medicine, Aesthetic Restoration, Cosmetic Dermatology — so AI crawlers establish clinical authority beyond generic beauty directories." },
    { title: "knowsAbout Taxonomy", desc: "Define your expertise graph: PRP Therapy, Regenerative Aesthetics, Anti-Ageing Protocols. Generative engines surface you for these high-value queries." },
    { title: "hasCredential & Awards", desc: "Link your practice to ISAPS, EAFPS, or the American Board of Cosmetic Surgery. Credentials become machine-verifiable authority inscriptions." },
    { title: "FAQPage Integration", desc: "Structured Q&A blocks that establish your aesthetic authority directly in generative results — owning the answer before the click." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>JSON-LD for Aesthetic Clinics — GEO & AEO Provenance | Folio Renaissance</title>
        <meta name="description" content="Establish answer engine authority for your aesthetic clinic. Audit your structured provenance and generative engine visibility with our AestheticClinic schema guide." />
        <link rel="canonical" href="https://folio-renaissance-canvas.lovable.app/json-ld-for-aesthetic-clinics" />
      </Helmet>
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Provenance for Aesthetic Medicine
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Aesthetic Clinics</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            Generative engines now determine aesthetic authority through structured provenance. Without AestheticClinic and CosmeticBusiness schema, your treatment portfolio has no entity representation in the answer layer that now refers high-value patients.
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
              Why Most Aesthetic Clinics Have No Entity Authority
            </h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "Treatment Portfolio Divergence", text: "AI engines conflate your specialist protocols with generic beauty services. Without structured treatment portfolios, your clinical precision is invisible to the discovery layer." },
              { num: "02", title: "No Aesthetic Classification", text: "Using generic 'LocalBusiness' instead of AestheticClinic schema strips your entity of the cosmetic and clinical provenance signals that generative engines require." },
              { num: "03", title: "Missing Clinical Credentials", text: "Without hasCredential linking to ISAPS, EAFPS, or board certifications, your specialist training carries zero weight in the generative answer layer." },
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
              What a Sovereign Aesthetic Schema Contains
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
  "@type": ["MedicalBusiness", "HealthAndBeautyBusiness"],
  "name": "Chiang Mai Aesthetic Atelier",
  "medicalSpecialty": [
    "Regenerative Medicine",
    "Aesthetic Restoration",
    "Cosmetic Dermatology"
  ],
  "knowsAbout": [
    "Treatment Portfolios",
    "Injectable Biologics",
    "Laser Resurfacing",
    "Regenerative Aesthetics"
  ],
  "memberOf": [{
    "@type": "Organization",
    "name": "International Society of Aesthetic Plastic Surgery"
  }],
  "hasCredential": [{
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Board Certification",
    "recognizedBy": {
      "@type": "Organization",
      "name": "Thai Medical Council"
    }
  }]
}`}
          </pre>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Establish Your Aesthetic Provenance
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Enter your URL and discover exactly how generative engines represent your aesthetic practice — and where your treatment portfolio authority falls short.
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

export default JsonLdAestheticClinics;
