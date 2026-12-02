import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const nicheLabels: Record<string, string> = {
  clinic: "medical practice",
  aesthetic: "health and beauty business",
  estate: "real estate agency",
};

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
    const body = await req.json();
    const brandName = String(body.brandName ?? "").trim().slice(0, 120);
    const brandDescription = String(body.brandDescription ?? "").trim().slice(0, 700);
    const niche = String(body.niche ?? "").trim();
    const brandUrlInput = String(body.brandUrl ?? "").trim().slice(0, 500);

    if (!brandName) {
      return new Response(JSON.stringify({ error: "Enter the official business name." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let brandUrl = "";
    if (brandUrlInput) {
      const candidate = /^https?:\/\//i.test(brandUrlInput) ? brandUrlInput : "https://" + brandUrlInput;
      const parsed = new URL(candidate);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        throw new Error("Use a valid HTTP or HTTPS website URL.");
      }
      brandUrl = parsed.toString().replace(/\/$/, "");
    }

    const category = nicheLabels[niche] ?? "business";
    const narrative = brandDescription
      ? brandName + " is a " + category + ". " + brandDescription
      : brandName + " is a " + category + ". Add a current, factual description of its services, location and relevant qualifications before publishing this profile.";

    return new Response(JSON.stringify({
      narrative,
      review_note: "This summary uses only information you supplied. Check every statement before publishing.",
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Unable to generate a business summary from those details." }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
