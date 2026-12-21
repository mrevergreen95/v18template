# Project memory — ABC Loodgieter (V18)

## Product intent & audience
- Bedrijfswebsite voor **ABC Loodgieter** (abcloodgieter.nl), loodgietersbedrijf in Heerlen (Parkstad, Limburg). Site-taal: Nederlands. Doel: leads via aanvraagformulier, bellen en WhatsApp; nadruk op lokale SEO en 24/7 spoedservice.
- Diensten in 5 categorieën, 6 specialisaties, 15 plaatspagina's; review-pagina op /review.
- Contact: telefoon 0612342596, e-mail info@abcloodgieter.nl. Geen prijzen op de site (maatwerkoffertes).

## Webdash V18 (huidige status)
- **Centrale instellingen** bovenaan `src/lib/data.ts` (`siteSettings`) met build-validatie: siteMode, heroMode, configuratorType, defaultHeroTab, showConfiguratorPrices, liveLeadsEnabled. Ongeldige combinaties laten de build falen.
- **Masterinstellingen = demo-defaults**: siteMode `demo`, heroMode `demo`, configuratorType `dak`, defaultHeroTab `standard`, showConfiguratorPrices `false`, liveLeadsEnabled `false`.
- **HeroSwitcher.astro** in de hero (rechterkolom, `#lead-form`): premium toggle "Snel contact" / "Smart AI Project-Configurator", ballon "✨ Probeer de configurator!" alleen in heroMode demo, verdwijnt na eerste configurator-klik; tablist-semantiek, keyboard + reduced-motion; beide formulieren blijven geladen (state behouden).
- **Drie configurators geïntegreerd** uit V17-repositories: DakConfigurator (dk_1–6 + dak_1–5), KozijnConfigurator (kz_1–6 + pui_1–5), ElektraConfigurator (gk_1–5 + lp_1–4). Componenten in `src/components/configurators/`, registry in `src/lib/configurators/`, 12 WebP-achtergronden in `public/configurator/{dak,kozijn,elektra}/`.
- **Provenantie**: `configurators.manifest.json` + `scripts/sync-configurators.mjs` (npm: `configurators:check`, `configurators:sync -- <id> [--apply]`). SHAs in het manifest zijn **placeholders** — de echte repo-SHA's moeten worden bijgewerkt zodra de eindgebruiker de repository-URL's en commits levert (de source-tarballs bevatten geen git-metadata; `/tmp/cc-sources` was niet leesbaar buiten het project).
- **Form-isolatie (sectie 13)**: unieke roots en ID-namespaces — LeadForm `data-leadform` + `lf-*`; dak `data-configurator="dak"` + `dk-lf-*`; kozijn `kz-lf-*`; elektra `ek-lf-*`; fax-honeypot per instantie `dk/kz/ek-fax_number(_sc)`. Alle CTA's → `/#lead-form`.
- **Demo-modus**: alleen `/` wordt gebouwd; alle andere routes (diensten, locaties, over-ons, contact, blog, blog.json, review, privacy, algemene-voorwaarden, sitemap.xml) geven route-niveau 404; nav/footer → homepage-ankers (`/#lead-form`, `/#specialisaties`, `/#alle-diensten`, `/#werkgebied`); `noindex, nofollow`; formulieren lokaal-only met "Demo afgerond — uw aanvraag is alleen als voorbeeld getoond." + volledige samenvatting; geen webhook/CRM/Telegram/externe WhatsApp; blogsectie op homepage verborgen.
- **Full-modus**: alle routes/SEO komen automatisch terug door `siteMode: 'full'`; webhook-architectuur en V17-payloadcontract ongewijzigd (Cloudflare Worker, `foto_base64: null`, honeypot `fax_number`, offline-wachtrij `lead_offline_queue`).
- Docs: `README-V18.md` (14 onderwerpen), `.bolt/V18-A-demo.md` en `.bolt/V18-B-full.md` onboarding-prompts met invulblok.
- `.v18-sources/` bevat de gedownloade bronrepositories (+ tarballs) als referentie; kan worden verwijderd wanneer de eindgebruiker de echte SHAs levert.

## Decisions, constraints & rationale
- Stack: Astro v5 + Tailwind v4, volledig statisch, geen database.
- Configurator-prijzen worden nu centraal aangestuurd via `siteSettings.showConfiguratorPrices` (was `company.showConfiguratorPrices`).
- Demo-404 werkt op route-niveau (Astro frontmatter-gate), dus ook dev-preview toont 404's.

## Open questions & assumptions
- Echte GitHub-repo-URL's/commit-SHA's van de drie configurators (manifest bevat placeholders; sync --apply werkt pas met juiste URLs).
- E-mailadres: info@absloodgieter.nl vs. info@abcloodgieter.nl.
- Apart WhatsApp-nummer of gewoon 0612342596?
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames.
- Openingstijden: assumptie "24/7 bereikbaar".
