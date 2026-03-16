const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-8 pt-24">
      <div className="max-w-3xl mx-auto text-center animate-fade-in">
        <div className="mb-8">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            A Digital Archive for the Discerning
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-foreground leading-[0.95] mb-8">
          Where Ideas
          <br />
          <span className="text-gold italic">Find Form</span>
        </h1>

        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-12 font-light">
          Curate your portfolio with the elegance it deserves. Folio Renaissance
          transforms your body of work into a timeless, museum-grade experience.
        </p>

        <div className="flex items-center justify-center gap-6">
          <button className="bg-primary text-primary-foreground px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Begin Your Collection
          </button>
          <button className="gold-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-parchment-dark">
            View Gallery
          </button>
        </div>

        <div className="mt-24 gold-border-subtle p-12 shadow-card">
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
