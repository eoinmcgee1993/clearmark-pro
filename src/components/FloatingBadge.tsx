import { useState } from "react";
import { CheckCircle, X, Copy, Check } from "lucide-react";

const FloatingBadge = () => {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  const embedCode = '<script src="clearmark.js"></script>';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = embedCode;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in" style={{ animationDelay: "1.5s" }}>
      <div className="relative glass-card-dark rounded-lg p-5 max-w-[280px]" style={{ boxShadow: "0 8px 40px -12px hsl(185 100% 55% / 0.15)" }}>
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-success/10 border border-success/30 flex items-center justify-center shrink-0">
            <CheckCircle className="w-4.5 h-4.5 text-success" />
          </div>
          <div>
            <span className="font-heading text-sm font-bold text-foreground block leading-tight">
              Verified by Clearmark
            </span>
            <span className="font-body text-[9px] tracking-[0.15em] uppercase text-success">
              Schema Verified · AEP 97/100
            </span>
          </div>
        </div>

        <div className="relative group">
          <div className="bg-secondary rounded-md p-2.5 pr-8">
            <pre className="font-mono text-[9px] text-muted-foreground leading-relaxed whitespace-pre-wrap">
              <span className="text-blue-400">&lt;script </span>
              <span className="text-green-400">src</span>
              <span className="text-foreground">=</span>
              <span className="text-orange-300">"clearmark.js"</span>
              <span className="text-blue-400">&gt;&lt;/script&gt;</span>
            </pre>
          </div>
          <button
            onClick={handleCopy}
            className="absolute top-1.5 right-1.5 p-1.5 rounded bg-border/30 hover:bg-border/60 transition-colors"
            aria-label="Copy embed code"
          >
            {copied ? (
              <Check className="w-3 h-3 text-success" />
            ) : (
              <Copy className="w-3 h-3 text-muted-foreground" />
            )}
          </button>
        </div>

        <p className="font-body text-[9px] text-muted-foreground mt-2.5 text-center">
          {copied ? "Copied to clipboard!" : "Embed this badge on your verified site"}
        </p>
      </div>
    </div>
  );
};

export default FloatingBadge;
