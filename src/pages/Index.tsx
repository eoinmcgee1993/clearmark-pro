import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AuditResults from "@/components/AuditResults";
import IndustriesSection from "@/components/IndustriesSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AuditResults discipline={discipline} />
      <IndustriesSection onSelectDiscipline={setDiscipline} />
      <PricingSection />
      <Footer />
    </div>
  );
};

export default Index;
