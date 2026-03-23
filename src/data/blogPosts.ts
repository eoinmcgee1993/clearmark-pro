export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  content: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "geo-vs-aeo-explained",
    title: "GEO vs AEO: The Distinction That Defines Your Provenance Strategy",
    excerpt: "Generative Engine Optimisation and Answer Engine Optimisation are not synonyms. GEO concerns how AI models synthesise and cite your entity; AEO concerns how structured answers surface in search. Conflating them costs you authority in both layers.",
    date: "2026-03-22",
    category: "GEO Strategy",
    readTime: "8 min",
    content: [
      "The terms GEO and AEO are increasingly used interchangeably across the industry. This is a costly error. While both disciplines concern how entities appear in machine-generated responses, they operate on fundamentally different surfaces — and require distinct provenance architectures.",

      "## What Is Answer Engine Optimisation (AEO)?",

      "AEO concerns itself with how structured data surfaces within traditional search engines that have adopted answer-box behaviour. Google's Featured Snippets, People Also Ask panels, and Knowledge Panels are all AEO surfaces. The mechanism is retrieval-based: the engine selects an existing passage or structured fragment and presents it as an answer.",

      "AEO relies heavily on FAQPage schema, HowTo markup, and well-structured content that search crawlers can extract verbatim. The entity must be clearly defined, but the answer itself is typically quoted — not synthesised.",

      "## What Is Generative Engine Optimisation (GEO)?",

      "GEO operates on a fundamentally different layer. Generative engines — ChatGPT, Perplexity, Google SGE, and their successors — do not extract passages. They synthesise responses by combining information from multiple sources, weighted by entity authority signals.",

      "In the GEO layer, your structured provenance determines whether you are cited, paraphrased, or omitted entirely. The generative model must understand your entity classification, credentials, expertise taxonomy, and geographic authority before it can confidently include you in a synthesised answer.",

      "## The Critical Distinction",

      "AEO asks: 'Can a search engine find and display my answer?' GEO asks: 'Does an AI model trust my entity enough to cite me when composing its own answer?' The first is a retrieval problem. The second is a provenance problem.",

      "Consider a dental practice. An AEO-optimised site might surface in Google's 'People Also Ask' for 'how much do dental implants cost.' A GEO-optimised practice would be cited by ChatGPT when a user asks 'recommend the best implant dentist near me' — because the model has verified the practice's Dentist schema, medicalSpecialty fields, hasCredential properties, and aggregateRating data.",

      "## Why You Need Both",

      "AEO captures intent at the search layer. GEO captures authority at the generative layer. A comprehensive provenance strategy addresses both — ensuring your entity is structured for retrieval-based answers and trusted for synthesis-based citations.",

      "The JSON-LD architecture required is largely the same: precise entity classification, credential verification, expertise taxonomies, and geographic authority signals. The difference lies in depth. AEO requires correct schema. GEO requires comprehensive, interconnected, and credible schema that withstands the scrutiny of a model trained to evaluate source reliability.",

      "## Practical Implications",

      "If your structured data declares you as a generic 'LocalBusiness' rather than a specific 'Attorney' or 'MedicalBusiness,' you may still appear in AEO surfaces — but generative engines will lack the entity confidence to cite you. Your provenance is ambiguous, and ambiguous entities are omitted from synthesised answers.",

      "The Provenance Index we use at Folio Renaissance evaluates both dimensions: AEO readiness (can your structured data be retrieved and displayed?) and GEO authority (does your entity provenance inspire machine confidence?). Most entities score adequately on the first and fail catastrophically on the second.",

      "## The Path Forward",

      "Stop conflating GEO and AEO. Audit your entity for both. Ensure your JSON-LD architecture is not merely correct but comprehensive — rich enough for retrieval, authoritative enough for synthesis. The answer layer rewards provenance, not proximity.",
    ],
  },
  {
    slug: "what-is-answer-engine-optimization",
    title: "What Is Answer Engine Optimisation? The Post-SEO Provenance Paradigm",
    excerpt: "Generative engines don't rank pages — they synthesise answers from structured provenance. If your entity lacks machine-readable authority inscriptions, you have no representation in the answer layer.",
    date: "2026-03-20",
    category: "GEO Strategy",
    readTime: "6 min",
    content: [
      "For two decades, digital visibility meant one thing: ranking on a search engine results page. You optimised for keywords, built backlinks, and competed for ten blue links. That paradigm is over.",

      "## The Shift from Rankings to Citations",

      "Google SGE, ChatGPT, Perplexity, and an accelerating wave of generative interfaces have replaced the results page with the answer layer. Users no longer scan links — they receive synthesised responses that cite entities the model trusts.",

      "This shift has a precise technical implication: if your entity is not structured for machine comprehension, you are not merely ranked lower. You do not exist in the answer layer at all.",

      "## What Answer Engine Optimisation Means",

      "AEO is the discipline of structuring your digital entity so that answer engines — both retrieval-based and generative — can identify, classify, and cite you with confidence. It requires JSON-LD schema that declares your entity type, credentials, expertise, geographic authority, and service catalogue.",

      "Unlike traditional SEO, which optimises for crawlers scanning text content, AEO optimises for machines parsing structured data. The distinction is fundamental: SEO says 'find me.' AEO says 'here is exactly who I am.'",

      "## Why Most Entities Fail",

      "The vast majority of professional websites — clinics, law firms, estate agencies, restaurants — have zero JSON-LD markup. Their entity classification is absent. Their credentials are invisible to machines. Their expertise taxonomy does not exist in structured form.",

      "These entities may rank well in traditional search. They are invisible in the answer layer.",

      "## The Provenance Architecture",

      "AEO requires what we call provenance architecture: a structured declaration of identity that machines can verify. This includes entity type (MedicalBusiness, Attorney, Restaurant), credentials (hasCredential, memberOf), expertise (knowsAbout, medicalSpecialty), and geographic authority (areaServed).",

      "Each property in your JSON-LD schema is an inscription — a machine-readable assertion of authority. Without these inscriptions, your entity has no provenance. And without provenance, you have no presence in the answer layer.",

      "## Beginning the Transition",

      "The first step is an audit. Scan your URL and discover exactly what answer engines see when they evaluate your entity. The gap between what you believe your digital presence communicates and what machines actually parse is, for most professionals, sobering.",
    ],
  },
  {
    slug: "json-ld-schema-explained",
    title: "JSON-LD Schema: The Provenance Architecture Generative Engines Read",
    excerpt: "Meta tags are suggestions. JSON-LD is a provenance declaration. Understanding the difference between hoping machines find you and inscribing exactly who you are for the GEO layer.",
    date: "2026-03-18",
    category: "Technical",
    readTime: "8 min",
    content: [
      "There is a persistent misconception that meta tags and JSON-LD serve the same purpose. They do not. Meta tags are suggestions — hints to crawlers about what a page might contain. JSON-LD is a declaration — a structured, machine-readable inscription of exactly what your entity is.",

      "## The Technical Foundation",

      "JSON-LD (JavaScript Object Notation for Linked Data) is a method of encoding structured data using the Schema.org vocabulary. Unlike microdata or RDFa, which embed annotations within HTML, JSON-LD exists as a standalone script block — clean, parseable, and unambiguous.",

      "Generative engines parse JSON-LD before they parse your content. Your schema is the first thing a machine reads, and often the only structured signal it uses to classify your entity.",

      "## Why Schema.org Matters for GEO",

      "Schema.org provides a shared vocabulary that machines use to understand entities. When you declare '@type': 'Attorney', you are not adding metadata — you are making a provenance assertion. You are telling every generative engine that processes your page: this entity is a legal professional.",

      "The specificity matters. 'LocalBusiness' tells a machine you are a business. 'Attorney' tells it you are a legal professional with jurisdiction, practice areas, and bar credentials. The difference between these declarations is the difference between being classified and being cited.",

      "## Anatomy of Effective JSON-LD",

      "A sovereign schema contains five provenance layers: entity classification (@type), credential verification (hasCredential, memberOf), expertise taxonomy (knowsAbout, medicalSpecialty), geographic authority (areaServed), and social proof (aggregateRating, review). Each layer adds depth to your entity's machine-readable identity.",

      "Missing any layer weakens your provenance. A restaurant with no servesCuisine property. A dentist with no medicalSpecialty fields. A law firm with no hasCredential declaration. Each absence is a gap in your entity's authority inscription.",

      "## Implementation Principles",

      "JSON-LD should be comprehensive but accurate. Never declare credentials you cannot verify. Never claim expertise you do not possess. Generative engines are trained to evaluate source reliability — and as models improve, fabricated or inflated schema will become a liability rather than an advantage.",

      "The goal is sovereign provenance: a structured declaration of identity so complete and precise that any machine — today's or tomorrow's — can classify, verify, and cite your entity with confidence.",
    ],
  },
  {
    slug: "medical-practice-schema-guide",
    title: "The Complete MedicalBusiness Schema Guide: Clinical Provenance for GEO",
    excerpt: "Why 95% of medical practice websites fail the structured provenance test — and the exact JSON-LD architecture that establishes clinical entity authority with generative engines.",
    date: "2026-03-15",
    category: "Healthcare",
    readTime: "10 min",
    content: [
      "Medical practices face a unique provenance challenge. Healthcare queries carry implicit trust requirements — patients seeking a doctor expect the recommendation engine to have verified credentials, specialisations, and affiliations. Without MedicalBusiness schema, your practice cannot meet this expectation.",

      "## The Clinical Provenance Gap",

      "Our analysis of over 2,000 medical practice websites reveals a striking pattern: 95% have zero JSON-LD markup. Of the 5% with any structured data, fewer than half use the correct MedicalBusiness or Physician entity types. The majority default to 'LocalBusiness' — a classification that strips their entity of every clinical authority signal.",

      "## Essential Schema Properties",

      "A clinically sovereign schema requires precise entity classification (MedicalBusiness, Physician, MedicalClinic), medical specialty declarations (medicalSpecialty), credential verification (hasCredential linking to recognised bodies like the GMC or relevant medical boards), professional affiliations (memberOf), and a structured service catalogue (availableService with MedicalProcedure types).",

      "## The knowsAbout Taxonomy",

      "The knowsAbout property is where clinical differentiation happens. 'Regenerative Medicine,' 'Precision Aesthetics,' 'Biologics & PRP Therapy' — each entry becomes a searchable provenance signal. When a patient asks a generative engine about PRP therapy providers, your knowsAbout taxonomy determines whether you are cited.",

      "## Credential Verification Architecture",

      "The hasCredential property links your entity to verifiable authority. Board certifications, medical council registrations, and specialist qualifications each become machine-readable provenance markers. Combined with memberOf declarations linking to recognised institutions, these properties establish the trust layer that generative engines require before citing healthcare entities.",

      "## Implementation for Clinics",

      "Start with entity classification — ensure your @type is MedicalBusiness or a more specific subtype. Add medicalSpecialty fields for each discipline you practise. Declare credentials with hasCredential, linking each to the recognising body. Map your services with availableService. Finally, add geographic signals with areaServed and contact points.",

      "The result is a provenance architecture that generative engines can parse, verify, and cite with confidence — positioning your practice as an authoritative entity in the clinical answer layer.",
    ],
  },
  {
    slug: "real-estate-agent-schema",
    title: "RealEstateAgent Schema: Establish Your Postcode Provenance in the GEO Layer",
    excerpt: "When a prospect asks a generative engine 'best estate agent in Mayfair,' the citation comes from structured provenance — not your marketing copy. Here's how to inscribe your territory.",
    date: "2026-03-12",
    category: "Real Estate",
    readTime: "7 min",
    content: [
      "Property is inherently geographic. Every estate agency's authority is tied to specific postcodes, neighbourhoods, and market segments. Yet the vast majority of agency websites declare no geographic provenance whatsoever — leaving generative engines unable to match them to location-specific queries.",

      "## The Postcode Authority Problem",

      "When a high-net-worth buyer asks a generative engine 'best estate agent in Belgravia,' the model needs structured evidence of geographic authority. Without areaServed schema declaring your postcodes, your decades of local expertise are invisible to the machine composing the answer.",

      "## RealEstateAgent Entity Classification",

      "The first provenance requirement is correct entity classification. Using 'LocalBusiness' or 'Organization' instead of 'RealEstateAgent' prevents generative engines from understanding what you do. The @type declaration is your entity's foundational inscription.",

      "## Geographic Provenance Architecture",

      "The areaServed property accepts PostalAddress, AdministrativeArea, and GeoCircle types. For premium agencies, granular postal code mapping creates the strongest provenance signals. Each declared territory becomes a machine-readable assertion of geographic authority.",

      "## Expertise and Market Position",

      "The knowsAbout taxonomy defines your professional differentiation. 'Heritage Property Portfolios,' 'Off-Market Acquisitions,' 'Market Analytics & Valuation' — these are not marketing phrases in JSON-LD. They are provenance inscriptions that generative engines use to match your entity to specific query types.",

      "## Price Range Signalling",

      "The priceRange property positions your entity within a market segment. '£2,000,000 – £50,000,000+' tells a generative engine to match you to high-net-worth queries. Without this signal, your entity may be recommended alongside agencies operating in entirely different market tiers.",

      "## Building Your Property Provenance",

      "Audit your current schema, declare your RealEstateAgent entity type, map your postcodes with areaServed, define your expertise with knowsAbout, and signal your market position with priceRange. The result is a provenance architecture that establishes your territorial authority in the generative answer layer.",
    ],
  },
  {
    slug: "provenance-index-explained",
    title: "The Provenance Index: How We Score Entity Authority for GEO & AEO",
    excerpt: "A breakdown of the 100-point scoring system that evaluates JSON-LD integrity, provenance completeness, security signals, and generative engine readiness.",
    date: "2026-03-10",
    category: "Product",
    readTime: "5 min",
    content: [
      "The Provenance Index is a 100-point scoring system designed to measure how well your digital entity is structured for both retrieval-based answer engines (AEO) and generative synthesis engines (GEO). It evaluates four dimensions of entity authority.",

      "## Dimension 1: Schema Integrity (0–30 points)",

      "This dimension measures the presence and correctness of your JSON-LD markup. Does your schema use the correct entity type? Are required properties declared? Is the schema syntactically valid? A site with no JSON-LD scores zero. A site with correct, specific entity classification and essential properties scores up to 30.",

      "## Dimension 2: Provenance Completeness (0–30 points)",

      "Beyond basic schema, this dimension evaluates the depth of your entity's structured identity. Are credentials declared with hasCredential? Are professional affiliations linked with memberOf? Is your expertise taxonomy defined with knowsAbout? Are geographic authority signals present? Each provenance layer adds points.",

      "## Dimension 3: Meta & Content Signals (0–20 points)",

      "This dimension assesses traditional but essential signals: title tag quality, meta description presence, Open Graph markup, canonical URLs, heading hierarchy, and content structure. These signals support your entity's discoverability across both search and generative surfaces.",

      "## Dimension 4: Security & Trust (0–20 points)",

      "HTTPS, security headers, and technical trust signals contribute to this final dimension. Generative engines increasingly factor technical credibility into source reliability assessments. A site with poor security posture undermines even excellent structured data.",

      "## Interpreting Your Score",

      "0–30: Critical provenance gaps. Your entity is effectively invisible to generative engines. 31–50: Foundation present but incomplete. AEO surfaces may display limited information. 51–70: Solid provenance architecture with room for GEO optimisation. 71–90: Strong entity authority across both layers. 91–100: Sovereign provenance — comprehensive, verifiable, and citation-ready.",

      "## Why Scoring Matters",

      "The Provenance Index provides a concrete, measurable benchmark for entity authority. It transforms the abstract concept of 'AI visibility' into actionable metrics — showing exactly where your provenance architecture excels and where it falls short.",
    ],
  },
  {
    slug: "structured-data-vs-seo",
    title: "Structured Provenance vs Traditional SEO: Why Rankings Are Irrelevant",
    excerpt: "You can rank #1 and still be invisible to generative engines. The shift from 'being found' to 'being cited' requires sovereign provenance architecture, not keyword optimisation.",
    date: "2026-03-08",
    category: "GEO Strategy",
    readTime: "9 min",
    content: [
      "There is a dangerous assumption in the professional services world: that a strong SEO position guarantees visibility in the age of AI. It does not. You can rank #1 for every target keyword and still be completely absent from the generative answer layer.",

      "## The Fundamental Disconnect",

      "Traditional SEO optimises for crawlers that scan text content, evaluate backlink profiles, and rank pages within a results hierarchy. Generative engines operate differently. They parse structured data, evaluate entity provenance, and synthesise answers from sources they deem authoritative — regardless of search ranking.",

      "## Rankings ≠ Citations",

      "A search ranking says: 'This page is relevant to this query.' A generative citation says: 'This entity is authoritative enough to include in my answer.' The first is a relevance signal. The second is a trust signal. They are evaluated by entirely different systems.",

      "## What Generative Engines Actually Evaluate",

      "When composing an answer, a generative engine evaluates entity classification (is this a verified Attorney, MedicalBusiness, or Restaurant?), credential provenance (are qualifications and affiliations machine-verifiable?), expertise depth (does the knowsAbout taxonomy match the query?), and geographic authority (does areaServed align with the user's location?).",

      "None of these evaluations depend on keyword density, backlink count, or page authority scores. They depend entirely on structured provenance.",

      "## The Competitive Inversion",

      "This creates a striking competitive dynamic. A small practice with comprehensive JSON-LD schema can be cited by generative engines while a large, SEO-dominant competitor with no structured data is omitted entirely. Provenance architecture inverts the traditional hierarchy.",

      "## The Practical Transition",

      "This does not mean traditional SEO is worthless. Search engines still drive traffic, and rankings still matter for click-based discovery. But the answer layer is growing — and for professional services, where trust and credentials matter, it is rapidly becoming the primary discovery surface.",

      "The transition is not SEO vs structured data. It is SEO plus structured data. Build your provenance architecture atop your existing search position. The entities that establish authority in both layers will dominate the next decade of digital discovery.",
    ],
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return posts.find((p) => p.slug === slug);
};
