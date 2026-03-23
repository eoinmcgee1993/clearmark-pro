import Header from "@/components/Header";
import { PageSeo, createBlogPostingSchema } from "@/components/JsonLd";
import { useNavigate } from "react-router-dom";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

const posts: BlogPost[] = [
  {
    slug: "geo-vs-aeo-explained",
    title: "GEO vs AEO: The Distinction That Defines Your Provenance Strategy",
    excerpt: "Generative Engine Optimisation and Answer Engine Optimisation are not synonyms. GEO concerns how AI models synthesise and cite your entity; AEO concerns how structured answers surface in search. Conflating them costs you authority in both layers.",
    date: "2026-03-22",
    category: "GEO Strategy",
    readTime: "8 min",
  },
  {
    slug: "what-is-answer-engine-optimization",
    title: "What Is Answer Engine Optimisation? The Post-SEO Provenance Paradigm",
    excerpt: "Generative engines don't rank pages — they synthesise answers from structured provenance. If your entity lacks machine-readable authority inscriptions, you have no representation in the answer layer.",
    date: "2026-03-20",
    category: "GEO Strategy",
    readTime: "6 min",
  },
  {
    slug: "json-ld-schema-explained",
    title: "JSON-LD Schema: The Provenance Architecture Generative Engines Read",
    excerpt: "Meta tags are suggestions. JSON-LD is a provenance declaration. Understanding the difference between hoping machines find you and inscribing exactly who you are for the GEO layer.",
    date: "2026-03-18",
    category: "Technical",
    readTime: "8 min",
  },
  {
    slug: "medical-practice-schema-guide",
    title: "The Complete MedicalBusiness Schema Guide: Clinical Provenance for GEO",
    excerpt: "Why 95% of medical practice websites fail the structured provenance test — and the exact JSON-LD architecture that establishes clinical entity authority with generative engines.",
    date: "2026-03-15",
    category: "Healthcare",
    readTime: "10 min",
  },
  {
    slug: "real-estate-agent-schema",
    title: "RealEstateAgent Schema: Establish Your Postcode Provenance in the GEO Layer",
    excerpt: "When a prospect asks a generative engine 'best estate agent in Mayfair,' the citation comes from structured provenance — not your marketing copy. Here's how to inscribe your territory.",
    date: "2026-03-12",
    category: "Real Estate",
    readTime: "7 min",
  },
  {
    slug: "provenance-index-explained",
    title: "The Provenance Index: How We Score Entity Authority for GEO & AEO",
    excerpt: "A breakdown of the 100-point scoring system that evaluates JSON-LD integrity, provenance completeness, security signals, and generative engine readiness.",
    date: "2026-03-10",
    category: "Product",
    readTime: "5 min",
  },
  {
    slug: "structured-data-vs-seo",
    title: "Structured Provenance vs Traditional SEO: Why Rankings Are Irrelevant",
    excerpt: "You can rank #1 and still be invisible to generative engines. The shift from 'being found' to 'being cited' requires sovereign provenance architecture, not keyword optimisation.",
    date: "2026-03-08",
    category: "GEO Strategy",
    readTime: "9 min",
  },
];

const Blog = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="Dispatches on Provenance — GEO & AEO Archive | Folio Renaissance"
        description="Technical doctrine on JSON-LD provenance architecture, generative engine optimisation (GEO), and the structured data strategies that establish entity authority."
        canonical="https://folio-renaissance-canvas.lovable.app/blog"
        jsonLd={posts.map(createBlogPostingSchema)}
      />
      <Header />

      <section className="pt-32 pb-12 px-8">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            The Archive
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[0.95] mb-6">
            Dispatches on <span className="text-gold italic">Provenance</span>
          </h1>
          <p className="font-body text-base text-muted-foreground max-w-xl mx-auto font-light">
            Technical doctrine on JSON-LD provenance architecture, generative engine optimisation, and the structured data strategies that establish entity authority.
          </p>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-6">
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className="gold-border-subtle p-6 md:p-8 shadow-soft hover:shadow-card transition-shadow duration-300 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${0.08 * i}s` }}
                onClick={() => navigate(`/blog/${post.slug}`)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-body text-[9px] tracking-[0.2em] uppercase text-gold bg-gold/10 px-2.5 py-1">
                    {post.category}
                  </span>
                  <span className="font-body text-[10px] text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="font-body text-[10px] text-muted-foreground">· {post.readTime}</span>
                </div>
                <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-2 hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
            Audit Your Entity Provenance
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Stop reading about schema — scan your URL and see exactly what generative engines cite when they represent your entity.
          </p>
          <button
            onClick={() => navigate("/auth")}
            className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
          >
            Scan Now — Free
          </button>
        </div>
      </section>

      <footer className="border-t gold-border-subtle py-8 px-8">
        <div className="container mx-auto text-center">
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Folio Renaissance
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Blog;
