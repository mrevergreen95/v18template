export const company = {
  name: 'KozijnConfigurator',
  clientId: 'kozijnconfigurator',
  domain: 'https://kozijnconfigurator.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '+31 6 12416931',
  phoneLink: 'tel:+31612416931',
  whatsapp: 'https://wa.me/31612416931',
  email: 'info@kozijnconfigurator.nl',
  leadEmail: 'info@kozijnconfigurator.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://kozijnconfigurator.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Industrieweg 24',
  postalCode: '3542 AD',
  city: 'Utrecht',
  region: 'Midden-Nederland',
  showConfiguratorPrices: false,
  geo: { lat: 52.1008, lng: 5.0446 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '07:30 - 18:00' },
    { day: 'Dinsdag', hours: '07:30 - 18:00' },
    { day: 'Woensdag', hours: '07:30 - 18:00' },
    { day: 'Donderdag', hours: '07:30 - 18:00' },
    { day: 'Vrijdag', hours: '07:30 - 18:00' },
    { day: 'Zaterdag', hours: '09:00 - 16:00' },
    { day: 'Zondag', hours: 'Online samenstellen' },
  ],
  defaultKeywords:
    'kunststof kozijnen op maat, kozijnen configurator, hefschuifpui inclusief montage, HVL kozijnen, aluminium kozijnen, triple glas ISDE subsidie, tuindeuren plaatsen',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'kunststof-aluminium-kozijnen', name: 'Kunststof & Aluminium Kozijnen', icon: 'window' },
  { slug: 'schuifpuien-tuindeuren', name: 'Schuifpuien & Tuindeuren', icon: 'slidingDoor' },
  { slug: 'voordeuren-achterdeuren', name: 'Voordeuren & Achterdeuren', icon: 'door' },
  { slug: 'isolatieglas-verduurzaming', name: 'Isolatieglas & ISDE Subsidie', icon: 'layers' },
  { slug: 'zonwering-horren-afwerking', name: 'Rolluiken, Horren & Afwerking', icon: 'sun' },
];

export const services: Service[] = [
  // Kunststof & Aluminium Kozijnen
  { slug: 'draai-kiepramen-op-maat', name: 'Draai-kiepramen op maat', icon: 'window', category: 'kunststof-aluminium-kozijnen', shortDesc: 'Elk formaat, elke kleur RAL' },
  { slug: 'vaste-raamkozijnen-plaatsen', name: 'Vaste raamkozijnen plaatsen', icon: 'window', category: 'kunststof-aluminium-kozijnen', shortDesc: 'Maximaal daglicht in huis' },
  { slug: 'hvl-houtlook-kozijnen', name: 'HVL Houtlook kozijnen', icon: 'sparkles', category: 'kunststof-aluminium-kozijnen', shortDesc: 'Houtlook met rechte hoek' },
  { slug: 'aluminium-steellook-kozijnen', name: 'Aluminium steellook kozijnen', icon: 'layers', category: 'kunststof-aluminium-kozijnen', shortDesc: 'Ultraslank en onderhoudsarm' },
  // Schuifpuien & Tuindeuren
  { slug: 'kunststof-hefschuifpui-plaatsen', name: 'Kunststof hefschuifpui plaatsen', icon: 'slidingDoor', category: 'schuifpuien-tuindeuren', shortDesc: 'Panoramisch glasschuifpui' },
  { slug: 'aluminium-schuifpui-op-maat', name: 'Aluminium schuifpui op maat', icon: 'slidingDoor', category: 'schuifpuien-tuindeuren', shortDesc: 'Tot 6 meter opening' },
  { slug: 'openslaande-tuindeuren-plaatsen', name: 'Openslaande tuindeuren plaatsen', icon: 'door', category: 'schuifpuien-tuindeuren', shortDesc: 'Brede doorgang naar buiten' },
  { slug: 'geveldoorbraak-borstwering-verwijderen', name: 'Geveldoorbraak & borstwering verwijderen', icon: 'construction', category: 'schuifpuien-tuindeuren', shortDesc: 'Constructief veilig gerealiseerd' },
  // Voordeuren & Achterdeuren
  { slug: 'kunststof-voordeur-op-maat', name: 'Kunststof voordeur op maat', icon: 'door', category: 'voordeuren-achterdeuren', shortDesc: 'Isolerend designpaneel' },
  { slug: 'achterdeur-balkondeur-vervangen', name: 'Achterdeur of balkondeur vervangen', icon: 'door', category: 'voordeuren-achterdeuren', shortDesc: 'Vandaag al afsluitbaar' },
  { slug: 'deurkozijn-met-zijlicht-bovenlicht', name: 'Deurkozijn met zijlicht of bovenlicht', icon: 'window', category: 'voordeuren-achterdeuren', shortDesc: 'Meer licht bij de entree' },
  { slug: 'skg3-veiligheidsbeslag-meerpuntssluiting', name: 'SKG3 veiligheidsbeslag & meerpuntssluiting', icon: 'lock', category: 'voordeuren-achterdeuren', shortDesc: 'Inbraakvertragend gecertificeerd' },
  // Isolatieglas & ISDE Subsidie
  { slug: 'hr-plus-plus-isolatieglas', name: 'HR++ isolatieglas plaatsen', icon: 'layers', category: 'isolatieglas-verduurzaming', shortDesc: 'Warmterendement U ≈ 1,1' },
  { slug: 'triple-glas-hr-plus-plus-plus', name: 'Triple glas (HR+++)', icon: 'layers', category: 'isolatieglas-verduurzaming', shortDesc: 'Top-isolatie U ≈ 0,6' },
  { slug: 'isde-subsidie-advies-kozijnen', name: 'ISDE subsidieadvies kozijnen', icon: 'leaf', category: 'isolatieglas-verduurzaming', shortDesc: 'Wij regelen de aanvraag' },
  { slug: 'complete-woningrenovatie-kozijnen', name: 'Complete woningrenovatie kozijnen', icon: 'home', category: 'isolatieglas-verduurzaming', shortDesc: 'Alle kozijnen in één project' },
  // Rolluiken, Horren & Afwerking
  { slug: 'inbouw-solar-rolluiken', name: 'Inbouw & solar rolluiken', icon: 'sun', category: 'zonwering-horren-afwerking', shortDesc: 'Zonwering met systeemkeuze' },
  { slug: 'inzethorren-plisse-hordeuren', name: 'Inzethorren & plissé hordeuren', icon: 'wind', category: 'zonwering-horren-afwerking', shortDesc: 'Ventilatie zonder insecten' },
  { slug: 'duco-ventilatieroosters-op-kleur', name: 'Duco ventilatieroosters op kleur', icon: 'wind', category: 'zonwering-horren-afwerking', shortDesc: 'Gezonde lucht, geruisloos' },
  { slug: 'binnenafwerking-vensterbanken-montage', name: 'Binnenafwerking & vensterbanken montage', icon: 'clipboard', category: 'zonwering-horren-afwerking', shortDesc: 'Afgewerkt tot in detail' },
];

export const specializations = [
  {
    slug: 'draai-kiepramen-op-maat',
    name: 'Kunststof kozijnen op maat',
    image: '/hero-kozijnen.webp',
    imageAlt: 'Gerenoveerde Nederlandse woning met antraciet kunststof kozijnen en brede hefschuifpui aan het terras',
    desc: 'Draai-kiepramen en vaste ramen in elke maat en RAL-kleur, met onderhoudsarme kunststof profielen. Inclusief HR++ beglazing, inmeting en vakkundige montage.',
  },
  {
    slug: 'hvl-houtlook-kozijnen',
    name: 'HVL Houtlook kozijnen',
    image: '/configurator/kozijn-bg-rood.webp',
    imageAlt: 'Woninggevel met kunststof kozijnen in houtlook-uitvoering met rechte hoekverbindingen',
    desc: 'De authentieke uitstraling van hout met rechte hoekverbindingen, maar zonder schilderen of houtrot. Verkrijgbaar in houtnerf structuur en alle RAL-kleuren.',
  },
  {
    slug: 'kunststof-hefschuifpui-plaatsen',
    name: 'Hefschuifpuien & schuifpuien',
    image: '/configurator/pui-bg-rood.webp',
    imageAlt: 'Brede antraciete hefschuifpui die overgaat op een tegelterras langs een bakstenen gevel',
    desc: 'Panoramische hefschuifpuien die soepel schuiven en de tuin in het huis trekken. Tot vier delingen, met gelaagd veiligheidsglas en vlakke drempel mogelijk.',
  },
  {
    slug: 'aluminium-steellook-kozijnen',
    name: 'Aluminium steellook kozijnen',
    image: '/configurator/kozijn-bg-donker.webp',
    imageAlt: 'Donkere gevel met ultraslanke aluminium steellook kozijnen met extra daglichtinval',
    desc: 'Ultraslanke geanodiseerde profielen voor maximaal glasoppervlak en een moderne, industriële uitstraling. Volledig kleurvast en onderhoudsarm.',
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
  { slug: 'amersfoort', name: 'Amersfoort', lat: 52.1561, lng: 5.3878, neighborhoods: ['Centrum', 'Kruiskamp', 'Liendert', 'Rustenburg', 'Schothorst', 'Vathorst'] },
  { slug: 'nieuwegein', name: 'Nieuwegein', lat: 52.0308, lng: 5.0892, neighborhoods: ['Centrum', 'IJsselstein-Oost', 'Jutphaas', 'Wijkersloot'] },
  { slug: 'zeist', name: 'Zeist', lat: 52.0913, lng: 5.2314, neighborhoods: ['Centrum', 'Bornia', 'Brugkwartier', 'Nijenheim', 'Schoterbos'] },
  { slug: 'houten', name: 'Houten', lat: 52.0333, lng: 5.1667, neighborhoods: ['Centrum', 'Loerik', 'Overstad', 'Tull en \'t Waal'] },
  { slug: 'veenendaal', name: 'Veenendaal', lat: 52.0276, lng: 5.5589, neighborhoods: ['Centrum', 'De Berg', 'Het Roë', 'Veenendaal-West'] },
  { slug: 'hilversum', name: 'Hilversum', lat: 52.2292, lng: 5.1667, neighborhoods: ['Centrum', 'Hilvertshof', 'Leeuwenhoek', 'Nieuwe Grachten'] },
  { slug: 'woerden', name: 'Woerden', lat: 52.0877, lng: 4.8869, neighborhoods: ['Centrum', 'De Geer', 'Greinders', 'Watertorenwijk'] },
  { slug: 'maarssen', name: 'Maarssen', lat: 52.1344, lng: 5.0417, neighborhoods: ['Centrum', 'Maarssenbroek', 'Maarsseveen', 'Oost-Vechtplassen'] },
  { slug: 'bilthoven', name: 'Bilthoven', lat: 52.1372, lng: 5.2081, neighborhoods: ['Centrum', 'Het Steyn', 'Kerkwijk', 'Oostveen'] },
  { slug: 'ijsselstein', name: 'IJsselstein', lat: 52.0183, lng: 5.0417, neighborhoods: ['Centrum', 'Bouwmeesten', 'Ganzeweid', 'Zenderpark'] },
  { slug: 'vianen', name: 'Vianen', lat: 51.9903, lng: 5.1042, neighborhoods: ['Centrum', 'Molenpolder', 'Ter Aa', 'Zijderveld'] },
  { slug: 'baarn', name: 'Baarn', lat: 52.2111, lng: 5.2903, neighborhoods: ['Centrum', 'Eembrugge', 'Paviljoens Polder', 'Soestdijk'] },
  { slug: 'soest', name: 'Soest', lat: 52.1806, lng: 5.2917, neighborhoods: ['Centrum', 'Soestduinen', 'Soest-Zuid', 'Wilhelminapark'] },
  { slug: 'driebergen', name: 'Driebergen-Rijsenburg', lat: 52.0506, lng: 5.2864, neighborhoods: ['Centrum', 'Driebergen', 'Katwoude', 'Rijsenburg'] },
  { slug: 'bunnik', name: 'Bunnik', lat: 52.0622, lng: 5.1864, neighborhoods: ['Centrum', 'Odijk', 'Werkhoven'] },
];

export const galleryImages = [
  {
    src: '/hero-kozijnen.webp',
    alt: 'Gerenoveerde Nederlandse woning met antraciet kunststof kozijnen en brede hefschuifpui aan het terras',
    width: 1920,
    height: 1080,
  },
  {
    src: '/configurator/kozijn-bg-rood.webp',
    alt: 'Strak geplaatste kunststof raamkozijnen in houtlook-uitvoering langs een bakstenen gevel',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/pui-bg-rood.webp',
    alt: 'Brede antraciete hefschuifpui naadloos aansluitend op een tegelterras langs een bakstenen gevel',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/kozijn-bg-donker.webp',
    alt: 'Donkere woninggevel met ultraslanke aluminium steellook kozijnen met maximaal daglicht',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'calculator', title: 'Gratis inmeting aan huis', subtext: 'Technische opname en persoonlijk advies zonder kosten of verplichtingen.' },
  { icon: 'wrench', title: 'Vakkundige eigen montage', subtext: 'Eigen montageteams, binnenafwerking en afvoer van uw oude kozijnen.' },
  { icon: 'leaf', title: 'HR++ & Triple glas met ISDE', subtext: 'Maximale warmterendementen met hoge ISDE-subsidie mogelijk.' },
  { icon: 'shield', title: '15 jaar garantie op profiel & kleur', subtext: 'Kleur- en krasvast kunststof en aluminium, volledig onderhoudsarm.' },
];
