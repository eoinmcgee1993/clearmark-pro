import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo, dentistPageSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

const JsonLdDentists = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Dentist Schema", desc: "Declare your entity as a Dentist or DentalClinic — the precise types that answer engines use to surface dental professionals for patient queries." },
    { title: "medicalSpecialty Fields", desc: "Enumerate your disciplines: Cosmetic Dentistry, Orthodontics, Implantology, Endodontics. Each becomes a searchable authority signal." },
    { title: "hasCredential & memberOf", desc: "Link your practice to the GDC, ADA, or British Dental Association. Credentials become machine-verifiable authority markers." },
    { title: "availableService Markup", desc: "Define your service catalogue: Invisalign, Dental Implants, Teeth Whitening, Emergency Dentistry — each surfaceable in AI search." },
    { title: "FAQPage Integration", desc: "Structured Q&A blocks answering 'best dentist near me' or 'how much do dental implants cost' directly in search results." },
    { title: "LocalBusiness Signals", desc: "Address, opening hours, geo-coordinates, insurance accepted, and contact points that feed Google Business Profile and Maps." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="JSON-LD for Dentists — Schema Architecture | Folio Renaissance"
        description="Complete guide to Dentist and DentalClinic JSON-LD schema. Audit your structured data and answer engine visibility for dental practices."
        canonical="https://folio-renaissance-canvas.lovable.app/json-ld-for-dentists"
        jsonLd={dentistPageSchema}
      />
      <Header />

      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Schema Architecture for Dentistry
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Dentists</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            When patients ask AI "best dentist near me," structured data determines who gets recommended. Without Dentist schema, your practice is invisible to the answer layer.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Scan Your Practice Now
          </button>
        </div>
      </section>

      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Problem</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Why Most Dental Practices Score Below 40</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "No Structured Data", text: "Over 90% of dental practice websites have zero JSON-LD markup. AI search engines cannot classify what they cannot parse." },
              { num: "02", title: "Generic Schema Types", text: "Using 'LocalBusiness' instead of 'Dentist' or 'DentalClinic' strips your entity of healthcare authority signals entirely." },
              { num: "03", title: "Missing Service Catalogue", text: "Without availableService and medicalSpecialty properties, AI cannot match you to specific treatment queries like 'Invisalign provider near me'." },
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
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Solution</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">What a Sovereign Dental Schema Contains</h2>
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
  "@type": "Dentist",
  "name": "Precision Dental Studio",
  "medicalSpecialty": [
    "Cosmetic Dentistry",
    "Orthodontics",
    "Implantology"
  ],
  "availableService": [
    { "@type": "MedicalProcedure", "name": "Dental Implants" },
    { "@type": "MedicalProcedure", "name": "Invisalign" },
    { "@type": "MedicalProcedure", "name": "Teeth Whitening" }
  ],
  "memberOf": [{
    "@type": "Organization",
    "name": "American Dental Association"
  }],
  "hasCredential": [{
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Board Certification",
    "recognizedBy": {
      "@type": "Organization",
      "name": "General Dental Council"
    }
  }]
}`}
          </pre>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">Audit Your Practice in Seconds</h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Enter your URL and discover exactly what AI search engines see when they evaluate your dental practice — and what's missing.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Begin Free Audit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JsonLdDentists;
