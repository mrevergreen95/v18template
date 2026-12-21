export const company = {
  name: 'ElektraConfigurator',
  clientId: 'elektraconfigurator',
  domain: 'https://elektraconfigurator.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '+31 6 12416931',
  phoneLink: 'tel:+316****6931',
  whatsapp: 'https://wa.me/31612416931',
  email: 'info@elektraconfigurator.nl',
  leadEmail: 'info@elektraconfigurator.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://elektraconfigurator.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Atoomweg 18',
  postalCode: '3542 AB',
  city: 'Utrecht',
  region: 'Midden-Nederland',
  showConfiguratorPrices: false,
  enableLaadpaalFlow: true,
  geo: { lat: 52.1008, lng: 5.0446 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '24/7 bereikbaar' },
    { day: 'Dinsdag', hours: '24/7 bereikbaar' },
    { day: 'Woensdag', hours: '24/7 bereikbaar' },
    { day: 'Donderdag', hours: '24/7 bereikbaar' },
    { day: 'Vrijdag', hours: '24/7 bereikbaar' },
    { day: 'Zaterdag', hours: '24/7 bereikbaar' },
    { day: 'Zondag', hours: '24/7 spoedservice' },
  ],
  defaultKeywords:
    'groepenkast vervangen, meterkast configurator, 3-fase groepenkast inclusief montage, laadpaal laten plaatsen, kookgroep inductie, aardlekschakelaar 30mA, elektricien NEN 1010',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'groepenkasten-3-fase', name: 'Groepenkasten & 3-Fase', icon: 'panel' },
  { slug: 'laadpalen-load-balancing', name: 'Laadpalen & Load Balancing', icon: 'evCharger' },
  { slug: 'inductie-pv-thuisbatterij', name: 'Inductie, Zonnepanelen & Batterij', icon: 'battery' },
  { slug: 'elektra-renovatie-aarding', name: 'Elektra Renovatie & Aarding', icon: 'plug' },
  { slug: 'storingsdienst-nen-keuring', name: '24/7 Storingsdienst & Keuring', icon: 'bolt' },
];

export const services: Service[] = [
  // Groepenkasten & 3-Fase
  { slug: 'groepenkast-vervangen-inclusief-montage', name: 'Groepenkast vervangen inclusief montage', icon: 'panel', category: 'groepenkasten-3-fase', shortDesc: 'Compleet NEN 1010 geleverd' },
  { slug: 'stoppenkast-vervangen-door-automaten', name: 'Stoppenkast vervangen door automaten', icon: 'panel', category: 'groepenkasten-3-fase', shortDesc: 'Veilig en modern' },
  { slug: '3-fase-groepenkast-verzwaren', name: '3-fase groepenkast verzwaren', icon: 'panel', category: 'groepenkasten-3-fase', shortDesc: 'Krachtstroom op maat' },
  { slug: 'extra-groep-bijplaatsen-meterkast', name: 'Extra groep bijplaatsen in de meterkast', icon: 'panel', category: 'groepenkasten-3-fase', shortDesc: 'Ruimte voor uitbreiding' },
  // Laadpalen & Load Balancing
  { slug: 'laadpaal-thuis-laten-installeren', name: 'Laadpaal thuis laten installeren', icon: 'evCharger', category: 'laadpalen-load-balancing', shortDesc: '11 & 22 kW aan de muur of zuil' },
  { slug: 'zakelijke-laadpaal-automatische-verrekening', name: 'Zakelijke laadpaal met automatische verrekening', icon: 'evCharger', category: 'laadpalen-load-balancing', shortDesc: 'MID-gekeurd & laadpas' },
  { slug: 'dynamic-load-balancing-p1-aansluiten', name: 'Dynamic Load Balancing op de P1-meter aansluiten', icon: 'evCharger', category: 'laadpalen-load-balancing', shortDesc: 'Slim en veilig laden' },
  { slug: 'laadpaal-op-vrijstaande-laadzuil', name: 'Laadpaal op vrijstaande laadzuil', icon: 'car', category: 'laadpalen-load-balancing', shortDesc: 'Inclusief fundatievoet' },
  // Inductie, Zonnepanelen & Batterij
  { slug: 'kookgroep-perilex-aansluiting-inductie', name: 'Kookgroep of Perilex aansluiting voor inductie', icon: 'plug', category: 'inductie-pv-thuisbatterij', shortDesc: 'Zwaar koken zonder zorgen' },
  { slug: 'zonnepanelen-pv-groep-aansluiten', name: 'Zonnepanelen (PV-groep) aansluiten', icon: 'sun', category: 'inductie-pv-thuisbatterij', shortDesc: 'Eigen stroom veilig verdeeld' },
  { slug: 'warmtepomp-krachtgroep-aanleggen', name: 'Warmtepomp krachtgroep aanleggen', icon: 'flame', category: 'inductie-pv-thuisbatterij', shortDesc: 'Beveiligde voeding' },
  { slug: 'thuisbatterij-meterkast-voorbereiding', name: 'Thuisbatterij meterkast-voorbereiding', icon: 'battery', category: 'inductie-pv-thuisbatterij', shortDesc: 'Klaar voor energieopslag' },
  // Elektra Renovatie & Aarding
  { slug: 'aardpen-slaan-aarding-doormeten', name: 'Aardpen slaan en aarding doormeten', icon: 'plug', category: 'elektra-renovatie-aarding', shortDesc: 'NEN 1010 meetrapport' },
  { slug: 'overspanningsbeveiliging-spd-plaatsen', name: 'Overspanningsbeveiliging (SPD) plaatsen', icon: 'bolt', category: 'elektra-renovatie-aarding', shortDesc: 'Bescherming tegen bliksem' },
  { slug: 'elektra-aanleggen-uitbouw-keuken', name: 'Elektra aanleggen voor uitbouw of keuken', icon: 'home', category: 'elektra-renovatie-aarding', shortDesc: 'Van tekening tot oplevering' },
  { slug: 'grondkabel-ymvk-as-trekken-tuin-oprit', name: 'Grondkabel YMVK-as trekken naar tuin of oprit', icon: 'layers', category: 'elektra-renovatie-aarding', shortDesc: 'Inclusief graafwerk' },
  // 24/7 Storingsdienst & Keuring
  { slug: '24-7-spoed-elektricien-stroomstoring', name: '24/7 spoed elektricien bij stroomstoring', icon: 'bolt', category: 'storingsdienst-nen-keuring', shortDesc: 'Snel ter plaatse' },
  { slug: 'aardlekschakelaar-valt-uit-oplossen', name: 'Aardlekschakelaar valt uit: oplossen', icon: 'alert', category: 'storingsdienst-nen-keuring', shortDesc: 'Oorzaak gevonden' },
  { slug: 'nen-1010-nen-3140-oplevermeting', name: 'NEN 1010 / NEN 3140 oplevermeting', icon: 'gauge', category: 'storingsdienst-nen-keuring', shortDesc: 'Officieel keuringsrapport' },
  { slug: 'zegelrecht-hoofdzekering-herverzegelen', name: 'Zegelrecht: hoofdzekering herverzegelen', icon: 'shield', category: 'storingsdienst-nen-keuring', shortDesc: 'In overleg met netbeheerder' },
];

export const specializations = [
  {
    slug: 'groepenkast-vervangen-inclusief-montage',
    name: 'Groepenkast vervangen inclusief montage',
    image: '/configurator/meterkast-bg-hout.webp',
    imageAlt: 'Nieuwe modulaire groepenkast met automaten en aardlekschakelaars gemonteerd in een houten meterkast',
    desc: 'Van oude stoppenkast naar een complete nieuwe groepenkast met 30mA aardlekschakelaars, hoofdschakelaar en gelabelde groepen. Gemonteerd, doorgemeten en gekenmerkt volgens NEN 1010 — met zegelrecht herverzegeling.',
  },
  {
    slug: '3-fase-groepenkast-verzwaren',
    name: '3-Fase groepenkast & verzwaren',
    image: '/hero-elektra.webp',
    imageAlt: 'Moderne Nederlandse woning met elektrische aansluitingen en laadstation aan de gevel',
    desc: 'Klaar voor laadpaal, warmtepomp of inductie? Wij verzwaren uw installatie naar 3×230/400V krachtstroom en verzorgen de aanvraag bij uw netbeheerder van begin tot einde.',
  },
  {
    slug: 'laadpaal-thuis-laten-installeren',
    name: 'Slimme laadpalen & Load Balancing',
    image: '/configurator/laadpaal-bg-rood.webp',
    imageAlt: 'Sleek zwarte laadpaal met laadkabel gemonteerd naast een oprit aan een bakstenen gevel',
    desc: 'Een 11 of 22 kW laadstation aan de gevel of op een vrijstaande zuil, met Dynamic Load Balancing op uw slimme P1-meter. Altijd veilig laden zonder dat uw hoofdzekering eruit springt.',
  },
  {
    slug: 'zakelijke-laadpaal-automatische-verrekening',
    name: 'Zakelijke laadpalen met verrekening',
    image: '/configurator/laadpaal-bg-donker.webp',
    imageAlt: 'Zakelijk laadstation met MID-gekeurde kWh-meter aan een donkere moderne gevel',
    desc: 'Laadt u zakelijk of lease? Wij plaatsen een MID-gekeurde kWh-meter en regelen de laadpas, zodat ritten automatisch verrekend worden met de belastingdienst en werkgever.',
  },
  {
    slug: 'kookgroep-perilex-aansluiting-inductie',
    name: 'Inductie, PV & thuisbatterij voorbereiden',
    image: '/configurator/meterkast-bg-modern.webp',
    imageAlt: 'Moderne betonnen meterkast-backplate met voorbereide DIN-rails voor extra groepen',
    desc: 'Aparte kookgroep voor uw inductieplaat, PV-groep voor de omvormer of beveiligde groep voor uw thuisbatterij: wij maken uw meterkast klaar voor elke elektrische toekomst.',
  },
  {
    slug: '24-7-spoed-elektricien-stroomstoring',
    name: '24/7 storingsdienst & NEN-keuring',
    image: '/og-image.webp',
    imageAlt: 'Elektricien met meetapparatuur voert een NEN 1010 keuring uit in een meterkast',
    desc: 'Stroom uitgevallen of groep blijft vallen? Onze storingsdienst is dag en nacht bereikbaar. Ook voor officiële NEN 1010 / NEN 3140 oplevermetingen en aarding-doormeten.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'utrecht', name: 'Utrecht', lat: 52.0907, lng: 5.1214, neighborhoods: ['Centrum', 'Lombok', 'Nieuwwegein', 'Oost', 'West', 'Overvecht'] },
  { slug: 'amersfoort', name: 'Amersfoort', lat: 52.1561, lng: 5.3878, neighborhoods: ['Centrum', 'Kattenbroek', 'Nieuwland', 'Randenbroek', 'Vathorst'] },
  { slug: 'nieuwegein', name: 'Nieuwegein', lat: 52.0302, lng: 5.0907, neighborhoods: ['Centrum', 'Jutphaas', 'Wijkersloot', 'Plettenburg'] },
  { slug: 'zeist', name: 'Zeist', lat: 52.0912, lng: 5.0812, neighborhoods: ['Centrum', 'Bornia', 'Brakkenstein', 'Wulperhorst'] },
  { slug: 'houten', name: 'Houten', lat: 52.0327, lng: 5.1694, neighborhoods: ['Centrum', 'Castellum', 'De Drie Waaien', 'Rondhoop'] },
  { slug: 'veenendaal', name: 'Veenendaal', lat: 52.0293, lng: 5.5533, neighborhoods: ['Centrum', 'De Berg', 'Petruskerf', 'Veenendaal-Noord'] },
  { slug: 'hilversum', name: 'Hilversum', lat: 52.2292, lng: 5.1669, neighborhoods: ['Centrum', 'Hilversum-Noord', 'Schildersbuurt', 'Crailo'] },
  { slug: 'woerden', name: 'Woerden', lat: 52.0876, lng: 4.8849, neighborhoods: ['Centrum', 'Kruisdijk', 'Rietveld', 'Harmelen'] },
  { slug: 'maarssen', name: 'Maarssen', lat: 52.1373, lng: 5.0407, neighborhoods: ['Centrum', 'Maarsseveen', 'Oost-Vechtdijk', 'Brochthinelaan'] },
  { slug: 'bilthoven', name: 'Bilthoven', lat: 52.1368, lng: 5.2025, neighborhoods: ['Centrum', 'De Glind', 'Maartensdijk'] },
  { slug: 'ijsselstein', name: 'IJsselstein', lat: 52.0178, lng: 5.0425, neighborhoods: ['Centrum', 'Ganzewaard', 'Zenderpark', 'Hollandse Buurt'] },
  { slug: 'vianen', name: 'Vianen', lat: 51.9908, lng: 5.0956, neighborhoods: ['Centrum', 'Ter Aa', 'Hagestein'] },
  { slug: 'baarn', name: 'Baarn', lat: 52.2113, lng: 5.2909, neighborhoods: ['Centrum', 'Soestdijk', 'De Hoef', 'Eembrugge'] },
  { slug: 'soest', name: 'Soest', lat: 52.1791, lng: 5.2919, neighborhoods: ['Centrum', 'Soest-Zuid', 'Soestdijk', 'Bosch en Duin'] },
  { slug: 'driebergen', name: 'Driebergen', lat: 52.0456, lng: 5.2819, neighborhoods: ['Centrum', 'Driebergen-Rijsenburg', 'Sterkenburg'] },
];

export const galleryImages = [
  {
    src: '/configurator/meterkast-bg-hout.webp',
    alt: 'Nieuwe groepenkast met nette rij automaten en aardlekschakelaars in een houten meterkast',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/laadpaal-bg-rood.webp',
    alt: 'Matzwart laadstation met laadkabel gemonteerd aan een bakstenen woninggevel naast de oprit',
    width: 800,
    height: 450,
  },
  {
    src: '/hero-elektra.webp',
    alt: 'Moderne Nederlandse woning met slim laadstation en bijgewerkt elektra-installatiepunt',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/laadpaal-bg-donker.webp',
    alt: 'Zakelijk laadstation op een vrijstaande zuil langs een moderne donkere gevel',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'shield', title: 'NEN 1010 & Zegelrecht', subtext: 'Elke installatie doorgemeten, gelabeld en volgens de geldende normen opgeleverd.' },
  { icon: 'star', title: 'KEMA-KEUR Componenten', subtext: 'Gecertificeerd A-merk schakelmateriaal met 10 jaar garantie op kast en montage.' },
  { icon: 'evCharger', title: 'Slimme Laadpalen & P1', subtext: 'Dynamic Load Balancing op uw slimme meter: altijd optimaal laadvermogen.' },
  { icon: 'clock', title: '10 jaar installatiegarantie', subtext: '24/7 storingsdienst en een vaste contactpersoon voor al uw elektravragen.' },
];
