import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AuditResults from "@/components/AuditResults";
import JsonLd, { organizationSchema, websiteSchema } from "@/components/JsonLd";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <Header />
      <HeroSection />
      <AuditResults />
    </div>
  );
};

export default Index;
