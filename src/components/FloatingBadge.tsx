import { useState } from "react";
import { CheckCircle, X } from "lucide-react";

const FloatingBadge = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in" style={{ animationDelay: "1.5s" }}>
      <div className="relative border border-success/30 bg-background/95 backdrop-blur-xl rounded-lg p-5 shadow-elevated max-w-[280px]">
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

        <div className="bg-foreground rounded-md p-2.5">
          <pre className="font-mono text-[9px] text-muted-foreground/60 leading-relaxed whitespace-pre-wrap">
            <span className="text-blue-400">&lt;script </span>
            <span className="text-green-400">src</span>
            <span className="text-white">=</span>
            <span className="text-orange-300">"clearmark.js"</span>
            <span className="text-blue-400">&gt;&lt;/script&gt;</span>
          </pre>
        </div>

        <p className="font-body text-[9px] text-muted-foreground mt-2.5 text-center">
          Embed this badge on your verified site
        </p>
      </div>
    </div>
  );
};

export default FloatingBadge;
