const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b gold-border-subtle">
      <div className="container mx-auto flex items-center justify-between px-8 py-5">
        <span className="font-heading text-xl tracking-[0.25em] font-bold text-foreground">
          FOLIO RENAISSANCE
        </span>
        <button className="gold-border px-6 py-2.5 font-body text-xs tracking-[0.2em] uppercase text-gold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-soft">
          Access the Vault
        </button>
      </div>
    </header>
  );
};

export default Header;
