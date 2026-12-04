import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import Stripe from "https://esm.sh/stripe@18.5.0";


const MAX_HTML_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const SUBSCRIPTION_PRICE_ID = "price_1TDzgxF1FdEsYK5EHdJYAeN4";
const subscriptionCache = new Map<string, { active: boolean; expiresAt: number }>();

function isPrivateIPv4(value: string): boolean {
  const parts = value.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true;
  const [a, b, c] = parts;
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 192 && b === 0 && (c === 0 || c === 2)) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113)
  );
}

function isPrivateIPv6(value: string): boolean {
  const ip = value.toLowerCase().replace(/^\[|\]$/g, "").split("%")[0];
  if (ip === "::" || ip === "::1" || ip.startsWith("::ffff:")) return true;
  return ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80") ||
    ip.startsWith("ff") || ip.startsWith("2001:db8");
}

function isIpLiteral(host: string): boolean {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.includes(":");
}

async function resolvePublicHost(host: string): Promise<void> {
  const normalized = host.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (
    !normalized ||
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".local") ||
    normalized.endsWith(".internal") ||
    normalized.endsWith(".test") ||
    normalized === "metadata" ||
    normalized === "metadata.google.internal" ||
    normalized === "host.docker.internal"
  ) {
    throw new Error("Private or local hostnames are not allowed.");
  }

  if (isIpLiteral(normalized)) {
    if (normalized.includes(":") ? isPrivateIPv6(normalized) : isPrivateIPv4(normalized)) {
      throw new Error("Private or reserved IP addresses are not allowed.");
    }
    return;
  }

  const [aResponse, aaaaResponse] = await Promise.all([
    fetch("https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(normalized) + "&type=A", {
      headers: { accept: "application/dns-json" },
      signal: AbortSignal.timeout(5000),
    }),
    fetch("https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(normalized) + "&type=AAAA", {
      headers: { accept: "application/dns-json" },
      signal: AbortSignal.timeout(5000),
    }),
  ]);

  if (!aResponse.ok || !aaaaResponse.ok) throw new Error("Could not validate target host.");
  const [aData, aaaaData] = await Promise.all([aResponse.json(), aaaaResponse.json()]);
  const addresses = [
    ...(aData.Answer ?? []).filter((entry: { type: number }) => entry.type === 1).map((entry: { data: string }) => entry.data),
    ...(aaaaData.Answer ?? []).filter((entry: { type: number }) => entry.type === 28).map((entry: { data: string }) => entry.data),
  ];
  if (!addresses.length) throw new Error("Target host did not resolve to a public address.");
  if (addresses.some((ip: string) => ip.includes(":") ? isPrivateIPv6(ip) : isPrivateIPv4(ip))) {
    throw new Error("Target host resolves to a private or reserved address.");
  }
}

async function validatePublicUrl(value: string): Promise<URL> {
  const url = new URL(value);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only HTTP and HTTPS websites can be scanned.");
  }
  if (url.username || url.password) throw new Error("URLs containing credentials are not allowed.");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new Error("Only standard web ports are allowed.");
  }
  await resolvePublicHost(url.hostname);
  return url;
}

async function readHtmlLimited(response: Response): Promise<string> {
  const contentLength = Number(response.headers.get("content-length") ?? "0");
  if (contentLength > MAX_HTML_BYTES) throw new Error("The target page is too large to scan.");
  if (!response.body) throw new Error("The target page returned an empty response.");

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > MAX_HTML_BYTES) {
      await reader.cancel();
      throw new Error("The target page is too large to scan.");
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return new TextDecoder().decode(bytes);
}

async function fetchPublicHtml(startUrl: string): Promise<{ html: string; finalUrl: string; status: number }> {
  let currentUrl = startUrl;
  for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects++) {
    const parsed = await validatePublicUrl(currentUrl);
    const response = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "manual",
      headers: {
        "User-Agent": "ClearmarkTechnicalScanner/1.0",
        "Accept": "text/html,application/xhtml+xml;q=0.9",
      },
      signal: AbortSignal.timeout(10000),
    });

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get("location");
      await response.body?.cancel();
      if (!location || redirects === MAX_REDIRECTS) throw new Error("The target page redirected too many times.");
      currentUrl = new URL(location, parsed).toString();
      continue;
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!/text\/html|application\/xhtml\+xml/i.test(contentType)) {
      await response.body?.cancel();
      throw new Error("The target URL did not return an HTML page.");
    }
    return { html: await readHtmlLimited(response), finalUrl: parsed.toString(), status: response.status };
  }
  throw new Error("The target page redirected too many times.");
}

async function hasActiveSubscription(email: string): Promise<boolean> {
  if (!email) return false;
  const cached = subscriptionCache.get(email);
  if (cached && cached.expiresAt > Date.now()) return cached.active;

  const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
  if (!stripeKey) return false;
  const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
  const customers = await stripe.customers.list({ email, limit: 1 });
  const customerId = customers.data[0]?.id;
  if (!customerId) {
    subscriptionCache.set(email, { active: false, expiresAt: Date.now() + 5 * 60 * 1000 });
    return false;
  }

  const subscriptions = await stripe.subscriptions.list({ customer: customerId, status: "active", limit: 10 });
  const active = subscriptions.data.some((subscription) =>
    subscription.items.data.some((item) => item.price.id === SUBSCRIPTION_PRICE_ID)
  );
  subscriptionCache.set(email, { active, expiresAt: Date.now() + 5 * 60 * 1000 });
  return active;
}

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
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) {
      return new Response(JSON.stringify({ error: "Sign in to run a scan." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return new Response(JSON.stringify({ error: "Scanner is not configured." }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: "Bearer " + token } },
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser(token);
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Sign in to run a scan." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const rawBody = await req.text();
    if (rawBody.length > 2048) {
      return new Response(JSON.stringify({ error: "Request is too large." }), {
        status: 413,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const body = JSON.parse(rawBody);
    const inputUrl = String(body.url ?? "").trim();
    if (!inputUrl || inputUrl.length > 500) {
      return new Response(JSON.stringify({ error: "Enter a valid website URL." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const normalizedUrl = /^https?:\/\//i.test(inputUrl) ? inputUrl : "https://" + inputUrl;
    const parsedInput = await validatePublicUrl(normalizedUrl);
    const targetUrl = parsedInput.toString();
    const supabaseAdmin = createClient(supabaseUrl, serviceKey);

    const { data: cachedScan } = await supabaseAdmin
      .from("scan_history")
      .select("id, url, score, findings, meta, json_ld, response_time, status_code, created_at")
      .eq("user_id", user.id)
      .eq("url", targetUrl)
      .eq("paid", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (cachedScan) {
      return new Response(JSON.stringify({
        url: cachedScan.url,
        score: cachedScan.score,
        findings: cachedScan.findings,
        meta: cachedScan.meta,
        jsonLd: cachedScan.json_ld,
        responseTime: cachedScan.response_time,
        statusCode: cachedScan.status_code,
        scanId: cachedScan.id,
        cached: true,
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const isSubscribed = await hasActiveSubscription(user.email ?? "").catch(() => false);
    const hourlyLimit = isSubscribed ? 100 : 10;
    const dailyLimit = isSubscribed ? 500 : 30;
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const [{ count: hourlyCount, error: hourlyError }, { count: dailyCount, error: dailyError }] = await Promise.all([
      supabaseAdmin.from("scan_history").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", hourAgo),
      supabaseAdmin.from("scan_history").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", dayAgo),
    ]);
    if (hourlyError || dailyError) {
      return new Response(JSON.stringify({ error: "Could not check scan limits. Please try again." }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if ((hourlyCount ?? 0) >= hourlyLimit || (dailyCount ?? 0) >= dailyLimit) {
      return new Response(JSON.stringify({ error: "Scan limit reached for this account. Try again later." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json", "Retry-After": "3600" },
      });
    }

    const startTime = Date.now();
    const fetched = await fetchPublicHtml(targetUrl);
    const responseTime = Date.now() - startTime;
    const meta = extractMeta(fetched.html);
    const jsonLd = extractJsonLd(fetched.html);
    const findings = generateFindings(meta, jsonLd, fetched.status, responseTime, fetched.finalUrl.startsWith("https:"));
    const score = calculateScore(findings);

    const result = {
      url: targetUrl,
      resolvedUrl: fetched.finalUrl,
      score,
      findings,
      meta,
      jsonLd,
      responseTime,
      statusCode: fetched.status,
      scannedAt: new Date().toISOString(),
    };

    const { data: savedScan, error: saveError } = await supabaseAdmin
      .from("scan_history")
      .insert({
        user_id: user.id,
        url: targetUrl,
        score,
        findings,
        meta,
        json_ld: jsonLd,
        response_time: responseTime,
        status_code: fetched.status,
        paid: false,
      })
      .select("id")
      .single();

    if (saveError || !savedScan) {
      console.error("Failed to save scan history:", saveError?.message ?? "No row returned");
      return new Response(JSON.stringify({ error: "The scan completed but could not be saved. Please try again." }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ...result, scanId: savedScan.id, cached: false }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Scan failed.";
    const status = /private|local host|reserved|redirected|standard web ports|credentials|HTTP and HTTPS/i.test(message) ? 400 : 502;
    return new Response(JSON.stringify({ error: message }), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
