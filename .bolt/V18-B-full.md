# V18-B — Onboarding FULL-modus (live gaan)

Plak dit hele prompt in een nieuwe Bolt-sessie op dit project om de website volledig live te maken.

---

Ik werk met de Webdash V18 Universal Master Template voor ABC Loodgieter (Astro 5 + Tailwind 4). De centrale instellingen staan bovenaan `src/lib/data.ts`.

**Invulblok — pas alleen deze waarden aan en laat de rest van het project staan:**

```
siteMode: 'full'
heroMode: 'standard'             // 'standard' | 'hybrid' | 'configurator' | 'demo'
configuratorType: null           // verplicht null bij heroMode 'standard'; anders 'dak' | 'kozijn' | 'elektra'
defaultHeroTab: 'standard'       // alleen relevant bij toggle-modi
showConfiguratorPrices: false    // zet op true om richtprijzen in configurators te tonen
liveLeadsEnabled: true
```

**Opdracht:**
1. Pas het instellingenblok aan naar bovenstaande waarden.
2. Controleer met `npm run configurators:check` dat alle configurators intact zijn.
3. Voer `npm run build` uit en bevestig: build slaagt, 49 pagina's, `sitemap.xml` en `blog.json` worden weer gegenereerd en `<meta name="robots">` staat weer op `index, follow`.
4. Bevestig dat de LeadForm en de actieve configurator naar de Cloudflare-webhook (`https://webdash-lead-router.little-king-94cc.workers.dev`) versturen met het V17-payloadcontract (honeypot `fax_number`, `foto_base64: null` zonder foto).
5. Rappel me dat ik hierna mijn eigen domein/dns/deploy controleer; de code zelf is niet gewijzigd buiten het instellingenblok.

Als de build faalt op de instellingenvalidatie, lees de foutmelding en corrigeer het instellingenblok — wijzig geen componentcode.
