# V18-A — Onboarding DEMO-modus (masterinstellingen)

Plak dit hele prompt in een nieuwe Bolt-sessie op dit project om in demo-modus te werken.

---

Ik werk met de Webdash V18 Universal Master Template voor ABC Loodgieter (Astro 5 + Tailwind 4). De centrale instellingen staan bovenaan `src/lib/data.ts`.

**Invulblok — pas alleen deze waarden aan en laat de rest van het project staan:**

```
siteMode: 'demo'
heroMode: 'demo'
configuratorType: 'dak'          // 'dak' | 'kozijn' | 'elektra'
defaultHeroTab: 'standard'       // 'standard' | 'configurator'
showConfiguratorPrices: false
liveLeadsEnabled: false
```

**Opdracht:**
1. Controleer met `npm run configurators:check` dat de configurator-componenten en assets intact zijn; herstel eventueel met `npm run configurators:sync -- <id> --apply`.
2. Voer `npm run build` uit en bevestig dat de build slaagt en exact 1 pagina oplevert (alleen de homepage; alle andere routes 404).
3. Toon de homepage-preview: hero met de toggle "Snel contact" / "Smart AI Project-Configurator", de ballon "✨ Probeer de configurator!" (verdwijnt na de eerste configuratorklik) en de volledig werkende demo-formulieren die na verzenden "Demo afgrond — uw aanvraag is alleen als voorbeeld getoond." tonen met een samenvatting.
4. Wijzig GEEN webhook-, navigatie- of SEO-code zonder dat daarom te vragen; in demo-modus blijft alles lokaal.

Als iets niet lukt, meld dan precies welke stap faalt en ga niet zelf grootschalig aanpassen.
