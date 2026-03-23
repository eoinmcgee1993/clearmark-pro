import { useEffect } from "react";

interface JsonLdProps {
  data: Record<string, any>;
}

const JsonLd = ({ data }: JsonLdProps) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [data]);

  return null;
};

export default JsonLd;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Folio Renaissance",
  "url": "https://folio-renaissance-canvas.lovable.app",
  "description": "JSON-LD schema auditor and answer engine visibility platform for elite medical practices and real estate agencies.",
  "foundingDate": "2026",
  "knowsAbout": [
    "JSON-LD Structured Data",
    "Answer Engine Optimisation",
    "Schema.org Architecture",
    "Medical Practice SEO",
    "Real Estate Agent SEO"
  ],
  "sameAs": [],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Folio Renaissance",
  "url": "https://folio-renaissance-canvas.lovable.app",
  "description": "Audit your JSON-LD structured data, answer engine visibility, and digital provenance.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://folio-renaissance-canvas.lovable.app/scan?url={search_term_string}",
    "query-input": "required name=search_term_string",
  },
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
