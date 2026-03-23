import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo, restaurantPageSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

const JsonLdRestaurants = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Restaurant Schema", desc: "Declare your entity as a Restaurant or FoodEstablishment — the precise classification that generative engines use to establish hospitality provenance." },
    { title: "servesCuisine Taxonomy", desc: "Define your cuisine types: Modern European, Japanese Omakase, Farm-to-Table. Each becomes a verifiable provenance signal in the GEO layer." },
    { title: "Menu & MenuItem Markup", desc: "Structured menu data with pricing, dietary labels, and seasonal availability — provenance inscriptions surfaceable directly in generative answers." },
    { title: "acceptsReservations", desc: "Reservation signals with booking URLs, party sizes, and availability windows that feed directly into generative recommendation flows." },
    { title: "AggregateRating Schema", desc: "Star ratings, review counts, and critic scores that establish your authority in generative 'best restaurant' citations." },
    { title: "LocalBusiness Signals", desc: "Address, opening hours, price range, and geo-coordinates — provenance anchors that power Maps and generative discovery surfaces." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="JSON-LD for Restaurants — GEO & AEO Provenance | Folio Renaissance"
        description="Establish answer engine authority for your restaurant. Audit your structured provenance and generative engine visibility with our GEO/AEO schema guide."
        canonical="https://folio-renaissance-canvas.lovable.app/json-ld-for-restaurants"
        jsonLd={restaurantPageSchema}
      />
      <Header />

      <section className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Generative Engine Provenance for Hospitality
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-8">
            JSON-LD for <span className="text-gold italic">Restaurants</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            When diners ask generative engines "best restaurant for a special occasion," structured provenance determines who gets cited. Without Restaurant schema, your establishment has no entity representation in the answer layer.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Audit Your Provenance Now
          </button>
        </div>
      </section>

      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Provenance Gap</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Why Most Restaurants Lack Entity Authority</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: "01", title: "No Entity Classification", text: "Without Restaurant markup, generative engines classify your site as a generic business. 'Best Italian near me' queries bypass your entity entirely." },
              { num: "02", title: "Missing Cuisine Provenance", text: "Without servesCuisine properties, generative engines cannot match your entity to specific food queries. Your culinary identity is machine-invisible." },
              { num: "03", title: "No Menu Inscriptions", text: "Without structured Menu and MenuItem schema, generative engines cannot answer 'restaurants with tasting menus' or cite your offerings in the answer layer." },
            ].map((item) => (
              <div key={item.num} className="gold-border-subtle p-6 md:p-8 shadow-soft flex gap-6">
                <span className="font-heading text-2xl font-bold text-gold-light shrink-0">{item.num}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The Architecture</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">What a Sovereign Restaurant Schema Contains</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="gold-border-subtle p-6 shadow-soft">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-foreground">Example Schema</h2>
          </div>
          <pre className="bg-foreground text-background p-6 overflow-x-auto font-mono text-xs leading-relaxed rounded-sm">
{`{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "The Heritage Table",
  "servesCuisine": [
    "Modern European",
    "Farm-to-Table"
  ],
  "priceRange": "$$$$",
  "acceptsReservations": true,
  "menu": {
    "@type": "Menu",
    "hasMenuSection": [{
      "@type": "MenuSection",
      "name": "Tasting Menu",
      "hasMenuItem": [
        { "@type": "MenuItem", "name": "Heritage Tomato Consommé", "price": "28" },
        { "@type": "MenuItem", "name": "Dry-Aged Beef Tartare", "price": "34" }
      ]
    }]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "312"
  }
}`}
          </pre>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">Establish Your Restaurant Provenance</h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Enter your URL and discover exactly how generative engines represent your restaurant — and where your entity authority falls short.
          </p>
          <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-12 py-5 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated">
            Begin Free Provenance Audit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JsonLdRestaurants;
