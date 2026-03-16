import restoredHeart from "@/assets/restored-heart.png";

const HeroSection = () => {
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
              brands. Align your provenance with the Global Answer Layers.
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-6">
              <button className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
                Begin Your Collection
              </button>
              <button className="gold-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-parchment-dark">
                View Gallery
              </button>
            </div>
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
              { value: "12K+", label: "Portfolios Curated" },
              { value: "98%", label: "Client Retention" },
              { value: "∞", label: "Creative Possibilities" },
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
