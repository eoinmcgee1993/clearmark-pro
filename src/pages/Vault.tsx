const VaultPage = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-8">
      <div className="text-center max-w-xl animate-fade-in">
        <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-gold mb-6">
          Access Granted
        </span>
        <h1 className="text-5xl md:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-6">
          Welcome to
          <br />
          <span className="text-gold italic">The Vault</span>
        </h1>
        <p className="font-body text-base text-muted-foreground font-light leading-relaxed mb-10">
          Your Master Folio has been sealed. Your provenance is now aligned with
          the Global Answer Layers.
        </p>
        <div className="gold-border-subtle p-8 shadow-card">
          <div className="font-heading text-2xl font-bold text-gold mb-2">
            Provenance Index: Restored
          </div>
          <div className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground">
            Full remediation in progress
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaultPage;
