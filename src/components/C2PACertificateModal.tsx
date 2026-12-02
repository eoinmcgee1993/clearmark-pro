import { X, FileText, Clock, Info } from "lucide-react";

interface C2PACertificateModalProps {
  open: boolean;
  onClose: () => void;
  findingLabel: string;
  url: string;
}

const C2PACertificateModal = ({ open, onClose, findingLabel, url }: C2PACertificateModalProps) => {
  if (!open) return null;
  const timestamp = new Date().toISOString();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-cc-surface border border-cc-border rounded-lg max-w-lg w-full shadow-elevated animate-fade-in overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-cc-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-cc-foreground">Technical Finding Record</h2>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted">
                Display record only, not a credential
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-cc-muted hover:text-cc-foreground transition-colors p-1" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-3 p-4 bg-cc/50 border border-cc-border rounded-md">
            <FileText className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">Finding</span>
              <span className="font-heading text-sm font-bold text-cc-foreground">{findingLabel}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-cc-muted mt-0.5 shrink-0" />
            <div>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">Record generated</span>
              <span className="font-mono text-xs text-cc-foreground">{timestamp}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-cc-muted mt-0.5 shrink-0" />
            <div>
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cc-muted block mb-1">Scanned URL</span>
              <span className="font-mono text-xs text-cc-foreground break-all">{url}</span>
            </div>
          </div>

          <p className="font-body text-xs text-cc-muted leading-relaxed border-t border-cc-border pt-4">
            This is a display record of a technical scan finding. Clearmark has not generated a C2PA manifest, cryptographic signature, independent attestation, regulatory approval, or legal certification.
          </p>
        </div>
      </div>
    </div>
  );
};

export default C2PACertificateModal;
