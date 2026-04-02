

# Clearmark v.4 — Visual Authority & Tactile Depth Upgrade

Addressing the identified "soul gap": Neon Cyan scoring in Command Center, tactile glassmorphism depth on all cards, enhanced radar sweep animation, and layout refinement to harmonize Fraunces with the institutional grid.

---

## Changes

### 1. Neon Cyan AEP Score in Command Center

**Files:** `src/index.css`, `tailwind.config.ts`, `src/components/AEPGauge.tsx`

- Add CSS variable `--cc-cyan: 185 100% 55%` (Neon Cyan `#00E5FF`) to `:root`
- Add `cc-cyan` to Tailwind color map
- In `AEPGauge`, when rendered in dark context (new `dark` prop), use `stroke-[hsl(185,100%,55%)]` for the score arc and cyan text color for the score number — giving it a high-tech glow
- Apply matching cyan glow `drop-shadow` to the score circle in dark mode

### 2. Tactile Glassmorphism on All Cards

**Files:** `src/index.css`, `src/components/AuditResults.tsx`, `src/components/scan/ScanResults.tsx`, `src/pages/DiagnosticReport.tsx`

- Add utility class `.glass-card-dark` with `backdrop-blur-xl bg-[hsl(var(--cc-surface))]/80 border border-[hsl(var(--cc-border))]` and subtle inner shadow
- Replace all Command Center card classes (`border-cc-border bg-cc-surface`) with the new `glass-card-dark` class
- On light-mode cards (AuditResults on homepage), ensure `glass-card` class is applied with `backdrop-blur-xl bg-white/70`
- Add `shadow-[0_0_30px_hsl(var(--cc-cyan)/0.05)]` subtle glow to dark cards

### 3. Enhanced Radar Pulse on Hero Scanner

**Files:** `src/index.css`, `tailwind.config.ts`, `src/components/HeroSection.tsx`

- Replace the simple `animate-radar-pulse` with a multi-ring radar sweep:
  - Add keyframes `radar-sweep` that scales outward while fading, with a cyan-tinted border
  - Render 2-3 concentric pulse rings with staggered delays around the input field when scanning
- Add a subtle horizontal scan-line animation inside the input during active scan

### 4. Layout Harmony — Editorial Grid

**Files:** `src/components/HeroSection.tsx`, `src/components/AuditResults.tsx`

- Increase hero `max-w-3xl` to `max-w-4xl` with wider breathing room
- Add a thin horizontal rule (`border-t border-border`) between hero text and the scan input to create editorial separation
- On finding cards, add left border accent: `border-l-2 border-l-primary` on critical findings, `border-l-primary/40` on warnings — this creates visual hierarchy without clashing with the serif headings
- Increase card internal padding and add `backdrop-blur-xl` to every card

### 5. Command Center Score Glow Effect

**Files:** `src/pages/DiagnosticReport.tsx`, `src/components/scan/ScanResults.tsx`, `src/components/scan/ScanLoading.tsx`

- Add CSS glow filter to the AEP score SVG circle in dark mode: `filter: drop-shadow(0 0 12px hsl(185 100% 55% / 0.4))`
- Score number text uses Neon Cyan color in Command Center screens
- Loading spinner also uses Neon Cyan stroke in dark mode

### 6. Auto-Apply Teaser (UI only)

**Files:** `src/pages/DiagnosticReport.tsx`

- Below each Resolution Action code snippet, add a disabled "Auto-Apply" button with a "Coming Soon" badge
- Style: `border border-cc-cyan/30 text-cc-cyan/50 cursor-not-allowed` with a small lock icon
- This signals the feature pipeline without requiring backend work

---

## Technical Notes

- Neon Cyan (`#00E5FF` / `hsl(185 100% 55%)`) is used exclusively in dark Command Center contexts — light pages retain Trust Blue
- No backend/edge function changes required
- `AEPGauge` receives a new optional `dark` prop to switch between Trust Blue (light) and Neon Cyan (dark) rendering
- All glassmorphism cards use `backdrop-blur-xl` for frosted depth

