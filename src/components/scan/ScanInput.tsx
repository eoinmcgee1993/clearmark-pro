import { useState } from "react";

interface ScanInputProps {
  onScan: (url: string) => void;
  loading: boolean;
  dark?: boolean;
}

const ScanInput = ({ onScan, loading, dark }: ScanInputProps) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) onScan(url.trim());
  };

  const inputClass = dark
    ? "flex-1 min-w-0 bg-cc-surface border border-cc-border px-5 py-4 font-body text-sm text-cc-foreground placeholder:text-cc-muted focus:outline-none focus:border-primary transition-colors rounded-md"
    : "flex-1 min-w-0 bg-background border border-border px-5 py-4 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors rounded-md";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-12 px-4 sm:px-0">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com"
        required
        className={inputClass}
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-primary-foreground px-8 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated disabled:opacity-60 shrink-0 rounded-md"
      >
        {loading ? "Scanning…" : "Scan"}
      </button>
    </form>
  );
};

export default ScanInput;
