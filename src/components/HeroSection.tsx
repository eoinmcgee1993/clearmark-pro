import { useState } from "react";
import { useNavigate } from "react-router-dom";
import restoredHeart from "@/assets/restored-heart.png";

const HeroSection = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      navigate(`/auth?redirect=/scan&url=${encodeURIComponent(url.trim())}`);
    } else {
      navigate("/auth");
    }
  };

  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
          {/* Text Side */}
          <div className="text-center lg:text-left animate-fade-in lg:pr-16">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
              A Digital Archive for the Discerning
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[0.95] mb-8">
              Your Legacy,
              <br />
              <span className="text-gold italic">Inscribed.</span>
            </h1>

            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 mb-12 font-light">
              The definitive architectural record for elite clinical and property
              brands. Scan your URL to audit your provenance across the Global Answer Layers.
            </p>

            {/* URL Input */}
            <form onSubmit={handleScan} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-6">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourbrand.com"
                className="w-full sm:w-auto flex-1 max-w-sm bg-background border border-border px-5 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated shrink-0"
              >
                Scan Now
              </button>
            </form>
            <p className="font-body text-xs text-muted-foreground lg:text-left text-center">
              Free audit · Login required · Results in seconds
            </p>
          </div>

          {/* Image Side */}
          <div className="relative flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative w-full max-w-lg lg:max-w-none">
              <div className="hero-vignette relative overflow-hidden">
                <img
                  src={restoredHeart}
                  alt="Restored Heart — Renaissance anatomical illustration with gold leaf detail"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-20 gold-border-subtle p-10 shadow-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="grid grid-cols-3 gap-8">
            {[
              { value: "82", label: "Sovereign Inscriptions" },
              { value: "100%", label: "Schema Validity" },
              { value: "∞", label: "Immutable Provenance" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
