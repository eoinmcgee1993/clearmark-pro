import { X, ShieldCheck, FileCode, Clock, Hash } from "lucide-react";

interface C2PACertificateModalProps {
  open: boolean;
  onClose: () => void;
  findingLabel: string;
  url: string;
}

const C2PACertificateModal = ({ open, onClose, findingLabel, url }: C2PACertificateModalProps) => {
  if (!open) return null;

  const timestamp = new Date().toISOString();
  const mockHash = "sha256-" + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-cc-surface border border-cc-border rounded-lg max-w-lg w-full shadow-elevated animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cc-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-cc-foreground">
                Software Attestation
              </h2>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted">
                C2PA Content Credential
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-cc-muted hover:text-cc-foreground transition-colors p-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Finding reference */}
          <div className="flex items-start gap-3 p-4 bg-cc/50 border border-cc-border rounded-md">
            <FileCode className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">
                Attested Finding
              </span>
              <span className="font-heading text-sm font-bold text-cc-foreground">
                {findingLabel}
              </span>
            </div>
          </div>

          {/* Credential details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-cc-muted mt-0.5 shrink-0" />
              <div>
                <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">
                  Attestation Timestamp
                </span>
                <span className="font-mono text-xs text-cc-foreground">
                  {timestamp}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Hash className="w-4 h-4 text-cc-muted mt-0.5 shrink-0" />
              <div>
                <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">
                  Content Hash
                </span>
                <span className="font-mono text-xs text-cc-foreground break-all">
                  {mockHash}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">
                  Issuer
                </span>
                <span className="font-body text-sm text-cc-foreground">
                  Clearmark Verification Engine v4.0
                </span>
              </div>
            </div>
          </div>

          {/* Manifest preview */}
          <div>
            <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-2">
              C2PA Manifest
            </span>
            <pre className="font-mono text-[10px] bg-[#0a0d12] text-cc-foreground/80 border border-cc-border p-4 rounded-md overflow-x-auto whitespace-pre-wrap leading-relaxed">
{`{
  "@context": "https://c2pa.org/manifest/v2",
  "claim_generator": "Clearmark/4.0",
  "title": "${findingLabel}",
  "assertions": [{
    "label": "c2pa.actions",
    "data": {
      "actions": [{
        "action": "c2pa.analyzed",
        "softwareAgent": "Clearmark AEP Engine"
      }]
    }
  }],
  "signature": {
    "alg": "ES256",
    "issuer": "clearmark.com",
    "time": "${timestamp}"
  }
}`}
            </pre>
          </div>

          {/* Disclaimer */}
          <p className="font-body text-[9px] text-cc-muted leading-relaxed border-t border-cc-border pt-4">
            <span className="text-primary font-medium">Software Attestation Disclaimer:</span>{" "}
            This credential attests that the finding was generated by Clearmark's automated verification engine.
            It does not constitute a legal certification. The C2PA manifest is provided for transparency and auditability.
          </p>
        </div>
      </div>
    </div>
  );
};

export default C2PACertificateModal;
