# ElektraConfigurator — projectgeheugen

## Product & doel
- Leadgen-site (Astro v5 + Tailwind v4, volledig statisch) voor NEN 1010 groepenkasten (1-fase & 3-fase), meterkast-uitbreidingen en slimme EV-laadpalen in Nederland.
- Kern: interactieve 2.5D visuele configurator in de hero (desktop + mobiel), gekoppeld aan Webdash Cloudflare Worker lead-router, WhatsApp-bevestiging en belknoppen.

## Configurator-flows (LeadForm.astro)
### Flow A — Groepenkast: 6 stappen, 100% puur technisch & merkneutraal
- Stappen: `0` → `gk_1` (huidige situatie) → `gk_2` (aansluiting; bepaalt `fase: '3F' | '1F3F' | '1F'`) → `gk_3` (aantal groepen; bepaalt `groepenCount` + `als`) → `gk_4` (grootverbruikers, multi-select) → `gk_5` (beveiliging & montage-opties, multi-select, `data-final="groepenkast"` + `data-gk-standaard`) → `contact`.
- Voortgang: gk_1=16%, gk_2=32%, gk_3=48%, gk_4=64%, gk_5=78%, contact=86% → 92% (blok 2 open) → 97% (blok 3 open). Labels "Stap N van 6".
- Terug-pad: `['0', 'gk_1', 'gk_2', 'gk_3', 'gk_4', 'gk_5', 'contact']`; `lastConfigStep = 'gk_5'`. Er is géén gk_6/merk-stap meer.
- Frontmatter-lijsten: uitsluitend `gkSituaties`, `gkAansluitingen`, `gkGroepen`, `gkZwaar`, `gkExtras`. Lijst `gkMerken` is verwijderd.
- `gk`-state: 8 velden — `situatie, aansluiting, fase, groepen, groepenCount, als, zwaar, extras` (geen merk/merkCode/wandBg).
- Vaste kaststijl `GK_MERK_NEUTRAL = { shell: '#F4F6F8', frame: '#CBD5E1', accent: '#1E40AF' }`; vaste backplate `/configurator/meterkast-bg-hout.webp` in `buildGroepenkastSVG()`.
- SVG: KEMA-KEUR-label op kast 0 (witte pill 68×15, tekst in `#1E40AF`); DIN-rail onderzijde effen `#1E293B`; live badge `${fase} • ${groepenCount} gr. • ${als}× 30mA ALS${+N zwaar}`; linksonder `NEN 1010 • groepen-Range • fase-omschrijving`; géén merkbalken meer.
- Studio-onderbalk: `[data-studio-gk-bar]` met `data-studio-gk-spec` (bv. `3-Fase (400V) • 8 groepen • 2× 30mA ALS • +1 grootverbruiker`) + emerald badge `✓ KEMA-KEUR • NEN 1010 & Zegelrecht`; alleen zichtbaar bij `isGk`. `[data-studio-lp-bar]`/`[data-studio-lp-toggle]` uitsluitend bij laadpaal.
- Webdash-vragen: vraag1 = `Situatie & Aansluiting`, vraag2 = `Groepen & Grootverbruikers`, vraag3 = `Beveiliging & Montage-opties` (fallbacks: `Standaard huishouden` / `Standaard NEN 1010 basisuitvoering`).
- Stap 0-subtitel groepenkast-tile: `1- & 3-Fase • Kookgroep • NEN 1010`.

### Flow B — Laadpaal (onaangetast laten)
- `lp_1` (optie incl. zakelijk/lease & eigen paal) → `lp_2` (montage/kabeltype/kleur) → `lp_3` (kabellengte & graafwerk) → `lp_4` (meterkast + Dynamic Load Balancing, `data-final="laadpaal"`) → `contact`.
- `lp`-state: `optie, montage, kabeltype, kleur, afstand, meters, meterkast, extra, gevelBg`; vaste oprit-vloerlijn `yFloor = 370` in `viewBox="0 0 800 450"`; LED-halo `#10b981` (LB) vs `#38bdf8`; MID/RFID-badge zakelijk; gevel-keuze rood/donker.

### Gedeeld
- `snel_contact`-flow (24/7 stroomstoring/spoed/foto) met eigen honeypot en validatie.
- Progressieve contact-stap: 3 blokken (`lf-collapse` + `is-open`), `checkBlocks()` stuurt 92%/97%.
- `fax_number` honeypot, Canvas foto-compressie (max 1200px, JPEG 0.75), localStorage offline queue + `flushQueue()`, WhatsApp-bevestiging op success-scherm.

## data.ts / index.astro (merkneutraal)
- 2e USP: `KEMA-KEUR Componenten — Gecertificeerd A-merk schakelmateriaal met 10 jaar garantie op kast en montage.`
- `defaultKeywords`: `groepenkast vervangen, meterkast configurator, 3-fase groepenkast inclusief montage, laadpaal laten plaatsen, kookgroep inductie, aardlekschakelaar 30mA, elektricien NEN 1010`.
- Meta description + béiéde hero-checklists: `KEMA-KEUR A-merk componenten — inclusief hoofdschakelaar, 30mA aardlek & zegelrecht`.

## Assets & tooling
- `public/hero-elektra.webp`, `public/configurator/{meterkast-bg-hout,meterkast-bg-modern,laadpaal-bg-rood,laadpaal-bg-donker}.webp`; compressie via `scripts/compress-images.mjs`.
- Company: `showConfiguratorPrices: false`, `enableLaadpaalFlow: true`, Utrecht + regio, dynamische telefoonlink.

## Open questions & assumptions
- `meterkast-bg-modern.webp` is nog niet in gebruik (vaste hout-backplate per specificatie); mogelijk later als optie terugbrengen.
