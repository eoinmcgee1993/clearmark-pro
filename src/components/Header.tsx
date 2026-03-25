import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onSignOut?: () => void;
  showAuth?: boolean;
}

const Header = ({ onSignOut, showAuth }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToPricing = () => {
    setMobileOpen(false);
    if (location.pathname === "/") {
      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#pricing");
    }
  };

  const navTo = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  const linkClass =
    "font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors";
  const mobileLinkClass =
    "font-body text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors py-3 border-b border-border/30";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b gold-border-subtle">
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5">
        <button
          onClick={() => navTo("/")}
          className="font-heading text-lg sm:text-xl tracking-[0.25em] font-bold text-foreground hover:text-gold transition-colors"
        >
          FOLIO RENAISSANCE
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4">
          {showAuth && onSignOut ? (
            <>
              <button onClick={() => navTo("/scan")} className={linkClass}>Scanner</button>
              <button onClick={() => navTo("/history")} className={linkClass}>History</button>
              <button onClick={() => navTo("/account")} className={linkClass}>Account</button>
              <button
                onClick={() => { setMobileOpen(false); onSignOut(); }}
                className="gold-border px-6 py-2.5 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navTo("/sample-report")} className={linkClass}>Sample Report</button>
              <button onClick={() => navTo("/blog")} className={linkClass}>Blog</button>
              <button onClick={scrollToPricing} className={linkClass}>Pricing</button>
              <button
                onClick={() => navTo("/auth")}
                className="gold-border px-6 py-2.5 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft"
              >
                Begin Audit
              </button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/30 px-6 pb-6 pt-2 flex flex-col">
          {showAuth && onSignOut ? (
            <>
              <button onClick={() => navTo("/scan")} className={mobileLinkClass}>Scanner</button>
              <button onClick={() => navTo("/history")} className={mobileLinkClass}>History</button>
              <button onClick={() => navTo("/account")} className={mobileLinkClass}>Account</button>
              <button
                onClick={() => { setMobileOpen(false); onSignOut(); }}
                className="mt-4 gold-border px-6 py-3 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navTo("/sample-report")} className={mobileLinkClass}>Sample Report</button>
              <button onClick={() => navTo("/blog")} className={mobileLinkClass}>Blog</button>
              <button onClick={scrollToPricing} className={mobileLinkClass}>Pricing</button>
              <button
                onClick={() => navTo("/auth")}
                className="mt-4 gold-border px-6 py-3 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                Begin Audit
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
