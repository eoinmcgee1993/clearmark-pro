import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ScanResult {
  score: number;
  url: string;
  findings: Finding[];
  jsonLd: JsonLdResult;
  meta: MetaResult;
  performance: PerformanceResult;
}

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "pass";
}

interface JsonLdResult {
  found: boolean;
  types: string[];
  raw: string[];
  issues: string[];
}

interface MetaResult {
  title: string | null;
  description: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  canonical: string | null;
  robotsMeta: string | null;
}

interface PerformanceResult {
  responseTime: number;
  statusCode: number;
  hasHttps: boolean;
  hasMobileViewport: boolean;
}

function extractJsonLd(html: string): JsonLdResult {
  const result: JsonLdResult = { found: false, types: [], raw: [], issues: [] };
  
  const regex = /<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  
  while ((match = regex.exec(html)) !== null) {
    const content = match[1].trim();
    if (!content) continue;
    
    try {
      const parsed = JSON.parse(content);
      result.found = true;
      result.raw.push(content);
      
      const extractTypes = (obj: any) => {
        if (obj["@type"]) {
          const types = Array.isArray(obj["@type"]) ? obj["@type"] : [obj["@type"]];
          result.types.push(...types);
        }
        if (obj["@graph"] && Array.isArray(obj["@graph"])) {
          obj["@graph"].forEach(extractTypes);
        }
      };
      extractTypes(parsed);
      
      // Check for common issues
      if (!parsed["@context"]) result.issues.push("Missing @context declaration");
      if (!parsed["name"] && !parsed["@graph"]) result.issues.push("Missing 'name' property");
      if (!parsed["url"] && !parsed["@graph"]) result.issues.push("Missing 'url' property");
      if (!parsed["description"] && !parsed["@graph"]) result.issues.push("Missing 'description' property");
      
      // Check for medical/real estate specific fields
      if (parsed["@type"] === "MedicalBusiness" || parsed["@type"] === "Physician") {
        if (!parsed["medicalSpecialty"]) result.issues.push("MedicalBusiness missing 'medicalSpecialty'");
        if (!parsed["hasCredential"]) result.issues.push("Medical entity missing credentials");
      }
      if (parsed["@type"] === "RealEstateAgent") {
        if (!parsed["areaServed"]) result.issues.push("RealEstateAgent missing 'areaServed'");
      }
    } catch {
      result.issues.push("Malformed JSON-LD detected — invalid JSON syntax");
    }
  }
  
  if (!result.found) {
    result.issues.push("No JSON-LD structured data found on page");
  }
  
  return result;
}

function extractMeta(html: string): MetaResult {
  const getMetaContent = (name: string, attr: string = "name"): string | null => {
    const regex = new RegExp(`<meta[^>]*${attr}\\s*=\\s*["']${name}["'][^>]*content\\s*=\\s*["']([^"']*)["']`, "i");
    const altRegex = new RegExp(`<meta[^>]*content\\s*=\\s*["']([^"']*)["'][^>]*${attr}\\s*=\\s*["']${name}["']`, "i");
    const match = html.match(regex) || html.match(altRegex);
    return match ? match[1] : null;
  };
  
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const canonicalMatch = html.match(/<link[^>]*rel\s*=\s*["']canonical["'][^>]*href\s*=\s*["']([^"']*)["']/i);
  
  return {
    title: titleMatch ? titleMatch[1].trim() : null,
    description: getMetaContent("description"),
    ogTitle: getMetaContent("og:title", "property"),
    ogDescription: getMetaContent("og:description", "property"),
    ogImage: getMetaContent("og:image", "property"),
    canonical: canonicalMatch ? canonicalMatch[1] : null,
    robotsMeta: getMetaContent("robots"),
  };
}

function checkMobileViewport(html: string): boolean {
  return /meta[^>]*name\s*=\s*["']viewport["'][^>]*content\s*=\s*["'][^"']*width\s*=\s*device-width/i.test(html);
}

function calculateScore(jsonLd: JsonLdResult, meta: MetaResult, perf: PerformanceResult): number {
  let score = 0;
  const maxScore = 100;
  
  // JSON-LD (40 points)
  if (jsonLd.found) {
    score += 15;
    if (jsonLd.types.length > 0) score += 10;
    if (jsonLd.issues.length === 0) score += 15;
    else score += Math.max(0, 15 - jsonLd.issues.length * 3);
  }
  
  // Meta (30 points)
  if (meta.title) score += 5;
  if (meta.description) score += 5;
  if (meta.ogTitle) score += 5;
  if (meta.ogDescription) score += 5;
  if (meta.ogImage) score += 5;
  if (meta.canonical) score += 5;
  
  // Performance/Technical (30 points)
  if (perf.hasHttps) score += 10;
  if (perf.hasMobileViewport) score += 10;
  if (perf.responseTime < 3000) score += 5;
  if (perf.statusCode === 200) score += 5;
  
  return Math.min(Math.round(score), maxScore);
}

function generateFindings(jsonLd: JsonLdResult, meta: MetaResult, perf: PerformanceResult): Finding[] {
  const findings: Finding[] = [];
  let id = 1;
  
  // JSON-LD findings
  if (!jsonLd.found) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Structural Absence",
      description: "No validated JSON-LD schema is present on this page. Answer engines cannot establish entity identity without structured data.",
      severity: "critical",
    });
  } else {
    if (jsonLd.types.length === 0) {
      findings.push({
        id: String(id++).padStart(2, "0"),
        title: "Type Ambiguity",
        description: "JSON-LD is present but lacks a recognizable @type declaration. The entity cannot be classified by answer engines.",
        severity: "critical",
      });
    } else {
      findings.push({
        id: String(id++).padStart(2, "0"),
        title: "Schema Detected",
        description: `Valid JSON-LD found with type(s): ${jsonLd.types.join(", ")}. Entity classification is possible.`,
        severity: "pass",
      });
    }
    
    for (const issue of jsonLd.issues) {
      findings.push({
        id: String(id++).padStart(2, "0"),
        title: "Schema Deficiency",
        description: issue,
        severity: "warning",
      });
    }
  }
  
  // Meta findings
  if (!meta.title) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Identity Void",
      description: "No <title> tag found. This is the primary signal answer engines use to identify the page.",
      severity: "critical",
    });
  }
  
  if (!meta.description) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Narrative Absence",
      description: "No meta description found. Answer engines have no textual summary to reference.",
      severity: "warning",
    });
  }
  
  if (!meta.ogTitle && !meta.ogImage) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Social Graph Void",
      description: "No Open Graph metadata detected. The entity has no visual presence in shared contexts.",
      severity: "warning",
    });
  }
  
  if (!meta.canonical) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Canonical Drift",
      description: "No canonical URL declared. Duplicate content signals may fragment authority across multiple URLs.",
      severity: "warning",
    });
  }
  
  // Technical findings
  if (!perf.hasHttps) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Security Breach",
      description: "The site is not served over HTTPS. Modern answer engines deprioritise insecure origins.",
      severity: "critical",
    });
  }
  
  if (!perf.hasMobileViewport) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Viewport Absence",
      description: "No mobile viewport meta tag detected. Mobile-first indexing requires responsive configuration.",
      severity: "warning",
    });
  }
  
  if (perf.responseTime > 5000) {
    findings.push({
      id: String(id++).padStart(2, "0"),
      title: "Latency Detected",
      description: `Server response time of ${(perf.responseTime / 1000).toFixed(1)}s exceeds acceptable thresholds for answer engine crawlers.`,
      severity: "warning",
    });
  }
  
  // Sort: critical first, then warning, then pass
  const order = { critical: 0, warning: 1, pass: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity]);
  
  return findings;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url } = await req.json();
    
    if (!url) {
      return new Response(
        JSON.stringify({ error: "URL is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Normalize URL
    let targetUrl = url.trim();
    if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
      targetUrl = `https://${targetUrl}`;
    }
    
    console.log("[SCAN-URL] Scanning:", targetUrl);

    // Check for cached paid result
    const authHeader = req.headers.get("Authorization");
    if (authHeader) {
      try {
        const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
        const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY")!;
        const sbClient = createClient(supabaseUrl, supabaseKey, {
          global: { headers: { Authorization: authHeader } },
        });
        const { data: { user } } = await sbClient.auth.getUser();
        if (user) {
          const { data: cached } = await sbClient
            .from("scan_history")
            .select("*")
            .eq("user_id", user.id)
            .eq("url", targetUrl)
            .eq("paid", true)
            .order("created_at", { ascending: false })
            .limit(1)
            .single();
          
          if (cached) {
            console.log("[SCAN-URL] Returning cached paid result for:", targetUrl);
            return new Response(JSON.stringify({
              score: cached.score,
              url: cached.url,
              scanId: cached.id,
              findings: cached.findings,
              jsonLd: cached.json_ld,
              meta: cached.meta,
              performance: cached.performance,
              cached: true,
            }), {
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
          }
        }
      } catch (cacheErr) {
        console.error("[SCAN-URL] Cache lookup failed:", cacheErr);
      }
    }
    
    const startTime = Date.now();
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "FolioRenaissance/1.0 (Schema Auditor)",
        "Accept": "text/html,application/xhtml+xml",
      },
      redirect: "follow",
    });
    const responseTime = Date.now() - startTime;
    
    const html = await response.text();
    
    console.log("[SCAN-URL] Fetched in", responseTime, "ms, status:", response.status);
    
    const jsonLd = extractJsonLd(html);
    const meta = extractMeta(html);
    const perf: PerformanceResult = {
      responseTime,
      statusCode: response.status,
      hasHttps: targetUrl.startsWith("https://"),
      hasMobileViewport: checkMobileViewport(html),
    };
    
    const score = calculateScore(jsonLd, meta, perf);
    const findings = generateFindings(jsonLd, meta, perf);
    
    console.log("[SCAN-URL] Score:", score, "Findings:", findings.length);
    
    const result: ScanResult = {
      score,
      url: targetUrl,
      findings,
      jsonLd: { ...jsonLd, raw: jsonLd.raw.map(r => r.substring(0, 500)) },
      meta,
      performance: perf,
    };
    
    // Save to scan_history if user is authenticated
    let scanId: string | null = null;
    const saveAuthHeader = req.headers.get("Authorization");
    if (saveAuthHeader) {
      try {
        const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
        const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY")!;
        const supabase = createClient(supabaseUrl, supabaseKey, {
          global: { headers: { Authorization: saveAuthHeader } },
        });
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: insertData } = await supabase.from("scan_history").insert({
            user_id: user.id,
            url: targetUrl,
            score,
            findings,
            json_ld: result.jsonLd,
            meta,
            performance: perf,
          }).select("id").single();
          if (insertData) scanId = insertData.id;
        }
      } catch (saveErr) {
        console.error("[SCAN-URL] Failed to save history:", saveErr);
      }
    }

    return new Response(JSON.stringify({ ...result, scanId }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("[SCAN-URL] Error:", error);
    const message = error instanceof Error ? error.message : "Scan failed";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
