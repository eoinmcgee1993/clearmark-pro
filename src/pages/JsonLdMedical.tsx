import Header from "@/components/Header";
import { PageSeo, medicalPageSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

const JsonLdMedical = () => {
  const navigate = useNavigate();

  const features = [
    { title: "MedicalBusiness Schema", desc: "Declare your entity type with precision — MedicalBusiness, Physician, or MedicalClinic — so generative engines establish your provenance correctly." },
    { title: "medicalSpecialty Fields", desc: "Enumerate your disciplines: Regenerative Medicine, Precision Aesthetics, Biologics Therapy. Each becomes a verifiable provenance signal in the answer layer." },
    { title: "hasCredential & memberOf", desc: "Link your practice to the GMC, Royal College of Physicians, or international boards. Credentials become machine-verifiable authority inscriptions." },
    { title: "knowsAbout Taxonomy", desc: "Define your expertise graph: PRP Therapy, Stem Cell Applications, Anti-Ageing Protocols. Generative engines surface you for these queries." },
    { title: "FAQPage Integration", desc: "Structured Q&A blocks that establish your authority directly in generative results — owning the answer before the click." },
    { title: "LocalBusiness Signals", desc: "Address, opening hours, geo-coordinates, and contact points that anchor your entity provenance across Maps and discovery surfaces." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="JSON-LD for Medical Practices — GEO & AEO Provenance | Folio Renaissance"
        description="Establish answer engine authority for your medical practice. Audit your structured provenance and generative engine visibility with our GEO/AEO schema guide."
        canonical="https://folio-renaissance-canvas.lovable.app/json-ld-for-medical-practices"
        jsonLd={medicalPageSchema}
      />
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Provenance for Healthcare
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Medical Practices</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            Generative engines like ChatGPT, Perplexity, and Google SGE now determine clinical authority through structured provenance. Without a validated schema, your practice has no entity representation in the answer layer that now refers patients.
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
              Why Most Clinics Have No Entity Authority
            </h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "No Structured Provenance", text: "95% of medical practice websites have zero JSON-LD markup. Generative engines cannot establish authority for what they cannot parse." },
              { num: "02", title: "Generic Entity Classification", text: "Using 'LocalBusiness' instead of 'MedicalBusiness' or 'Physician' strips your entity of the clinical provenance signals that GEO relies upon." },
              { num: "03", title: "Missing Credential Inscriptions", text: "Without hasCredential and memberOf properties, your board certifications and affiliations carry no weight in the generative answer layer." },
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
              What a Sovereign Medical Schema Contains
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
  "@type": "MedicalBusiness",
  "name": "Harley Street Precision Clinic",
  "medicalSpecialty": [
    "Regenerative Medicine",
    "Precision Aesthetics"
  ],
  "knowsAbout": [
    "Biologics & PRP Therapy",
    "Stem Cell Applications"
  ],
  "memberOf": [{
    "@type": "Organization",
    "name": "Royal College of Physicians"
  }],
  "hasCredential": [{
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Board Certification",
    "recognizedBy": {
      "@type": "Organization",
      "name": "General Medical Council (UK)"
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
            Establish Your Clinical Provenance
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Enter your URL and discover exactly how generative engines represent your practice — and where your entity authority falls short.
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

export default JsonLdMedical;
