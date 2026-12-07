import type { City } from "./cities";
import type { Locale } from "./i18n";
import { contentLocale } from "./localeRegistry";
import { regionalText } from "./locations";

const focusSlugs = ["hamburg","berlin","hannover","bremen","luebeck","kiel","rostock","schwerin","muenchen","frankfurt","koeln","duesseldorf","dortmund","essen","stuttgart","leipzig","nuernberg"] as const;
const additionalFocus = {
  "nl": [
    "In Hamburg spelen havenlogistiek, containervervoer, transportbedrijven, bedrijventerreinen en wagenparken een belangrijke rol. Voor bedrijven met vrachtwagens, opleggers en bedrijfsvoertuigen is een snelle, directe afhandeling belangrijk.",
    "Berlin en de hoofdstedelijke regio combineren bezorgverkeer, bouwbedrijven, servicewagenparken, handelaren en grote bedrijfswagenparken. We kopen bedrijfsvoertuigen uit Berlin en omgeving rechtstreeks.",
    "Hannover ligt centraal in Nedersaksen en is dankzij beurzen, groothandel, logistieke routes en regionale bedrijfswagenparken belangrijk voor de inkoop van vrachtwagens.",
    "Bremen wordt gekenmerkt door havenactiviteiten, industrie, handel en voertuiglogistiek. Vrachtwagens, opleggers en wagenparken uit Bremen kunt u rechtstreeks aan WAW aanbieden.",
    "Als havenstad aan de Oostzee is Lübeck een belangrijk vervoersknooppunt voor handel, transportbedrijven en bedrijfsvoertuigen in Sleeswijk-Holstein.",
    "Kiel combineert een haven, de functie van deelstaathoofdstad, bedrijvigheid en regionale transportroutes. WAW behandelt aanvragen voor vrachtwagens en bedrijfsvoertuigen uit Kiel en omgeving.",
    "Rostock is een belangrijk haven- en logistiek centrum in Noordoost-Duitsland. Vrachtwagens, opleggers, bestelwagens en wagenparken van lokale bedrijven en havenbedrijven zijn hier bijzonder relevant.",
    "Schwerin ligt tussen Hamburg, Lübeck en Rostock en is belangrijk voor regionaal transport, bouwbedrijven en bedrijfswagenparken in Mecklenburg-Voor-Pommeren.",
    "München en Zuid-Beieren hebben een sterke economie met bouw, handel, bedrijvigheid en bedrijfswagenparken. We kopen voertuigen uit München en de regio rechtstreeks.",
    "Frankfurt am Main is dankzij de luchthaven, beurzen, Rijn-Mainlogistiek en bedrijfswagenparken een belangrijke locatie voor aanvragen over bedrijfsvoertuigen.",
    "Köln ligt centraal in het Rijnland en combineert beurzen, handel, transportroutes en bedrijfswagenparken. WAW koopt vrachtwagens en bedrijfsvoertuigen uit Köln professioneel in.",
    "Düsseldorf is een centrale locatie in het Rijn-Ruhrgebied met veel bedrijfswagenparken, dienstverleners, handelaren en voorraden bedrijfsvoertuigen.",
    "Dortmund is een logistiek knooppunt in het Ruhrgebied met transportbedrijven, handel, bedrijventerreinen en regionale bedrijfswagenparken.",
    "Essen ligt centraal in het Ruhrgebied en is dankzij dienstverlening, industrie, handel en wagenparken een relevante markt voor de inkoop van bedrijfsvoertuigen.",
    "Stuttgart en de Neckarregio worden gekenmerkt door industrie, de automobielsector, toeleveranciers en ambachtelijke bedrijven. Bedrijfsvoertuigen en bestelwagens uit de regio zijn bijzonder relevant.",
    "Leipzig is een groeiend economisch en logistiek centrum in Midden-Duitsland met goederenvervoer, handel, bedrijventerreinen en wagenparken.",
    "Nürnberg ligt centraal in Franken en is dankzij industrie, handel, beurzen en Zuid-Duitse transportroutes belangrijk voor de inkoop van vrachtwagens."
  ],
  "pl": [
    "W Hamburgu ważną rolę odgrywają logistyka portowa, przewozy kontenerowe, firmy spedycyjne, tereny przemysłowe i floty. Dla firm posiadających ciężarówki, naczepy i pojazdy użytkowe liczy się szybka, bezpośrednia obsługa.",
    "Berlin i region stołeczny łączą dostawy, budownictwo, floty serwisowe, handel pojazdami i duże floty firmowe. Kupujemy bezpośrednio pojazdy użytkowe z Berlina i okolic.",
    "Hannover leży w centrum Dolnej Saksonii. Targi, handel hurtowy, szlaki logistyczne i regionalne floty firmowe sprawiają, że jest ważnym miejscem skupu ciężarówek.",
    "Bremen wyróżnia się gospodarką portową, przemysłem, handlem i logistyką pojazdów. Ciężarówki, naczepy i floty z Bremen można oferować bezpośrednio WAW.",
    "Jako bałtyckie miasto portowe Lübeck jest ważnym węzłem transportowym dla handlu, spedycji i pojazdów użytkowych w Szlezwiku-Holsztynie.",
    "Kiel łączy port, funkcję stolicy kraju związkowego, działalność gospodarczą i regionalne szlaki transportowe. WAW obsługuje zapytania o ciężarówki i pojazdy użytkowe z Kiel i okolic.",
    "Rostock to ważny ośrodek portowy i logistyczny północno-wschodnich Niemiec. Istotną rolę odgrywają ciężarówki, naczepy, samochody dostawcze i floty lokalnych firm oraz przedsiębiorstw portowych.",
    "Schwerin leży między Hamburgiem, Lübeck i Rostockiem. Jest ważny dla transportu regionalnego, budownictwa i flot firmowych w Meklemburgii-Pomorzu Przednim.",
    "München i południowa Bawaria wyróżniają się silną gospodarką, budownictwem, handlem i flotami firmowymi. Kupujemy pojazdy bezpośrednio z München i regionu.",
    "Frankfurt am Main to ważne miejsce dla zapytań dotyczących pojazdów użytkowych dzięki lotnisku, targom, logistyce regionu Ren-Men i flotom firmowym.",
    "Köln leży w centrum Nadrenii i łączy targi, handel, szlaki transportowe i floty firmowe. WAW profesjonalnie kupuje ciężarówki i pojazdy użytkowe z Köln.",
    "Düsseldorf jest centralnym ośrodkiem regionu Ren-Ruhra z licznymi flotami firmowymi, usługodawcami, handlarzami i zasobami pojazdów użytkowych.",
    "Dortmund jest węzłem logistycznym Zagłębia Ruhry z firmami spedycyjnymi, handlem, parkami biznesowymi i regionalnymi flotami firmowymi.",
    "Essen leży w centrum Zagłębia Ruhry. Usługi, przemysł, handel i floty sprawiają, że jest istotnym rynkiem skupu pojazdów użytkowych.",
    "Stuttgart i region Neckaru wyróżniają się przemysłem, motoryzacją, dostawcami i rzemiosłem. Pojazdy użytkowe i samochody dostawcze z tego regionu mają szczególne znaczenie.",
    "Leipzig to rozwijający się ośrodek gospodarczy i logistyczny środkowych Niemiec z transportem towarowym, handlem, parkami biznesowymi i flotami.",
    "Nürnberg leży w centrum Frankonii. Przemysł, handel, targi i szlaki transportowe południowych Niemiec sprawiają, że jest ważnym miejscem skupu ciężarówek."
  ],
  "es": [
    "En Hamburg destacan la logística portuaria, el transporte de contenedores, los transportistas, las zonas industriales y las flotas. Para las empresas con camiones, semirremolques y vehículos industriales es importante una gestión rápida y directa.",
    "Berlin y la región de la capital reúnen reparto, construcción, flotas de servicio, comerciantes y grandes flotas empresariales. Compramos directamente vehículos industriales de Berlin y alrededores.",
    "Hannover ocupa una posición central en Baja Sajonia y destaca para la compra de camiones por sus ferias, mayoristas, rutas logísticas y flotas comerciales regionales.",
    "Bremen se caracteriza por su economía portuaria, industria, comercio y logística de vehículos. Puede ofrecer directamente a WAW camiones, semirremolques y flotas de Bremen.",
    "Como ciudad portuaria del Báltico, Lübeck es un importante nudo de transporte para el comercio, los transportistas y los vehículos industriales de Schleswig-Holstein.",
    "Kiel combina puerto, capital del estado federado, actividad comercial y rutas regionales de transporte. WAW atiende consultas sobre camiones y vehículos industriales de Kiel y alrededores.",
    "Rostock es un importante centro portuario y logístico del noreste de Alemania. Destacan los camiones, semirremolques, furgonetas y flotas de empresas locales y portuarias.",
    "Situada entre Hamburg, Lübeck y Rostock, Schwerin es importante para el transporte regional, las constructoras y las flotas empresariales de Mecklemburgo-Pomerania Occidental.",
    "München y el sur de Baviera destacan por su economía, construcción, comercio y flotas empresariales. Compramos vehículos directamente de München y su región.",
    "Frankfurt am Main es un lugar importante para las consultas sobre vehículos industriales por su aeropuerto, ferias, logística del Rin-Meno y flotas empresariales.",
    "Köln ocupa una posición central en Renania y reúne ferias, comercio, rutas de transporte y flotas comerciales. WAW compra profesionalmente camiones y vehículos industriales de Köln.",
    "Düsseldorf es un centro de la región Rin-Ruhr con numerosas flotas empresariales, empresas de servicios, comerciantes y existencias de vehículos industriales.",
    "Dortmund es un nudo logístico del Ruhr con transportistas, comercio, parques empresariales y flotas comerciales regionales.",
    "En el centro del Ruhr, Essen es un mercado importante para la compra de vehículos industriales gracias a sus servicios, industria, comercio y flotas.",
    "Stuttgart y la región del Neckar se caracterizan por la industria, la automoción, los proveedores y los oficios especializados. Los vehículos industriales y las furgonetas de la región tienen especial importancia.",
    "Leipzig es un centro económico y logístico en crecimiento en Alemania central, con transporte de mercancías, comercio, parques empresariales y flotas.",
    "Nürnberg ocupa una posición central en Franconia y destaca para la compra de camiones por su industria, comercio, ferias y rutas de transporte del sur de Alemania."
  ],
  "it": [
    "Ad Hamburg hanno un ruolo importante logistica portuale, trasporto di container, spedizionieri, zone industriali e flotte. Per le aziende con camion, semirimorchi e veicoli commerciali conta una gestione rapida e diretta.",
    "Berlin e la regione della capitale riuniscono consegne, edilizia, flotte di servizio, commercianti e grandi flotte aziendali. Acquistiamo direttamente veicoli commerciali da Berlin e dintorni.",
    "Hannover si trova al centro della Bassa Sassonia ed è importante per l’acquisto di camion grazie a fiere, commercio all’ingrosso, assi logistici e flotte commerciali regionali.",
    "Bremen è caratterizzata da economia portuale, industria, commercio e logistica dei veicoli. Camion, semirimorchi e flotte di Bremen possono essere proposti direttamente a WAW.",
    "Città portuale sul Baltico, Lübeck è un importante nodo di trasporto per commercio, spedizionieri e veicoli commerciali dello Schleswig-Holstein.",
    "Kiel unisce porto, ruolo di capoluogo del Land, attività commerciali e vie di trasporto regionali. WAW gestisce richieste relative a camion e veicoli commerciali di Kiel e dintorni.",
    "Rostock è un importante centro portuale e logistico della Germania nordorientale. Sono particolarmente rilevanti camion, semirimorchi, furgoni e flotte delle imprese locali e portuali.",
    "Situata tra Hamburg, Lübeck e Rostock, Schwerin è importante per trasporti regionali, edilizia e flotte aziendali del Meclemburgo-Pomerania Anteriore.",
    "München e la Baviera meridionale si distinguono per economia, edilizia, commercio e flotte aziendali. Acquistiamo veicoli direttamente da München e dalla regione.",
    "Frankfurt am Main è un luogo importante per le richieste sui veicoli commerciali grazie all’aeroporto, alle fiere, alla logistica Reno-Meno e alle flotte aziendali.",
    "Köln si trova al centro della Renania e unisce fiere, commercio, vie di trasporto e flotte commerciali. WAW acquista professionalmente camion e veicoli commerciali da Köln.",
    "Düsseldorf è un centro della regione Reno-Ruhr con numerose flotte aziendali, società di servizi, commercianti e disponibilità di veicoli commerciali.",
    "Dortmund è un polo logistico della Ruhr con spedizionieri, commercio, parchi aziendali e flotte commerciali regionali.",
    "Al centro della Ruhr, Essen è un mercato importante per l’acquisto di veicoli commerciali grazie a servizi, industria, commercio e flotte.",
    "Stuttgart e la regione del Neckar sono caratterizzate da industria, settore automobilistico, fornitori e artigianato. Veicoli commerciali e furgoni della regione sono particolarmente rilevanti.",
    "Leipzig è un centro economico e logistico in crescita nella Germania centrale, con trasporto merci, commercio, parchi aziendali e flotte.",
    "Nürnberg si trova al centro della Franconia ed è importante per l’acquisto di camion grazie a industria, commercio, fiere e vie di trasporto della Germania meridionale."
  ],
  "cs": [
    "V Hamburgu hrají významnou roli přístavní logistika, kontejnerová doprava, spedice, průmyslové zóny a vozové parky. Pro firmy s nákladními vozidly, návěsy a užitkovými vozidly je důležité rychlé a přímé vyřízení.",
    "Berlin a region hlavního města spojují rozvoz, stavebnictví, servisní flotily, obchodníky a velké firemní vozové parky. Užitková vozidla z Berlína a okolí kupujeme přímo.",
    "Hannover leží v centru Dolního Saska a díky veletrhům, velkoobchodu, logistickým trasám a regionálním firemním flotilám je důležitý pro výkup nákladních vozidel.",
    "Bremen charakterizuje přístavní hospodářství, průmysl, obchod a logistika vozidel. Nákladní vozidla, návěsy a vozové parky z Bremen můžete nabídnout přímo WAW.",
    "Jako přístavní město u Baltského moře je Lübeck významným dopravním uzlem pro obchod, spedici a užitková vozidla ve Šlesvicku-Holštýnsku.",
    "Kiel spojuje přístav, sídlo spolkové země, podnikání a regionální dopravní trasy. WAW vyřizuje poptávky na nákladní a užitková vozidla z Kielu a okolí.",
    "Rostock je významným přístavním a logistickým centrem severovýchodního Německa. Důležitá jsou nákladní vozidla, návěsy, dodávky a flotily místních i přístavních podniků.",
    "Schwerin leží mezi Hamburgem, Lübeckem a Rostockem a je důležitý pro regionální dopravu, stavební firmy a firemní vozové parky v Meklenbursku-Předním Pomořansku.",
    "München a jižní Bavorsko mají silnou ekonomiku, stavebnictví, obchod a firemní vozové parky. Vozidla z München a regionu kupujeme přímo.",
    "Frankfurt am Main je díky letišti, veletrhům, logistice regionu Rýn-Mohan a firemním flotilám významným místem pro poptávky týkající se užitkových vozidel.",
    "Köln leží v centru Porýní a spojuje veletrhy, obchod, dopravní trasy a firemní flotily. WAW profesionálně kupuje nákladní a užitková vozidla z Köln.",
    "Düsseldorf je centrem regionu Rýn-Rúr s mnoha firemními flotilami, poskytovateli služeb, obchodníky a zásobami užitkových vozidel.",
    "Dortmund je logistickým uzlem Porúří se spedicemi, obchodem, podnikatelskými parky a regionálními firemními flotilami.",
    "Essen leží v centru Porúří a díky službám, průmyslu, obchodu a vozovým parkům je významným trhem pro výkup užitkových vozidel.",
    "Stuttgart a region Neckaru charakterizují průmysl, automobilové firmy, dodavatelé a řemesla. Užitková vozidla a dodávky z regionu jsou zvlášť důležité.",
    "Leipzig je rostoucím hospodářským a logistickým centrem středního Německa s nákladní dopravou, obchodem, podnikatelskými parky a vozovými parky.",
    "Nürnberg leží v centru Frank a díky průmyslu, obchodu, veletrhům a dopravním trasám jižního Německa je důležitý pro výkup nákladních vozidel."
  ]
} satisfies Record<"nl" | "pl" | "es" | "it" | "cs", string[]>;

const translations: Record<string, [string, string]> = {
  hamburg: ["Port logistics, container transport, haulage companies, industrial areas and fleets play a major role in Hamburg. Fast, direct handling matters for businesses with trucks, semi-trailers and commercial vehicles.", "À Hamburg, logistique portuaire, conteneurs, transporteurs, zones d'activité et flottes jouent un rôle majeur. Une démarche rapide et directe compte pour les entreprises disposant de camions, semi-remorques et utilitaires."],
  berlin: ["Berlin and the capital region combine delivery traffic, construction, service fleets, dealers and large business fleets. We buy commercial vehicles directly from Berlin and its surrounding area.", "Berlin et sa région réunissent livraisons, construction, flottes de service, négociants et grandes flottes d'entreprise. Nous achetons directement les utilitaires de Berlin et des alentours."],
  hannover: ["Centrally located in Lower Saxony, Hannover is relevant for truck purchases through its trade fairs, wholesale businesses, logistics routes and regional commercial fleets.", "Au centre de la Basse-Saxe, Hannover est un lieu pertinent pour le rachat de camions grâce aux salons, au commerce de gros, aux axes logistiques et aux flottes professionnelles."],
  bremen: ["Bremen is shaped by its port economy, industry, trade and vehicle logistics. Trucks, semi-trailers and fleets from Bremen can be offered directly to WAW.", "Bremen est marquée par le port, l'industrie, le commerce et la logistique automobile. Camions, semi-remorques et flottes de Bremen peuvent être proposés directement à WAW."],
  luebeck: ["As a Baltic port city, Lübeck is an important transport hub for trade, haulage and commercial vehicles in Schleswig-Holstein.", "Ville portuaire de la Baltique, Lübeck est un carrefour important pour le commerce, le transport et les utilitaires du Schleswig-Holstein."],
  kiel: ["Kiel combines a port, a state capital, commerce and regional transport routes. WAW handles truck and commercial vehicle inquiries in Kiel and the surrounding area.", "Kiel réunit port, capitale régionale, activités économiques et transports régionaux. WAW répond aux demandes de rachat de camions et d'utilitaires à Kiel et aux alentours."],
  rostock: ["Rostock is a major port and logistics centre in northeastern Germany. Trucks, semi-trailers, vans and fleets from local businesses and the port economy are particularly relevant.", "Rostock est un grand centre portuaire et logistique du nord-est. Camions, semi-remorques, fourgons et flottes des entreprises locales et portuaires y sont particulièrement présents."],
  schwerin: ["Located between Hamburg, Lübeck and Rostock, Schwerin is relevant for regional transport, construction businesses and company fleets in Mecklenburg-Western Pomerania.", "Située entre Hamburg, Lübeck et Rostock, Schwerin est pertinente pour les transports régionaux, le bâtiment et les flottes d'entreprise de Mecklembourg-Poméranie-Occidentale."],
  muenchen: ["Munich and southern Bavaria have a strong economy, construction, trade, commerce and business fleets. We buy vehicles directly from Munich and the region.", "Munich et la Bavière du Sud se distinguent par leur économie, la construction, le commerce et les flottes d'entreprise. Nous achetons directement les véhicules de Munich et de sa région."],
  frankfurt: ["Frankfurt am Main is a strong location for commercial vehicle inquiries, with its airport, trade fairs, Rhine-Main logistics and business fleets.", "Frankfurt am Main est un lieu important pour les utilitaires grâce à son aéroport, ses salons, la logistique Rhin-Main et les flottes professionnelles."],
  koeln: ["Centrally located in the Rhineland, Cologne combines trade fairs, commerce, transport routes and commercial fleets. WAW professionally buys trucks and commercial vehicles from Cologne.", "Au centre de la Rhénanie, Cologne réunit salons, commerce, axes de transport et flottes professionnelles. WAW rachète les camions et utilitaires de Cologne."],
  duesseldorf: ["Düsseldorf is a central location in the Rhine-Ruhr region with many business fleets, service companies, dealers and commercial vehicle stocks.", "Düsseldorf est un centre de la région Rhin-Ruhr avec de nombreuses flottes d'entreprise, prestataires, négociants et stocks de véhicules professionnels."],
  dortmund: ["Dortmund is a logistics hub in the Ruhr area with haulage companies, trade, business parks and regional commercial fleets.", "Dortmund est un pôle logistique de la Ruhr avec transporteurs, commerce, zones d'activité et flottes professionnelles régionales."],
  essen: ["In the centre of the Ruhr area, Essen is a relevant market for commercial vehicle purchases through its services, industry, commerce and fleet vehicles.", "Au centre de la Ruhr, Essen constitue un marché pertinent pour le rachat d'utilitaires grâce aux services, à l'industrie, au commerce et aux flottes."],
  stuttgart: ["Stuttgart and the Neckar region are shaped by industry, automotive businesses, suppliers and skilled trades. Commercial vehicles and vans from the region are particularly relevant.", "Stuttgart et la région du Neckar sont marquées par l'industrie, l'automobile, les équipementiers et l'artisanat. Les utilitaires et fourgons de la région y occupent une place importante."],
  leipzig: ["Leipzig is a growing business and logistics centre in central Germany with freight transport, trade, business parks and fleets.", "Leipzig est un centre économique et logistique en croissance en Allemagne centrale, avec fret, commerce, zones d'activité et flottes."],
  nuernberg: ["Centrally located in Franconia, Nuremberg is relevant for truck purchases through its industry, commerce, trade fairs and southern German transport routes.", "Au centre de la Franconie, Nuremberg est pertinente pour le rachat de camions grâce à l'industrie, au commerce, aux salons et aux axes de transport du sud de l'Allemagne."],
};

export function cityFocus(city: City, lang: Locale): string {
  const language = contentLocale(lang);
  if (language === "de") return regionalText(city.localFocus, lang);
  if (language !== "en" && language !== "fr") {
    const index = focusSlugs.indexOf(city.slug as (typeof focusSlugs)[number]);
    const focus = additionalFocus[language][index];
    if (!focus) throw new Error(`Missing city focus translation: ${city.slug}/${lang}`);
    return focus;
  }
  const translation = translations[city.slug];
  if (!translation) throw new Error(`Missing city focus translation: ${city.slug}`);
  return translation[language === "en" ? 0 : 1];
}
