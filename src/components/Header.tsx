import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ClearmarkLogo from "./ClearmarkLogo";

interface HeaderProps {
  onSignOut?: () => void;
  showAuth?: boolean;
  dark?: boolean;
}

const Header = ({ onSignOut, showAuth, dark }: HeaderProps) => {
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

  const baseLinkColor = dark ? "text-cc-muted hover:text-cc-foreground" : "text-muted-foreground hover:text-foreground";
  const linkClass = `font-body text-xs tracking-[0.15em] uppercase ${baseLinkColor} transition-colors`;
  const mobileLinkClass = `font-body text-sm tracking-[0.15em] uppercase ${baseLinkColor} transition-colors py-3 border-b ${dark ? "border-cc-border/30" : "border-border/30"}`;

  const headerBg = dark ? "bg-cc/90 backdrop-blur-md border-b border-cc-border" : "bg-background/80 backdrop-blur-md border-b border-border";
  const mobileBg = dark ? "bg-cc/95 backdrop-blur-md border-t border-cc-border/30" : "bg-background/95 backdrop-blur-md border-t border-border/30";
  const logoColor = dark ? "text-cc-foreground hover:text-primary" : "text-foreground hover:text-primary";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${headerBg}`}>
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5">
        <button
          onClick={() => navTo("/")}
          className={`flex items-center gap-2.5 font-heading text-lg sm:text-xl tracking-[0.15em] font-bold ${logoColor} transition-colors`}
        >
          <ClearmarkLogo className="w-7 h-7 sm:w-8 sm:h-8" />
          CLEARMARK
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
                className="border border-primary px-6 py-2.5 font-body text-xs tracking-[0.15em] uppercase text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft rounded-md"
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
                className="bg-primary text-primary-foreground px-6 py-2.5 font-body text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-elevated rounded-md"
              >
                Verify Now
              </button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden ${dark ? "text-cc-foreground" : "text-foreground"} p-2`}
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
                className="mt-4 border border-primary px-6 py-3 font-body text-xs tracking-[0.15em] uppercase text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground rounded-md"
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
                className="mt-4 bg-primary text-primary-foreground px-6 py-3 font-body text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-elevated rounded-md"
              >
                Verify Now
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
