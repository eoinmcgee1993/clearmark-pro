import { useNavigate, useLocation } from "react-router-dom";

interface HeaderProps {
  onSignOut?: () => void;
  showAuth?: boolean;
}

const Header = ({ onSignOut, showAuth }: HeaderProps) => {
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b gold-border-subtle">
      <div className="container mx-auto flex items-center justify-between px-8 py-5">
        <button
          onClick={() => navigate("/")}
          className="font-heading text-xl tracking-[0.25em] font-bold text-foreground hover:text-gold transition-colors"
        >
          FOLIO RENAISSANCE
        </button>
        <div className="flex items-center gap-4">
          {showAuth && onSignOut ? (
            <>
              <button
                onClick={() => navigate("/scan")}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Scanner
              </button>
              <button
                onClick={() => navigate("/history")}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                History
              </button>
              <button
                onClick={() => navigate("/account")}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Account
              </button>
              <button
                onClick={onSignOut}
                className="gold-border px-6 py-2.5 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/sample-report")}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Sample Report
              </button>
              <button
                onClick={() => navigate("/blog")}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Blog
              </button>
              <button
                onClick={scrollToPricing}
                className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </button>
              <button
                onClick={() => navigate("/auth")}
                className="gold-border px-6 py-2.5 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft"
              >
                Begin Audit
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
