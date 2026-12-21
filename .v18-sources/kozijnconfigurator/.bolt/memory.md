# Project memory

## Product intent & audience

- Showcase- en leadgeneratie-platform **KozijnConfigurator** voor kunststof en aluminium kozijnen, hefschuifpuien, openslaande tuindeuren en voordeuren inclusief vakkundige inmeting en montage in Nederland.
- Doel: hoog-converterende interactieve 2.5D visuele productconfigurator in de Hero op desktop en mobiel, gekoppeld aan de bestaande Webdash Cloudflare Worker lead-router, WhatsApp-bevestiging en telefoonknoppen.
- Twee visuele configurator-flows:
  1. **Flow A — Raamkozijnen samenstellen** (op `/configurator/kozijn-bg-rood.webp` en `/configurator/kozijn-bg-donker.webp`): aantal/situatie → raammodel & vakindeling → materiaal & HVL/verstek hoekverbinding → buitenkleur & structuur → HR++/HR+++ isolatieglas & afstandhouder → comfortopties (ventilatierooster, inzethor, rolluik, kruisroeden, binnenafwerking) → overzicht, termijn & V17 contact.
  2. **Flow B — Schuifpui & Deuren samenstellen** (op `/configurator/pui-bg-rood.webp` en `/configurator/pui-bg-donker.webp` met vaste terrasvloerlijn op `y = 365` in `viewBox="0 0 800 450"`): producttype (hefschuifpui, openslaande tuindeuren, voordeur, achterdeur) → breedte & zijlichten/bovenlicht → materiaal & RAL-kleur → gelaagd veiligheidsglas (HR++/Triple) → pui-/deur-opties (vlakke dorpel, plissé hordeur, SKG*** beslag, kruisroeden, borstwering/geveldoorbraak) → overzicht, termijn & V17 contact.
  3. **Snel-kaart**: complete woning (6+ kozijnen) of direct gratis inmeetafspraak.

## Technical guardrails

- Stack: Astro v5 + Tailwind CSS v4 (`@tailwindcss/vite`), pure Vanilla JS & parametrische 2.5D SVG over `16:9` WebP gevel-ondergronden in `public/configurator/`.
- Prijzen worden volledig geregeld via `company.showConfiguratorPrices` in `src/lib/data.ts` (standaard `false` voor B2B-demo's, volledig werkende bandbreedteberekening wanneer `true`).
- Behoud de Webdash webhook payload (`portal_url`, `address`, `straat`, `fax_number` honeypot, Canvas foto-compressie, 3-bloks progressive disclosure en directe WhatsApp samenvatting op het bedanktscherm).
