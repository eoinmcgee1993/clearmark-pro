

# Clearmark v.4 — Total Institutional Transformation

A complete rebrand and UI overhaul from "Folio Renaissance" (gold/parchment/serif) to "Clearmark" (Trust Blue/white/modern institutional minimalism).

---

## Scope: ~25 files, 7 implementation batches

---

## Batch 1: Foundation — Typography + Color System

**Files:** `src/index.css`, `tailwind.config.ts`

- Replace Google Fonts import: `Cormorant Garamond` + `Inter` → `Fraunces` (600/700 weight) + `Plus Jakarta Sans` (400/500)
- Redefine all CSS custom properties:
  - `--background` → `#FFFFFF`, `--foreground` → `#121217`
  - `--primary` → `#0066FF` (Trust Blue), add `--success: #22C55E` (Verified Green)
  - Remove `--gold*`, `--parchment*` vars; replace with `--trust-blue`, `--clearmark-green`
  - Update `--border` to `#E5E7EB`, `--card` to white with subtle gray
  - Vault theme: swap gold accents → Trust Blue
- Update Tailwind config: replace `gold`, `parchment` color tokens; add `trust-blue`, `verified-green`
- Replace utility classes: `.gold-border` → `.cm-border`, `.text-gold` → `.text-trust-blue`, etc.
- Add glassmorphism utility: `backdrop-blur-xl bg-white/70 border border-gray-200`

---

## Batch 2: Global Brand Name + SEO

**Files:** `index.html`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/JsonLd.tsx`, `vite.config.ts`

- `index.html`: Title → "Clearmark — Generative Engine Verification Standard", update all meta tags, JSON-LD Organization/WebSite name → "Clearmark"
- Header: `FOLIO RENAISSANCE` → `CLEARMARK`, "Begin Audit" → "Verify Now", swap gold border styles → Trust Blue
- Footer: Brand name, tagline → "Every answer deserves a source.", remove "Veritas in Registro" Latin
- JsonLd schemas: All `"name": "Folio Renaissance"` → `"Clearmark"`
- PWA manifest in vite.config.ts: update name/short_name

---

## Batch 3: Homepage — Hero + Sections Overhaul

**Files:** `src/components/HeroSection.tsx`, `src/components/AuditResults.tsx`, `src/components/IndustriesSection.tsx`, `src/components/TestimonialsSection.tsx`, `src/components/PricingSection.tsx`

**HeroSection:**
- Centered layout (remove 2-column grid + Renaissance heart image)
- H1: "Every Answer Deserves a Source" (Fraunces serif)
- Subhead: "Verify your Answer Engine Presence. See how AI cites your brand — and where it doesn't."
- Scan input with "Radar Scanning" pulse animation (blue scan-line effect replacing gold spinner)
- Primary metric rename: "Provenance Index" → "AEP Score" (Answer Engine Presence)
- Score label: "Divergence Detected" → "Verification Gap Detected"
- Stats bar: update values to GEO-focused metrics
- Remove `restored-heart.png` import, replace with code terminal preview:
  ```
  clearmark.verify({ url: "site.com", standard: "c2pa" })
  ```

**AuditResults:**
- "Diagnostic Summary" → "Verification Report"
- "The Findings" → "AEP Analysis"
- Animated radial gauge: builds from 0 to score on page load (not static)
- "Provenance Index" → "AEP Score"
- Error cards: glassmorphism styling, Trust Blue accents
- CTA: "SEAL THE MASTER FOLIO ($299)" → "GET FULL VERIFICATION ($299)"

**IndustriesSection:**
- "Inscriptions by Discipline" → "Verification by Industry"
- "Schema Architectures" → "Industry Standards"
- Remove "Provenance" from discipline labels → "Medical Verification", "Legal Verification", etc.

**TestimonialsSection:**
- "The Record Speaks" → "Trusted by Professionals"
- Update testimonial copy: remove "inscription", "folio" language; replace with "verification", "Clearmark"

**PricingSection:**
- "Choose Your Path" → "Choose Your Plan"
- Tier names: "Per Scan" stays, "Standard Inscription" → "Professional Verification", "Monitoring" stays
- CTAs: "SECURE THE MASTER FOLIO" → "GET VERIFIED", "Begin Audit" → "Start Free Scan"
- Remove "Priority Alignment" tag → "Recommended"
- Glassmorphism card styling with 1px gray borders

---

## Batch 4: Authenticated Pages

**Files:** `src/pages/Scan.tsx`, `src/components/scan/ScanInput.tsx`, `src/components/scan/ScanResults.tsx`, `src/components/scan/ScanLoading.tsx`, `src/pages/Auth.tsx`

- Scan page: "Provenance Scanner" → "Clearmark Scanner", "Audit Your Identity" → "Verify Your Presence"
- ScanResults: rename findings terminology, swap gold → Trust Blue accents
- ScanLoading: blue pulse animation instead of gold
- Auth page: update brand references, "Begin Audit" → "Get Verified"

---

## Batch 5: Premium Pages — Vault + Protocol + Report

**Files:** `src/pages/Vault.tsx`, `src/pages/SovereignProtocol.tsx`, `src/pages/DiagnosticReport.tsx`, `src/pages/SampleReport.tsx`

**Vault:**
- "Sovereign Vault" → "Clearmark Vault"
- "FR" monogram → "CM"
- Gold accents → Trust Blue throughout
- "Certificate of Inscription" → "Certificate of Verification" / "Certificate of Provenance"
- "Architect of Folio Renaissance" → "Verified by Clearmark"
- "Scribe's Script" → "Implementation Code"
- "Master Blueprint" → "Verification Blueprint"
- Add "Verified by Clearmark" seal UI with C2PA metadata note (Software Attestation disclaimer)
- Certificate generates with Clearmark branding + cryptographic hash display

**SovereignProtocol:**
- Rename to "Clearmark Protocol" (keep route `/sovereign-protocol`)
- Strip all "Sovereign", "Inscription" language → "Verification", "Implementation"
- Update section content to AIM Framework (Anchor, Instructions, Monitoring)

**DiagnosticReport:**
- "Anatomy of Divergence" → "Verification Report"
- Suggested fixes remain (Resolution Engine); rename header to "Resolution Actions"
- Add "Generate Fix" button styling per finding card

**SampleReport:**
- Update all brand references

---

## Batch 6: Industry Vertical Pages

**Files:** All 6 JsonLd industry pages

- Replace "Folio Renaissance" → "Clearmark" in SEO tags
- "Provenance" → "Verification" / "Presence" throughout copy
- "Sovereign" → remove or replace with "Verified"
- "Inscription" → "Verification"
- Keep AEO as secondary keyword in meta descriptions (per strategic note)

---

## Batch 7: New Components + Polish

**New files:**
- `src/components/ClearmarkBadge.tsx` — "Verified by Clearmark" floating badge preview on homepage
  - Verified Green border, checkmark icon, embed script preview
  - Sticky/floating position visible while scrolling
- `src/components/AEPGauge.tsx` — Reusable animated radial gauge component
  - Animates from 0 to target score on mount
  - Trust Blue stroke, clean typography
- `src/components/ResolutionCard.tsx` — Actionable fix card for Resolution Engine
  - Glassmorphism styling, "Generate Fix" CTA button
- `src/components/CodeTerminal.tsx` — Dark terminal preview showing API usage

**Updated files:**
- `src/pages/Privacy.tsx`, `src/pages/Terms.tsx` — Brand name swap
- `src/data/blogPosts.ts` — Update any brand references
- `src/pages/History.tsx`, `src/pages/Account.tsx` — Brand reference updates

---

## Terminology Map (Complete)

| Old | New |
|-----|-----|
| Folio Renaissance | Clearmark |
| Sovereign Metadata | Verified Metadata |
| Inscription | Verification |
| Master Folio | Full Verification Report |
| Sovereign Vault | Clearmark Vault |
| Scribe's Script | Implementation Code |
| Provenance Index | AEP Score |
| Seal (verb) | Verify |
| Veritas in Registro | (remove) |
| Divergence Detected | Verification Gap |
| Answer Engine Optimisation | Generative Engine Optimization (GEO) |
| AEO | Keep as secondary SEO keyword only |
| FR monogram | CM |

---

## Route Preservation

All existing routes remain unchanged — no "GEO Authority Reset":
- `/scan`, `/vault`, `/sovereign-protocol`, `/diagnostic-report`, `/auth`, `/sample-report`, `/blog`, `/history`, `/account`, all `/json-ld-for-*` routes

---

## Technical Notes

- Hero image `restored-heart.png` will be removed; replaced by CodeTerminal component
- Edge functions are NOT renamed (internal only) — no backend changes needed
- Fraunces + Plus Jakarta Sans loaded via Google Fonts in `index.css`
- Glassmorphism: `backdrop-blur-xl bg-white/70 border border-[#E5E7EB]` utility class
- C2PA Certificate modal includes "Software Attestation" disclaimer per strategic guidance
- AEO kept in meta tags for search capture, GEO used as primary brand term

