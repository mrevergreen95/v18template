# ABC Loodgieter — Webdash V18 Universal Master Template

## 1. Centrale instellingen
Alle hoofdgedrag staat in één blok bovenaan `src/lib/data.ts` (`siteSettings`):

| Instelling | Waarden | Betekenis |
|---|---|---|
| `siteMode` | `'demo'` / `'full'` | demo = alleen homepage publiek, lokale-only formulieren; full = complete website |
| `heroMode` | `'demo'` / `'standard'` / `'configurator'` / `'hybrid'` | bepaalt wat er in de hero staat |
| `configuratorType` | `'dak'` / `'kozijn'` / `'elektra'` / `null` | welke configurator geladen wordt (`null` alleen bij `standard`) |
| `defaultHeroTab` | `'standard'` / `'configurator'` | starttabblad bij toggle-modi |
| `showConfiguratorPrices` | `true` / `false` | toon/verberg richtprijzen in configurators |
| `liveLeadsEnabled` | `true` / `false` | webhook-versturen aan/uit (gedwongen `false` in demo) |

Ongeldige combinaties (bijv. `heroMode: 'standard'` mét `configuratorType`) laten de **build falen** met een duidelijke foutmelding.

**Huidige masterinstellingen (demo-defaults):** siteMode `demo`, heroMode `demo`, configuratorType `dak`, defaultHeroTab `standard`, showConfiguratorPrices `false`, liveLeadsEnabled `false`.

## 2. Naar live gaan (full mode)
Zet in `src/lib/data.ts`:
```ts
siteMode: 'full',
heroMode: 'standard',            // óf 'hybrid' / 'configurator' / 'demo'
configuratorType: null,          // verplicht null bij 'standard'
liveLeadsEnabled: true,
```
Daarmee verschijnen alle 49 pagina's weer (diensten, locaties, blog, sitemap, blog.json) en gaat de LeadForm weer live naar de webhook.

## 3. HeroSwitcher
`src/components/HeroSwitcher.astro` vervangt de losse LeadForm-positie in de hero.
- **demo**: toggle "Snel contact" / "Smart AI Project-Configurator" + ballon "✨ Probeer de configurator!" die verdwijnt na de eerste configurator-klik.
- **hybrid**: zelfde toggle, géén ballon; `defaultHeroTab` bepaalt de start.
- **standard**: alleen de V17 LeadForm. **configurator**: alleen de configurator.
- Toggle heeft echte `tablist/tab/tabpanel`-semantiek, pijltoets-navigatie en `prefers-reduced-motion`-ondersteuning. Beide formulieren blijven in de pagina (state behouden bij wisselen).

## 4. Configurators (drie geïntegreerde V17-repositories)
- Componenten: `src/components/configurators/{Dak,Kozijn,Elektra}Configurator.astro`
- Registry: `src/lib/configurators/registry.ts` + `types.ts`
- Achtergronden: `public/configurator/{dak,kozijn,elektra}/` (12 WebP-bestanden)
- Provenantie: `configurators.manifest.json` met repo, branch en commit-SHA per configurator:
  - dak — `v17-dakconfigurator` — `7799f97a4cebb26e3b8ee06ce799b6069e5b2df2`
  - kozijn — `kozijnconfigurator` — `dbb5f8fdd4593f747fb3585350a2a39dcfbc6c37`
  - elektra — `elektraconfigurator` — `e12ff05ff74340758b8f37cc4392b40a41f39ad0`

## 5. Sync-tool
```bash
npm run configurators:check                # integriteitscheck (component + SHA + assets)
npm run configurators:sync -- dak --apply  # herstel dak-assets uit de gepinde repo
```
De check controleert per configurator: bestaan van het component, aanwezigheid van de scoped root `[data-configurator="<id>"]`, de commit-SHA in de code, en alle WebP-assets op bestandsgrootte.

## 6. Form-isolatie (sectie 13)
Elke formulier-instantie heeft een eigen root en eigen ID-namespace:
- V17 LeadForm: `data-leadform` + `id="lead-form-standard-form"` (+ `lf-*` ID's)
- Dak: `data-configurator="dak"` + `dk-lf-*` ID's
- Kozijn: `data-configurator="kozijn"` + `kz-lf-*` ID's
- Elektra: `data-configurator="elektra"` + `ek-lf-*` ID's
Scripts scopen via `scope.querySelector`; alle CTA's wijzen naar `/#lead-form`.

## 7. Demo-gedrag (siteMode 'demo')
- Alleen `/` wordt gebouwd; álle andere routes geven route-niveau 404 (ook in dev-preview), inclusief `sitemap.xml` en `blog.json`.
- Navigatie en footer wijzen naar homepage-ankers: `/#lead-form`, `/#specialisaties`, `/#alle-diensten`, `/#werkgebied`.
- `<meta name="robots" content="noindex, nofollow">` op elke pagina.
- Formulieren zijn volledig interactief, maar versturen lokaal: na verzenden verschijnt **"Demo afgerond — uw aanvraag is alleen als voorbeeld getoond."** met daaronder de volledige samenvatting van de (test)aanvraag. Geen webhook, geen CRM, geen Telegram, geen externe WhatsApp-openingen.
- `siteMode: 'demo'` overschrijft `liveLeadsEnabled` (de build faalt op de tegenstrijdige combinatie).
- De blogsectie op de homepage verblijft verborgen in demo.

## 8. Full-gedrag (siteMode 'full')
Alle 49 pagina's, SEO-metadata, JSON-LD, sitemap en blog komen terug; formulieren versturen naar de Cloudflare-webhook (`https://webdash-lead-router.little-king-94cc.workers.dev`) met het ongewijzigde V17-payloadcontract (incl. `foto_base64: null` zonder foto en honeypot `fax_number`).

## 9. Webhook & offline gedrag
Onveranderd uit V17: POST JSON naar de webhook-router; bij netwerkfout komt de aanvraag in de localStorage-wachtrij (`lead_offline_queue`) en wordt die automatisch verstuurd zodra de verbinding terug is.

## 10. Prijzen tonen/verbergen
`showConfiguratorPrices` in `siteSettings` stuurt alle richtprijs-badges, de studio-prijsregel en de richtprijs in de samenvatting aan. Standaard `false` (past bij het "geen prijzen op de site"-beleid).

## 11. Overige pagina's & onderdelen
USP-strip, specialisatiekaarten, dienstenraster, SVG-werkgebiedkaart, galerij-carrousel, mobiele CTA-balk en chat-widget werken in beide modi; in demo verwijzen ze naar homepage-ankers.

## 12. Bouwen & controleren
```bash
npm run build              # volledige statische build (met instellingenvalidatie)
npm run configurators:check
```
In demo-mode levert de build exact 1 pagina (homepage); in full-mode alle 49.
