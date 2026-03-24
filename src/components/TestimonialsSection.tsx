const testimonials = [
  {
    quote:
      "Within 72 hours of inscription, my practice appeared as the cited authority in three separate AI-generated patient queries. That visibility was previously held by a directory I've never even verified.",
    name: "Dr. R. Harrington",
    title: "Board-Certified Oral & Maxillofacial Surgeon",
    location: "Manhattan, NY",
  },
  {
    quote:
      "I was skeptical of the premise — until the diagnostic showed my 15-year reputation being attributed to a competitor's listing. The Folio corrected the record within a single indexing cycle.",
    name: "Dr. S. Patel",
    title: "Fellowship-Trained Mohs Surgeon",
    location: "Scottsdale, AZ",
  },
  {
    quote:
      "Our firm's entire case history was invisible to answer engines. After the Master Folio, we became the canonical source for our practice area across every major AI platform.",
    name: "J. Whitfield, Esq.",
    title: "Managing Partner, Whitfield & Associates",
    location: "Chicago, IL",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 px-8">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Verified Practitioners
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            The Record <span className="text-gold italic">Speaks</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-md mx-auto">
            From professionals who chose permanence over obscurity.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="gold-border-subtle p-8 shadow-soft animate-fade-in flex flex-col"
              style={{ animationDelay: `${0.12 * (i + 1)}s` }}
            >
              <blockquote className="font-body text-sm text-foreground leading-relaxed font-light italic flex-grow mb-6">
                "{t.quote}"
              </blockquote>
              <div className="border-t border-border pt-4">
                <span className="font-heading text-sm font-bold text-foreground block">
                  {t.name}
                </span>
                <span className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground block mt-0.5">
                  {t.title}
                </span>
                <span className="font-body text-[10px] tracking-[0.1em] text-gold">
                  {t.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
