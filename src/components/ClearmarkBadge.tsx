import { CheckCircle } from "lucide-react";

const ClearmarkBadge = () => {
  return (
    <div className="border border-success/30 bg-success/5 rounded-lg p-6 shadow-card max-w-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-success/10 border border-success/30 flex items-center justify-center">
          <CheckCircle className="w-5 h-5 text-success" />
        </div>
        <div>
          <span className="font-heading text-base font-bold text-foreground block">Verified by Clearmark</span>
          <span className="font-body text-[10px] tracking-[0.15em] uppercase text-success">Schema Verified</span>
        </div>
      </div>
      <div className="bg-secondary rounded-md p-3 mt-3">
        <pre className="font-mono text-[10px] text-muted-foreground leading-relaxed">
          <span className="text-blue-400">&lt;script</span>{" "}
          <span className="text-green-400">src</span>
          <span className="text-foreground">=</span>
          <span className="text-orange-300">"clearmark.js"</span>
          <span className="text-blue-400">&gt;&lt;/script&gt;</span>
        </pre>
      </div>
      <p className="font-body text-[10px] text-muted-foreground mt-3">
        Ready to embed · Verified schema badge
      </p>
    </div>
  );
};

export default ClearmarkBadge;
