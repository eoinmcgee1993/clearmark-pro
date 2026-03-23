import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo } from "@/components/JsonLd";

const BASE_URL = "https://folio-renaissance-canvas.lovable.app";

const Privacy = () => (
  <>
    <PageSeo
      title="Privacy Policy | Folio Renaissance"
      description="Learn how Folio Renaissance collects, uses, and protects your personal information when using our provenance scanning and schema certification services."
      canonical={`${BASE_URL}/privacy`}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Privacy Policy",
        "description": "Folio Renaissance privacy policy covering data collection, usage, storage, and your rights.",
        "url": `${BASE_URL}/privacy`,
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
          Privacy <span className="text-gold italic">Policy</span>
        </h1>

        <div className="space-y-8 font-body text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">1. Information We Collect</h2>
            <p>We collect information you provide directly, such as your email address when creating an account, and URLs you submit for scanning. We also collect standard usage data including browser type, IP address, and pages visited.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">2. How We Use Your Information</h2>
            <p>Your information is used to provide and improve our provenance scanning services, process payments, send service-related communications, and maintain the security of your account.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">3. Data Storage & Security</h2>
            <p>We employ industry-standard security measures to protect your data. Scan results and account information are stored securely and are only accessible to you and authorized personnel.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">4. Third-Party Services</h2>
            <p>We use Stripe for payment processing. Your payment information is handled directly by Stripe and is subject to their privacy policy. We do not store your full payment details on our servers.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">5. Your Rights</h2>
            <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us. You may also close your account, which will remove your stored scan history.</p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">6. Contact</h2>
            <p>For privacy-related inquiries, please reach out to us through our support channels.</p>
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

export default Privacy;
