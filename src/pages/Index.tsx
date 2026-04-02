import { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AuditResults from "@/components/AuditResults";
import IndustriesSection from "@/components/IndustriesSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import FloatingBadge from "@/components/FloatingBadge";

const Index = () => {
  const location = useLocation();
  const [discipline, setDiscipline] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash === "#pricing") {
      setTimeout(() => {
        document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const handleSelectIndustry = useCallback((_industry: string, _subtext: string) => {
    // Scroll handled inside IndustriesSection
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection onSelectIndustry={handleSelectIndustry} />
      <AuditResults discipline={discipline} />
      <IndustriesSection onSelectDiscipline={setDiscipline} onSelectIndustry={handleSelectIndustry} />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
      <FloatingBadge />
    </div>
  );
};

export default Index;
