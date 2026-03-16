import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AuditResults from "@/components/AuditResults";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const handleSealFolio = () => {
    // Will be wired to Stripe checkout — for now navigates to vault
    navigate("/vault");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AuditResults onSealFolio={handleSealFolio} />
    </div>
  );
};

export default Index;
