const CodeTerminal = () => {
  return (
    <div className="border border-border rounded-lg overflow-hidden shadow-card">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="font-body text-[10px] text-muted-foreground ml-2">clearmark-api.js</span>
      </div>
      <div className="bg-secondary p-6">
        <pre className="font-mono text-xs leading-relaxed">
          <span className="text-blue-400">const</span>{" "}
          <span className="text-green-400">result</span>{" "}
          <span className="text-foreground">=</span>{" "}
          <span className="text-blue-400">await</span>{" "}
          <span className="text-yellow-300">clearmark</span>
          <span className="text-foreground">.</span>
          <span className="text-green-400">verify</span>
          <span className="text-foreground">({"{"}</span>
          {"\n"}
          <span className="text-foreground">{"  "}</span>
          <span className="text-purple-400">url</span>
          <span className="text-foreground">: </span>
          <span className="text-orange-300">"site.com"</span>
          <span className="text-foreground">,</span>
          {"\n"}
          <span className="text-foreground">{"  "}</span>
          <span className="text-purple-400">standard</span>
          <span className="text-foreground">: </span>
          <span className="text-orange-300">"c2pa"</span>
          {"\n"}
          <span className="text-foreground">{"}"})</span>
        </pre>
      </div>
    </div>
  );
};

export default CodeTerminal;
