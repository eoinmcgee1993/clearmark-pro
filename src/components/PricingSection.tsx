import { useNavigate } from "react-router-dom";

const tiers = [
  {
    label: "Per Scan",
    price: "$9",
    period: "one-time",
    description:
      "Run a provenance audit on any URL. Pay only when you want the full diagnostic report.",
    features: [
      "Provenance Index score (free)",
      "Full diagnostic findings",
      "JSON-LD schema analysis",
      "Meta & performance breakdown",
      "Actionable recommendations",
    ],
    cta: "Begin Audit",
    highlighted: false,
    featured: false,
  },
  {
    label: "Standard Inscription",
    tag: "Architect's Choice",
    price: "$299",
    period: "one-time",
    description:
      "Standard Architectural Inscription. The definitive record for established brands.",
    features: [
      "Bespoke JSON-LD schema for your niche",
      "10-entry Answer Registry (Academic-Elite tone)",
      "AI-generated Signature Narrative",
      "Downloadable PDF Certificate of Inscription",
      "Sovereign Vault access (dark luxury portal)",
    ],
    cta: "SECURE THE MASTER FOLIO",
    highlighted: false,
    featured: true,
  },
  {
    label: "Monitoring",
    price: "$49",
    period: "/month",
    description:
      "Unlimited scans, continuous tracking, and alerts when your provenance changes.",
    features: [
      "Everything in Per Scan",
      "Unlimited scan unlocks",
      "Continuous schema monitoring",
      "AI search visibility tracking",
      "Priority alert notifications",
    ],
    cta: "Subscribe Now",
    highlighted: true,
    featured: false,
  },
];

const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 px-8">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Investment
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Choose Your <span className="text-gold italic">Path</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-md mx-auto">
            From a single diagnostic scan to a fully sealed provenance record — select the tier that fits your needs.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <div
              key={tier.label}
              className={`relative flex flex-col p-8 shadow-card animate-fade-in ${
                tier.featured
                  ? "gold-border-subtle ring-2 ring-gold/40 bg-card"
                  : tier.highlighted
                  ? "gold-border-subtle ring-1 ring-gold/30 bg-card"
                  : "gold-border-subtle"
              }`}
              style={{
                animationDelay: `${0.1 * (i + 1)}s`,
                ...(tier.featured ? { boxShadow: "0 0 30px -5px hsl(var(--gold) / 0.25)" } : {}),
              }}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-primary-foreground font-body text-[9px] tracking-[0.2em] uppercase px-4 py-1 whitespace-nowrap">
                  Priority Alignment
                </span>
              )}
              {tier.highlighted && !tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-body text-[9px] tracking-[0.2em] uppercase px-4 py-1">
                  Most Popular
                </span>
              )}

              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                {tier.label}
              </span>
              {tier.tag && (
                <span className="font-body text-[9px] tracking-[0.2em] uppercase text-gold mb-2">
                  {tier.tag}
                </span>
              )}

              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-heading text-4xl font-bold text-foreground">
                  {tier.price}
                </span>
                <span className="font-body text-sm text-muted-foreground">
                  {tier.period}
                </span>
              </div>

              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                {tier.description}
              </p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 font-body text-sm text-foreground"
                  >
                    <span className="text-gold mt-0.5 shrink-0">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/auth")}
                className={`w-full py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 active:scale-[0.98] ${
                  tier.featured
                    ? "bg-gold text-primary-foreground hover:shadow-elevated"
                    : tier.highlighted
                    ? "bg-primary text-primary-foreground hover:shadow-elevated"
                    : "gold-border text-foreground hover:bg-parchment-dark"
                }`}
              >
                {tier.cta}
              </button>
              {tier.label === "Per Scan" && (
                <a
                  href="/sample-report"
                  className="block text-center mt-3 font-body text-[10px] tracking-[0.15em] uppercase text-gold underline underline-offset-4 hover:text-gold/80 transition-colors"
                >
                  Preview Sample Report →
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Trust line */}
        <p className="text-center font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-10">
          Secure checkout via Stripe · Cancel anytime · No hidden fees
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
