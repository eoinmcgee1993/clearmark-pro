import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

interface JsonLdProps {
  data: Record<string, any>;
}

const JsonLd = ({ data }: JsonLdProps) => {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
};

export default JsonLd;

// Page-specific SEO wrapper
interface PageSeoProps {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

export const PageSeo = ({ title, description, canonical, jsonLd }: PageSeoProps) => {
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  );
};

export const createBlogPostingSchema = (post: {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  readTime: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": post.title,
  "description": post.excerpt,
  "datePublished": post.date,
  "author": { "@type": "Organization", "name": "Folio Renaissance" },
  "publisher": { "@type": "Organization", "name": "Folio Renaissance" },
  "url": `https://folio-renaissance-canvas.lovable.app/blog/${post.slug}`,
  "mainEntityOfPage": `https://folio-renaissance-canvas.lovable.app/blog/${post.slug}`,
  "timeRequired": `PT${parseInt(post.readTime)}M`,
});

export const medicalPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "JSON-LD for Medical Practices",
  "description": "Complete guide to MedicalBusiness JSON-LD schema architecture for clinical practices seeking answer engine visibility.",
  "url": "https://folio-renaissance-canvas.lovable.app/json-ld-for-medical-practices",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const realEstatePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "JSON-LD for Real Estate Agents",
  "description": "Complete guide to RealEstateAgent JSON-LD schema for property agencies seeking answer engine visibility.",
  "url": "https://folio-renaissance-canvas.lovable.app/json-ld-for-real-estate",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const dentistPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "JSON-LD for Dentists",
  "description": "Complete guide to Dentist and DentalClinic JSON-LD schema for dental practices seeking answer engine visibility.",
  "url": "https://folio-renaissance-canvas.lovable.app/json-ld-for-dentists",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const lawyerPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "JSON-LD for Lawyers",
  "description": "Complete guide to Attorney and LegalService JSON-LD schema for law firms seeking answer engine visibility.",
  "url": "https://folio-renaissance-canvas.lovable.app/json-ld-for-lawyers",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const restaurantPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "JSON-LD for Restaurants",
  "description": "Complete guide to Restaurant JSON-LD schema for food establishments seeking answer engine visibility.",
  "url": "https://folio-renaissance-canvas.lovable.app/json-ld-for-restaurants",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const sovereignProtocolPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "The Sovereign Protocol — Owner's Manual",
  "description": "An Owner's Manual for the Inscribed. Understand your Master Folio, activate your Inscription, and maintain sovereign digital authority across answer engines.",
  "url": "https://folio-renaissance-canvas.lovable.app/sovereign-protocol",
  "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
};

export const sovereignProtocolArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "The Sovereign Protocol: An Owner's Manual for the Inscribed",
  "description": "A strategic framework for transitioning from traditional SEO to Canonical Discovery through JSON-LD schema architecture and answer engine provenance.",
  "author": { "@type": "Organization", "name": "Folio Renaissance" },
  "publisher": { "@type": "Organization", "name": "Folio Renaissance" },
  "url": "https://folio-renaissance-canvas.lovable.app/sovereign-protocol",
  "mainEntityOfPage": "https://folio-renaissance-canvas.lovable.app/sovereign-protocol",
};
