import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToPricing = () => {
    if (location.pathname === "/") {
      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#pricing");
    }
  };

  return (
    <footer className="border-t border-border bg-background py-16 px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <span className="font-heading text-lg tracking-[0.15em] font-bold text-foreground">
              CLEARMARK
            </span>
            <p className="font-body text-xs text-muted-foreground mt-3 leading-relaxed max-w-xs">
              Every answer deserves a source. The verification standard for the generative web.
            </p>
          </div>

          <div>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 block">
              Navigation
            </span>
            <nav className="flex flex-col gap-2.5">
              <button onClick={scrollToPricing} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Pricing
              </button>
              <button onClick={() => navigate("/blog")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Blog
              </button>
              <button onClick={() => navigate("/sample-report")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Sample Report
              </button>
              <button onClick={() => navigate("/auth")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Sign In
              </button>
            </nav>
          </div>

          <div>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 block">
              Industries
            </span>
            <nav className="flex flex-col gap-2.5">
              <button onClick={() => navigate("/json-ld-for-medical-practices")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Medical Practices
              </button>
              <button onClick={() => navigate("/json-ld-for-real-estate")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Real Estate
              </button>
              <button onClick={() => navigate("/json-ld-for-dentists")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Dentists
              </button>
              <button onClick={() => navigate("/json-ld-for-lawyers")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Lawyers
              </button>
              <button onClick={() => navigate("/json-ld-for-restaurants")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Restaurants
              </button>
              <button onClick={() => navigate("/json-ld-for-aesthetic-clinics")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Aesthetic Clinics
              </button>
            </nav>
          </div>

          <div>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 block">
              Legal
            </span>
            <nav className="flex flex-col gap-2.5">
              <button onClick={() => navigate("/privacy")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Privacy Policy
              </button>
              <button onClick={() => navigate("/terms")} className="font-body text-sm text-foreground hover:text-primary transition-colors text-left">
                Terms of Service
              </button>
            </nav>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="font-body text-[11px] tracking-[0.15em] text-muted-foreground">
            © 2026 Clearmark. Every answer deserves a source.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
