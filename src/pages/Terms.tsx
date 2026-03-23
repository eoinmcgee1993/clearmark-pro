import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo } from "@/components/JsonLd";

const BASE_URL = "https://folio-renaissance-canvas.lovable.app";

const Terms = () => (
  <>
    <PageSeo
      title="Terms of Service | Folio Renaissance"
      description="Review the terms governing your use of Folio Renaissance provenance scanning, schema certification, and subscription services."
      canonical={`${BASE_URL}/terms`}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Terms of Service",
        "description": "Folio Renaissance terms of service covering usage, payments, intellectual property, and liability.",
        "url": `${BASE_URL}/terms`,
        "isPartOf": { "@type": "WebSite", "name": "Folio Renaissance" },
      }}
    />
  <div className="min-h-screen bg-background">
    <Header />
    <section className="pt-32 pb-16 px-8">
      <div className="container mx-auto max-w-3xl">
        <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
          Legal
        </span>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
          Terms of <span className="text-gold italic">Service</span>
        </h1>

        <div className="space-y-8 font-body text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">1. Acceptance of Terms</h2>
            <p>By accessing or using Folio Renaissance, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">2. Services</h2>
            <p>Folio Renaissance provides digital provenance scanning, JSON-LD schema analysis, and related certification services. Results are provided for informational purposes and should be reviewed by qualified professionals before implementation.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">3. Accounts</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate information when creating an account.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">4. Payments & Refunds</h2>
            <p>All payments are processed securely through Stripe. One-time scan unlocks and Master Folio purchases are non-refundable once the service has been delivered. Subscription cancellations take effect at the end of the current billing period.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">5. Intellectual Property</h2>
            <p>All content, branding, and technology comprising Folio Renaissance are the property of Folio Renaissance. Scan results generated for your URLs remain your property.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">6. Limitation of Liability</h2>
            <p>Folio Renaissance is provided "as is" without warranties of any kind. We shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">7. Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the updated terms.</p>
          </div>

          <p className="text-[11px] text-muted-foreground italic pt-4 border-t border-border">
            Last updated: March 2026
          </p>
        </div>
      </div>
    </section>
    <Footer />
  </div>
  </>
);

export default Terms;
