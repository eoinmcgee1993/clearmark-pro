import { useNavigate } from "react-router-dom";

const industries = [
  { name: "Medical Practices", path: "/json-ld-for-medical-practices", discipline: "Clinical Provenance", subtext: "Analyzing Clinical Heritage…", desc: "MedicalBusiness, Physician, and clinical credential schema for healthcare providers." },
  { name: "Aesthetic Clinics", path: "/json-ld-for-aesthetic-clinics", discipline: "Aesthetic Provenance", subtext: "Analyzing Aesthetic Heritage…", desc: "AestheticClinic and CosmeticBusiness schema with specialist protocols, treatment portfolios, and clinical provenance signals." },
  { name: "Real Estate", path: "/json-ld-for-real-estate", discipline: "Property Provenance", subtext: "Analyzing Property Authority…", desc: "RealEstateAgent schema with areaServed, priceRange, and property expertise signals." },
  { name: "Dentists", path: "/json-ld-for-dentists", discipline: "Dental Provenance", subtext: "Analyzing Dental Practice Heritage…", desc: "Dentist and DentalClinic schema with medicalSpecialty and availableService markup." },
  { name: "Lawyers", path: "/json-ld-for-lawyers", discipline: "Legal Provenance", subtext: "Analyzing Legal Authority…", desc: "Attorney and LegalService schema with practice areas, bar credentials, and jurisdiction." },
  { name: "Restaurants", path: "/json-ld-for-restaurants", discipline: "Culinary Provenance", subtext: "Analyzing Culinary Heritage…", desc: "Restaurant schema with servesCuisine, Menu markup, and reservation signals." },
];

interface IndustriesSectionProps {
  onSelectDiscipline?: (discipline: string) => void;
  onSelectIndustry?: (industry: string, subtext: string) => void;
}

const IndustriesSection = ({ onSelectDiscipline, onSelectIndustry }: IndustriesSectionProps) => {
  const navigate = useNavigate();

  const handleClick = (ind: typeof industries[0]) => {
    if (onSelectDiscipline) {
      onSelectDiscipline(ind.discipline);
    }
    if (onSelectIndustry) {
      onSelectIndustry(ind.name, ind.subtext);
      // Scroll to scanner
      document.getElementById("scanner")?.scrollIntoView({ behavior: "smooth" });
    } else if (onSelectDiscipline) {
      // Scroll to findings
      document.getElementById("findings")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(ind.path);
    }
  };

  return (
    <section className="py-24 px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Schema Architectures
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Inscriptions by <span className="text-gold italic">Discipline</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto">
            Each discipline demands its own schema architecture. Explore how structured provenance differs across sovereign verticals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <button
              key={ind.path}
              onClick={() => handleClick(ind)}
              className="gold-border-subtle p-6 shadow-soft text-left transition-all duration-300 hover:shadow-card hover:border-gold/40 animate-fade-in group"
              style={{ animationDelay: `${0.08 * i}s` }}
            >
              <h3 className="font-heading text-lg font-bold text-foreground mb-2 group-hover:text-gold transition-colors">
                {ind.name}
              </h3>
              <p className="font-body text-xs text-muted-foreground font-light leading-relaxed">
                {ind.desc}
              </p>
              <span className="inline-block mt-4 font-body text-[10px] tracking-[0.2em] uppercase text-primary group-hover:translate-x-1 transition-transform">
                View Guide →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
