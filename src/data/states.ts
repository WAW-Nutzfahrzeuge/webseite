import type { Locale } from "./i18n";
import { contentLocale, expandRegionalLocales } from "./localeRegistry";
import { regionalText } from "./locations";

const stateKeys = ["title","description","kicker","heading","intro","note","overview","pages","worldwide","regional","citiesHeading","citiesIntro","reachable","purchaseKicker","reachableText","listKicker","listTitle","alphabetical","listText","finalKicker","finalTitle","finalText"] as const;
function additionalStateCopy(name: string) {
  const rows = {
  "nl": [
    "Vrachtwagens inkopen {name} | Bedrijfsvoertuigen aanbieden | WAW",
    "Verkoop vrachtwagens in {name}. WAW koopt bedrijfsvoertuigen, opleggers, aanhangers, bestelwagens, bouwmachines en wagenparken rechtstreeks.",
    "AANKOOPGEBIED {name}",
    "Vrachtwagens inkopen in {name}.",
    "We kopen vrachtwagens, bedrijfsvoertuigen, opleggers, aanhangers, bestelwagens, bouwmachines en wagenparken in {name} rechtstreeks. Kies uw stad of stuur ons direct uw voertuiggegevens.",
    "Ons bedrijf is gevestigd in Talkau. Deze steden zijn aankoopgebieden, geen vestigingen. Ook beschadigde, oudere of niet-rijdende voertuigen kunt u aanbieden.",
    "Overzicht {name}",
    "Stadspagina’s",
    "Wereldwijde aankoop",
    "REGIONALE STADSPAGINA’S",
    "Vrachtwagens verkopen in {name}",
    "Vind de juiste regionale pagina om een vrachtwagen, oplegger, bestelwagen, bouwmachine of meerdere voertuigen te verkopen.",
    "Vanuit uw regio rechtstreeks bereikbaar.",
    "VRACHTWAGENINKOOP {name}",
    "Eén trekker, oplegger, bestelwagen, bouwmachine of een compleet wagenpark: bied voertuigen uit {name} rechtstreeks aan en bespreek de verdere afhandeling met ons.",
    "STEDENOVERZICHT",
    "Steden in {name}",
    "Alfabetische selectie:",
    "De volledige lijst vindt u hierboven. Ook buiten deze plaatsen kunt u voertuigen aanbieden.",
    "VOERTUIG VERKOPEN?",
    "Bied nu een bedrijfsvoertuig uit {name} aan.",
    "Stuur ons de belangrijkste voertuiggegevens. We nemen zo snel mogelijk contact op om de volgende stappen af te spreken."
  ],
  "pl": [
    "Skup ciężarówek {name} | Zaoferuj pojazdy użytkowe | WAW",
    "Sprzedaj ciężarówki w regionie {name}. WAW kupuje bezpośrednio pojazdy użytkowe, naczepy, przyczepy, samochody dostawcze, maszyny budowlane i floty.",
    "OBSZAR SKUPU {name}",
    "Skup ciężarówek: {name}.",
    "Kupujemy bezpośrednio ciężarówki, pojazdy użytkowe, naczepy, przyczepy, samochody dostawcze, maszyny budowlane i floty w regionie {name}. Wybierz miasto lub prześlij dane pojazdu.",
    "Nasza firma ma siedzibę w Talkau. Wymienione miasta to obszary skupu, nie oddziały. Możesz zaoferować również pojazdy uszkodzone, starsze lub niesprawne.",
    "Przegląd: {name}",
    "Strony miast",
    "Skup na całym świecie",
    "REGIONALNE STRONY MIAST",
    "Sprzedaż ciężarówek: {name}",
    "Znajdź odpowiednią stronę regionalną, aby sprzedać ciężarówkę, naczepę, samochód dostawczy, maszynę budowlaną lub kilka pojazdów.",
    "Bezpośredni kontakt z Twojego regionu.",
    "SKUP CIĘŻARÓWEK {name}",
    "Pojedynczy ciągnik siodłowy, naczepa, samochód dostawczy, maszyna budowlana lub cała flota: zaoferuj pojazdy z regionu {name} bezpośrednio i uzgodnij z nami dalsze kroki.",
    "PRZEGLĄD MIAST",
    "Miasta w regionie {name}",
    "Wybór alfabetyczny:",
    "Pełna lista znajduje się powyżej. Możesz oferować pojazdy także spoza tych miejscowości.",
    "SPRZEDAJESZ POJAZD?",
    "Zaoferuj pojazd użytkowy z regionu {name}.",
    "Prześlij najważniejsze dane pojazdu. Skontaktujemy się jak najszybciej, aby uzgodnić kolejne kroki."
  ],
  "es": [
    "Compra de camiones {name} | Ofrecer vehículos industriales | WAW",
    "Venda camiones en {name}. WAW compra directamente vehículos industriales, semirremolques, remolques, furgonetas, maquinaria de construcción y flotas.",
    "ZONA DE COMPRA {name}",
    "Compra de camiones en {name}.",
    "Compramos directamente camiones, vehículos industriales, semirremolques, remolques, furgonetas, maquinaria de construcción y flotas en {name}. Seleccione su ciudad o envíenos los datos del vehículo.",
    "Nuestra empresa tiene su sede en Talkau. Estas ciudades son zonas de compra, no sucursales. También puede ofrecer vehículos dañados, antiguos o que no circulan.",
    "Resumen de {name}",
    "Páginas de ciudades",
    "Compra en todo el mundo",
    "PÁGINAS DE CIUDADES DE LA REGIÓN",
    "Vender camiones en {name}",
    "Encuentre la página regional para vender un camión, semirremolque, furgoneta, máquina de construcción o varios vehículos.",
    "Contacto directo desde su región.",
    "COMPRA DE CAMIONES {name}",
    "Una tractora, un semirremolque, una furgoneta, una máquina de construcción o una flota completa: ofrezca vehículos de {name} directamente y acuerde con nosotros los siguientes pasos.",
    "RESUMEN DE CIUDADES",
    "Ciudades en {name}",
    "Selección alfabética:",
    "La lista completa está arriba. También puede ofrecer vehículos de otras localidades.",
    "¿VENDE UN VEHÍCULO?",
    "Ofrezca un vehículo industrial de {name}.",
    "Envíenos los datos principales del vehículo. Le contactaremos lo antes posible para acordar los siguientes pasos."
  ],
  "it": [
    "Acquisto camion {name} | Proporre veicoli commerciali | WAW",
    "Vendete camion a {name}. WAW acquista direttamente veicoli commerciali, semirimorchi, rimorchi, furgoni, macchine edili e flotte.",
    "ZONA DI ACQUISTO {name}",
    "Acquisto camion a {name}.",
    "Acquistiamo direttamente camion, veicoli commerciali, semirimorchi, rimorchi, furgoni, macchine edili e flotte a {name}. Selezionate la città o inviateci i dati del veicolo.",
    "La nostra azienda ha sede a Talkau. Queste città sono zone di acquisto, non filiali. Potete proporre anche veicoli danneggiati, datati o non marcianti.",
    "Panoramica di {name}",
    "Pagine delle città",
    "Acquisto in tutto il mondo",
    "PAGINE DELLE CITTÀ DELLA REGIONE",
    "Vendere camion a {name}",
    "Trovate la pagina regionale per vendere un camion, semirimorchio, furgone, macchina edile o più veicoli.",
    "Contatto diretto dalla vostra regione.",
    "ACQUISTO CAMION {name}",
    "Un trattore stradale, un semirimorchio, un furgone, una macchina edile o una flotta completa: proponete veicoli da {name} direttamente e concordate con noi i prossimi passi.",
    "PANORAMICA DELLE CITTÀ",
    "Città di {name}",
    "Selezione alfabetica:",
    "L’elenco completo è riportato sopra. Potete proporre veicoli anche da altre località.",
    "VENDETE UN VEICOLO?",
    "Proponete un veicolo commerciale da {name}.",
    "Inviateci i dati principali del veicolo. Vi ricontatteremo al più presto per concordare i prossimi passi."
  ],
  "cs": [
    "Výkup nákladních vozidel {name} | Nabídněte užitková vozidla | WAW",
    "Prodejte nákladní vozidla v regionu {name}. WAW přímo kupuje užitková vozidla, návěsy, přívěsy, dodávky, stavební stroje a vozové parky.",
    "OBLAST VÝKUPU {name}",
    "Výkup nákladních vozidel: {name}.",
    "Přímo kupujeme nákladní a užitková vozidla, návěsy, přívěsy, dodávky, stavební stroje a vozové parky v regionu {name}. Vyberte město nebo nám pošlete údaje o vozidle.",
    "Naše firma sídlí v Talkau. Tato města jsou oblasti výkupu, nikoli pobočky. Nabídnout můžete i poškozená, starší nebo nepojízdná vozidla.",
    "Přehled: {name}",
    "Stránky měst",
    "Výkup po celém světě",
    "REGIONÁLNÍ STRÁNKY MĚST",
    "Prodej nákladních vozidel: {name}",
    "Najděte regionální stránku pro prodej nákladního vozidla, návěsu, dodávky, stavebního stroje nebo více vozidel.",
    "Přímý kontakt z vašeho regionu.",
    "VÝKUP NÁKLADNÍCH VOZIDEL {name}",
    "Jeden tahač, návěs, dodávka, stavební stroj nebo celý vozový park: nabídněte vozidla z regionu {name} přímo a domluvte s námi další postup.",
    "PŘEHLED MĚST",
    "Města v regionu {name}",
    "Abecední výběr:",
    "Úplný seznam najdete výše. Nabídnout můžete i vozidla z jiných míst.",
    "PRODÁVÁTE VOZIDLO?",
    "Nabídněte užitkové vozidlo z regionu {name}.",
    "Pošlete nám hlavní údaje o vozidle. Ozveme se co nejdříve a domluvíme další postup."
  ]
};
  const build = (values: string[]) => Object.fromEntries(stateKeys.map((key, index) => [key, values[index].replaceAll("{name}", key === "kicker" || key === "purchaseKicker" ? name.toUpperCase() : name)])) as Record<(typeof stateKeys)[number], string>;
  return { nl: build(rows.nl), pl: build(rows.pl), es: build(rows.es), it: build(rows.it), cs: build(rows.cs) };
}

export function stateCopy(lang: Locale, name: string) {
  name = stateName(name, lang);
  const copy = expandRegionalLocales({
    de: {
      title: `LKW Ankauf ${name} | Nutzfahrzeuge anbieten | WAW`,
      description: `LKW in ${name} verkaufen? WAW kauft Nutzfahrzeuge, Auflieger, Anhänger, Transporter, Baumaschinen und Fuhrparks direkt an.`,
      kicker: `ANKAUFGEBIET ${name.toUpperCase()}`,
      heading: `LKW Ankauf in ${name}.`,
      intro: `Wir kaufen LKW, Nutzfahrzeuge, Auflieger, Anhänger, Transporter, Baumaschinen und Fuhrparks in ${name} direkt an. Wählen Sie Ihre Stadt oder senden Sie uns direkt Ihre Fahrzeugdaten.`,
      note: "Unser Unternehmensstandort ist Talkau. Die Städte auf dieser Seite sind Ankaufgebiete, keine Niederlassungen. Auch beschädigte, ältere oder nicht fahrbereite Fahrzeuge können Sie anbieten.",
      overview: `Übersicht ${name}`,
      pages: "Stadtseiten",
      worldwide: "Weltweiter Ankauf",
      regional: "REGIONALE STADTSEITEN",
      citiesHeading: `LKW verkaufen in ${name}`,
      citiesIntro: "Finden Sie direkt die passende regionale Seite, wenn Sie einen LKW, Auflieger, Transporter, eine Baumaschine oder mehrere Fahrzeuge verkaufen möchten.",
      reachable: "Regional erreichbar, direkt mit uns verbunden.",
      purchaseKicker: `LKW ANKAUF ${name.toUpperCase()}`,
      reachableText: `Ob einzelne Zugmaschine, Auflieger, Transporter, Baumaschine oder kompletter Fuhrpark: Sie können Fahrzeuge aus ${name} direkt anbieten und die weitere Abwicklung mit uns abstimmen.`,
      listKicker: "STÄDTEÜBERSICHT",
      listTitle: `Städte in ${name}`,
      alphabetical: "Alphabetischer Auszug:",
      listText: "Die vollständige Liste finden Sie oben. Auch außerhalb dieser Orte können Sie uns Fahrzeuge anbieten.",
      finalKicker: "FAHRZEUG VERKAUFEN?",
      finalTitle: `Jetzt Nutzfahrzeug aus ${name} anbieten.`,
      finalText: "Senden Sie uns die wichtigsten Fahrzeugdaten. Wir melden uns schnellstmöglich zur weiteren Abstimmung.",
    },
    en: {
      title: `Truck purchase ${name} | Offer commercial vehicles | WAW`,
      description: `Sell trucks in ${name}. WAW directly buys commercial vehicles, semi-trailers, trailers, vans, construction machinery and fleets.`,
      kicker: `PURCHASE AREA ${name.toUpperCase()}`,
      heading: `Truck purchase in ${name}.`,
      intro: `We directly buy trucks, commercial vehicles, semi-trailers, trailers, vans, construction machinery and fleets in ${name}. Select your city or send us your vehicle details directly.`,
      note: "Our business is based in Talkau. The cities on this page are purchase areas, not branches. You can also offer damaged, older and non-running vehicles.",
      overview: `Overview ${name}`,
      pages: "City pages",
      worldwide: "Worldwide purchase",
      regional: "REGIONAL CITY PAGES",
      citiesHeading: `Sell trucks in ${name}`,
      citiesIntro: "Find the right regional page when you want to sell a truck, semi-trailer, van, construction machine or several vehicles.",
      reachable: "Reach us directly from your region.",
      purchaseKicker: `TRUCK PURCHASE ${name.toUpperCase()}`,
      reachableText: `Whether one tractor unit, semi-trailer, van, construction machine or a complete fleet: offer vehicles from ${name} directly and agree the next steps with us.`,
      listKicker: "CITY OVERVIEW",
      listTitle: `Cities in ${name}`,
      alphabetical: "Alphabetical selection:",
      listText: "The complete list is above. You can also offer vehicles outside these places.",
      finalKicker: "SELLING A VEHICLE?",
      finalTitle: `Offer a commercial vehicle from ${name}.`,
      finalText: "Send us the key vehicle details. We get back to you as soon as possible to discuss the next steps.",
    },
    fr: {
      title: `Rachat de camions ${name} | Proposer un utilitaire | WAW`,
      description: `Vendre un camion à ${name}. WAW rachète directement utilitaires, semi-remorques, remorques, fourgons, machines de chantier et flottes.`,
      kicker: `ZONE DE RACHAT ${name.toUpperCase()}`,
      heading: `Rachat de camions à ${name}.`,
      intro: `Nous achetons directement camions, utilitaires, semi-remorques, remorques, fourgons, machines de chantier et flottes à ${name}. Sélectionnez votre ville ou envoyez directement les données de votre véhicule.`,
      note: "Notre entreprise est située à Talkau. Ces villes sont des zones de rachat, pas des succursales. Vous pouvez aussi proposer des véhicules endommagés, anciens ou non roulants.",
      overview: `Vue d'ensemble ${name}`,
      pages: "Pages de villes",
      worldwide: "Rachat dans le monde entier",
      regional: "PAGES DE VILLES RÉGIONALES",
      citiesHeading: `Vendre un camion à ${name}`,
      citiesIntro: "Trouvez la page régionale adaptée pour vendre camion, semi-remorque, fourgon, machine de chantier ou plusieurs véhicules.",
      reachable: "Un contact direct depuis votre région.",
      purchaseKicker: `RACHAT DE CAMIONS ${name.toUpperCase()}`,
      reachableText: `Tracteur routier, semi-remorque, fourgon, machine de chantier ou flotte complète : proposez directement les véhicules de ${name} et convenez de la suite avec nous.`,
      listKicker: "VUE D'ENSEMBLE DES VILLES",
      listTitle: `Villes de ${name}`,
      alphabetical: "Sélection alphabétique :",
      listText: "La liste complète figure ci-dessus. Vous pouvez aussi proposer des véhicules en dehors de ces lieux.",
      finalKicker: "VENDRE UN VÉHICULE ?",
      finalTitle: `Proposez votre utilitaire de ${name}.`,
      finalText: "Envoyez les informations essentielles du véhicule. Nous vous recontactons dès que possible pour convenir de la suite.",
    },
    ...additionalStateCopy(name),
  })[lang];
  return Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, regionalText(value, lang)])) as typeof copy;
}

const cardTerms: Record<string, [string, string]> = {
  Transport: ["Transport", "Transport"],
  "Schleswig-Holstein": ["Schleswig-Holstein", "Schleswig-Holstein"],
  "Baden-Württemberg": ["Baden-Württemberg", "Bade-Wurtemberg"],
  Brandenburg: ["Brandenburg", "Brandebourg"],
  Hafen: ["Port", "Port"],
  Logistik: ["Logistics", "Logistique"],
  Nutzfahrzeuge: ["Commercial vehicles", "Utilitaires"],
  Hauptstadtregion: ["Capital region", "Région de la capitale"],
  Fuhrparks: ["Fleets", "Flottes"],
  Süddeutschland: ["Southern Germany", "Allemagne du Sud"],
  Wirtschaft: ["Economy", "Économie"],
  Rheinland: ["Rhineland", "Rhénanie"],
  Finanzmetropole: ["Financial centre", "Centre financier"],
  Industrie: ["Industry", "Industrie"],
  Gewerbe: ["Commerce", "Activités professionnelles"],
  "Rhein-Ruhr": ["Rhine-Ruhr", "Rhin-Ruhr"],
  Ruhrgebiet: ["Ruhr area", "Région de la Ruhr"],
  Unternehmensflotten: ["Business fleets", "Flottes d'entreprise"],
  Handel: ["Trade", "Commerce"],
  Wachstum: ["Growth", "Croissance"],
  Sachsen: ["Saxony", "Saxe"],
  Messe: ["Trade fairs", "Salons"],
  Franken: ["Franconia", "Franconie"],
  Transportachsen: ["Transport routes", "Axes de transport"],
  Binnenhafen: ["Inland port", "Port intérieur"],
  Schwerlastlogistik: ["Heavy haulage logistics", "Logistique de transport lourd"],
  Ostsee: ["Baltic Sea", "Mer Baltique"],
  Nordosten: ["Northeast", "Nord-est"],
  "Mecklenburg-Vorpommern": ["Mecklenburg-Western Pomerania", "Mecklembourg-Poméranie-Occidentale"],
  "Rhein-Neckar": ["Rhine-Neckar", "Rhin-Neckar"],
  Technologie: ["Technology", "Technologie"],
  Bayern: ["Bavaria", "Bavière"],
  Gewerbeflotten: ["Commercial fleets", "Flottes professionnelles"],
  "Rhein-Main": ["Rhine-Main", "Rhin-Main"],
  Westfalen: ["Westphalia", "Westphalie"],
  Grenzregion: ["Border region", "Région frontalière"],
  Niedersachsen: ["Lower Saxony", "Basse-Saxe"],
  Maschinenbau: ["Mechanical engineering", "Construction mécanique"],
  Mitteldeutschland: ["Central Germany", "Allemagne centrale"],
  Elbe: ["Elbe", "Elbe"],
  Südwesten: ["Southwest", "Sud-ouest"],
  Thüringen: ["Thuringia", "Thuringe"],
  "zentrale Lage": ["Central location", "Situation centrale"],
  Grenzverkehr: ["Cross-border traffic", "Trafic transfrontalier"],
  Nordwesten: ["Northwest", "Nord-ouest"],
  Westniedersachsen: ["Western Lower Saxony", "Basse-Saxe occidentale"],
  Ostwestfalen: ["East Westphalia", "Westphalie orientale"],
  Dienstleister: ["Service providers", "Prestataires de services"],
  "Bergisches Land": ["Bergisches Land", "Pays de Berg"],
  Nordhessen: ["Northern Hesse", "Hesse du Nord"],
  Donau: ["Danube", "Danube"],
  Ostbayern: ["Eastern Bavaria", "Bavière orientale"],
  Automotive: ["Automotive", "Automobile"],
  Flotten: ["Fleets", "Flottes"],
  Südniedersachsen: ["Southern Lower Saxony", "Basse-Saxe méridionale"],
  Norden: ["North", "Nord"],
  Fahrzeuglogistik: ["Vehicle logistics", "Logistique automobile"],
  "Hamburger Umland": ["Hamburg surroundings", "Environs de Hamburg"],
  "Metropolregion Hamburg": ["Hamburg metropolitan region", "Région métropolitaine de Hamburg"],
  "Hamburg-West": ["Western Hamburg", "Hamburg Ouest"],
  Heide: ["Heathland", "Lande"],
  Süderelbe: ["Southern Elbe region", "Région de l'Elbe Sud"],
  "Hamburg-Ost": ["Eastern Hamburg", "Hamburg Est"],
  "Hamburger Osten": ["Eastern Hamburg", "Est de Hamburg"],
  Nordheide: ["Northern heathland", "Lande du Nord"],
  "Hamburg-Süd": ["Southern Hamburg", "Hamburg Sud"],
  "Logistik südlich von Hamburg": ["Logistics south of Hamburg", "Logistique au sud de Hamburg"],
  "Zwischen Hamburg und Lübeck": ["Between Hamburg and Lübeck", "Entre Hamburg et Lübeck"],
  "Hamburger Norden": ["Northern Hamburg", "Nord de Hamburg"],
  "Hamburg-Nord": ["Northern Hamburg", "Hamburg Nord"],
  "Nord-Ostsee-Kanal": ["Kiel Canal", "Canal de Kiel"],
  Nordsee: ["North Sea", "Mer du Nord"],
  Logistikachsen: ["Logistics routes", "Axes logistiques"],
  Hessen: ["Hesse", "Hesse"],
  NRW: ["North Rhine-Westphalia", "Rhénanie-du-Nord-Westphalie"],
  "Rheinland-Pfalz": ["Rhineland-Palatinate", "Rhénanie-Palatinat"],
  Saarland: ["Saarland", "Sarre"],
  "Sachsen-Anhalt": ["Saxony-Anhalt", "Saxe-Anhalt"],
};

const additionalCardTerms: Record<string, [string, string, string, string, string]> = {
  "Hafen": [
    "Haven",
    "Port",
    "Puerto",
    "Porto",
    "Přístav"
  ],
  "Logistik": [
    "Logistiek",
    "Logistyka",
    "Logística",
    "Logistica",
    "Logistika"
  ],
  "Nutzfahrzeuge": [
    "Bedrijfsvoertuigen",
    "Pojazdy użytkowe",
    "Vehículos industriales",
    "Veicoli commerciali",
    "Užitková vozidla"
  ],
  "Hauptstadtregion": [
    "Hoofdstedelijke regio",
    "Region stołeczny",
    "Región de la capital",
    "Regione della capitale",
    "Region hlavního města"
  ],
  "Fuhrparks": [
    "Wagenparken",
    "Floty",
    "Flotas",
    "Flotte",
    "Vozové parky"
  ],
  "Süddeutschland": [
    "Zuid-Duitsland",
    "Południowe Niemcy",
    "Sur de Alemania",
    "Germania meridionale",
    "Jižní Německo"
  ],
  "Wirtschaft": [
    "Economie",
    "Gospodarka",
    "Economía",
    "Economia",
    "Hospodářství"
  ],
  "Rheinland": [
    "Rijnland",
    "Nadrenia",
    "Renania",
    "Renania",
    "Porýní"
  ],
  "Finanzmetropole": [
    "Financieel centrum",
    "Centrum finansowe",
    "Centro financiero",
    "Centro finanziario",
    "Finanční centrum"
  ],
  "Industrie": [
    "Industrie",
    "Przemysł",
    "Industria",
    "Industria",
    "Průmysl"
  ],
  "Gewerbe": [
    "Bedrijvigheid",
    "Działalność gospodarcza",
    "Actividad comercial",
    "Attività commerciali",
    "Podnikání"
  ],
  "Rhein-Ruhr": [
    "Rijn-Ruhr",
    "Ren-Ruhra",
    "Rin-Ruhr",
    "Reno-Ruhr",
    "Rýn-Rúr"
  ],
  "Ruhrgebiet": [
    "Ruhrgebied",
    "Zagłębie Ruhry",
    "Región del Ruhr",
    "Regione della Ruhr",
    "Porúří"
  ],
  "Unternehmensflotten": [
    "Bedrijfswagenparken",
    "Floty firmowe",
    "Flotas empresariales",
    "Flotte aziendali",
    "Firemní flotily"
  ],
  "Handel": [
    "Handel",
    "Handel",
    "Comercio",
    "Commercio",
    "Obchod"
  ],
  "Wachstum": [
    "Groei",
    "Rozwój",
    "Crecimiento",
    "Crescita",
    "Růst"
  ],
  "Sachsen": [
    "Saksen",
    "Saksonia",
    "Sajonia",
    "Sassonia",
    "Sasko"
  ],
  "Messe": [
    "Beurzen",
    "Targi",
    "Ferias",
    "Fiere",
    "Veletrhy"
  ],
  "Franken": [
    "Franken",
    "Frankonia",
    "Franconia",
    "Franconia",
    "Franky"
  ],
  "Transportachsen": [
    "Transportroutes",
    "Szlaki transportowe",
    "Rutas de transporte",
    "Assi di trasporto",
    "Dopravní trasy"
  ],
  "Binnenhafen": [
    "Binnenhaven",
    "Port śródlądowy",
    "Puerto interior",
    "Porto interno",
    "Vnitrozemský přístav"
  ],
  "Schwerlastlogistik": [
    "Zwaartransportlogistiek",
    "Logistyka transportu ciężkiego",
    "Logística de transporte pesado",
    "Logistica dei trasporti pesanti",
    "Logistika těžké přepravy"
  ],
  "Ostsee": [
    "Oostzee",
    "Morze Bałtyckie",
    "Mar Báltico",
    "Mar Baltico",
    "Baltské moře"
  ],
  "Nordosten": [
    "Noordoosten",
    "Północny wschód",
    "Noreste",
    "Nordest",
    "Severovýchod"
  ],
  "Mecklenburg-Vorpommern": [
    "Mecklenburg-Voor-Pommeren",
    "Meklemburgia-Pomorze Przednie",
    "Mecklemburgo-Pomerania Occidental",
    "Meclemburgo-Pomerania Anteriore",
    "Meklenbursko-Přední Pomořansko"
  ],
  "Rhein-Neckar": [
    "Rijn-Neckar",
    "Ren-Neckar",
    "Rin-Neckar",
    "Reno-Neckar",
    "Rýn-Neckar"
  ],
  "Technologie": [
    "Technologie",
    "Technologia",
    "Tecnología",
    "Tecnologia",
    "Technologie"
  ],
  "Bayern": [
    "Beieren",
    "Bawaria",
    "Baviera",
    "Baviera",
    "Bavorsko"
  ],
  "Gewerbeflotten": [
    "Bedrijfswagenparken",
    "Floty przedsiębiorstw",
    "Flotas comerciales",
    "Flotte commerciali",
    "Podnikové flotily"
  ],
  "Rhein-Main": [
    "Rijn-Main",
    "Ren-Men",
    "Rin-Meno",
    "Reno-Meno",
    "Rýn-Mohan"
  ],
  "Westfalen": [
    "Westfalen",
    "Westfalia",
    "Westfalia",
    "Vestfalia",
    "Vestfálsko"
  ],
  "Grenzregion": [
    "Grensregio",
    "Region przygraniczny",
    "Región fronteriza",
    "Regione di confine",
    "Příhraniční region"
  ],
  "Niedersachsen": [
    "Nedersaksen",
    "Dolna Saksonia",
    "Baja Sajonia",
    "Bassa Sassonia",
    "Dolní Sasko"
  ],
  "Maschinenbau": [
    "Machinebouw",
    "Budowa maszyn",
    "Ingeniería mecánica",
    "Meccanica",
    "Strojírenství"
  ],
  "Mitteldeutschland": [
    "Midden-Duitsland",
    "Środkowe Niemcy",
    "Alemania central",
    "Germania centrale",
    "Střední Německo"
  ],
  "Elbe": [
    "Elbe",
    "Łaba",
    "Elba",
    "Elba",
    "Labe"
  ],
  "Südwesten": [
    "Zuidwesten",
    "Południowy zachód",
    "Suroeste",
    "Sudovest",
    "Jihozápad"
  ],
  "Thüringen": [
    "Thüringen",
    "Turyngia",
    "Turingia",
    "Turingia",
    "Durynsko"
  ],
  "zentrale Lage": [
    "Centrale ligging",
    "Centralne położenie",
    "Ubicación central",
    "Posizione centrale",
    "Centrální poloha"
  ],
  "Grenzverkehr": [
    "Grensverkeer",
    "Ruch transgraniczny",
    "Tráfico transfronterizo",
    "Traffico transfrontaliero",
    "Přeshraniční doprava"
  ],
  "Nordwesten": [
    "Noordwesten",
    "Północny zachód",
    "Noroeste",
    "Nordovest",
    "Severozápad"
  ],
  "Westniedersachsen": [
    "West-Nedersaksen",
    "Zachodnia Dolna Saksonia",
    "Oeste de Baja Sajonia",
    "Bassa Sassonia occidentale",
    "Západní Dolní Sasko"
  ],
  "Ostwestfalen": [
    "Oost-Westfalen",
    "Wschodnia Westfalia",
    "Westfalia Oriental",
    "Vestfalia orientale",
    "Východní Vestfálsko"
  ],
  "Dienstleister": [
    "Dienstverleners",
    "Usługodawcy",
    "Empresas de servicios",
    "Fornitori di servizi",
    "Poskytovatelé služeb"
  ],
  "Bergisches Land": [
    "Bergisches Land",
    "Bergisches Land",
    "Región de Berg",
    "Regione di Berg",
    "Bergisches Land"
  ],
  "Nordhessen": [
    "Noord-Hessen",
    "Północna Hesja",
    "Norte de Hesse",
    "Assia settentrionale",
    "Severní Hesensko"
  ],
  "Donau": [
    "Donau",
    "Dunaj",
    "Danubio",
    "Danubio",
    "Dunaj"
  ],
  "Ostbayern": [
    "Oost-Beieren",
    "Wschodnia Bawaria",
    "Baviera Oriental",
    "Baviera orientale",
    "Východní Bavorsko"
  ],
  "Automotive": [
    "Automobielsector",
    "Motoryzacja",
    "Automoción",
    "Settore automobilistico",
    "Automobilový průmysl"
  ],
  "Flotten": [
    "Wagenparken",
    "Floty",
    "Flotas",
    "Flotte",
    "Flotily"
  ],
  "Südniedersachsen": [
    "Zuid-Nedersaksen",
    "Południowa Dolna Saksonia",
    "Sur de Baja Sajonia",
    "Bassa Sassonia meridionale",
    "Jižní Dolní Sasko"
  ],
  "Norden": [
    "Noorden",
    "Północ",
    "Norte",
    "Nord",
    "Sever"
  ],
  "Fahrzeuglogistik": [
    "Voertuiglogistiek",
    "Logistyka pojazdów",
    "Logística de vehículos",
    "Logistica dei veicoli",
    "Logistika vozidel"
  ],
  "Hamburger Umland": [
    "Omgeving Hamburg",
    "Okolice Hamburga",
    "Alrededores de Hamburg",
    "Dintorni di Hamburg",
    "Okolí Hamburgu"
  ],
  "Metropolregion Hamburg": [
    "Metropoolregio Hamburg",
    "Region metropolitalny Hamburga",
    "Región metropolitana de Hamburg",
    "Regione metropolitana di Hamburg",
    "Metropolitní region Hamburgu"
  ],
  "Hamburg-West": [
    "West-Hamburg",
    "Zachodni Hamburg",
    "Oeste de Hamburg",
    "Hamburg ovest",
    "Západ Hamburgu"
  ],
  "Heide": [
    "Heidelandschap",
    "Wrzosowiska",
    "Brezales",
    "Brughiera",
    "Vřesoviště"
  ],
  "Süderelbe": [
    "Zuidelijk Elbegebied",
    "Południowy region Łaby",
    "Región sur del Elba",
    "Regione meridionale dell’Elba",
    "Jižní oblast Labe"
  ],
  "Hamburg-Ost": [
    "Oost-Hamburg",
    "Wschodni Hamburg",
    "Este de Hamburg",
    "Hamburg est",
    "Východ Hamburgu"
  ],
  "Hamburger Osten": [
    "Oost-Hamburg",
    "Wschód Hamburga",
    "Este de Hamburg",
    "Zona est di Hamburg",
    "Východní část Hamburgu"
  ],
  "Nordheide": [
    "Noordelijk heidegebied",
    "Północne wrzosowiska",
    "Brezales del norte",
    "Brughiera settentrionale",
    "Severní vřesoviště"
  ],
  "Hamburg-Süd": [
    "Zuid-Hamburg",
    "Południowy Hamburg",
    "Sur de Hamburg",
    "Hamburg sud",
    "Jih Hamburgu"
  ],
  "Logistik südlich von Hamburg": [
    "Logistiek ten zuiden van Hamburg",
    "Logistyka na południe od Hamburga",
    "Logística al sur de Hamburg",
    "Logistica a sud di Hamburg",
    "Logistika jižně od Hamburgu"
  ],
  "Zwischen Hamburg und Lübeck": [
    "Tussen Hamburg en Lübeck",
    "Między Hamburgiem a Lübeck",
    "Entre Hamburg y Lübeck",
    "Tra Hamburg e Lübeck",
    "Mezi Hamburgem a Lübeckem"
  ],
  "Hamburger Norden": [
    "Noord-Hamburg",
    "Północ Hamburga",
    "Norte de Hamburg",
    "Zona nord di Hamburg",
    "Severní část Hamburgu"
  ],
  "Hamburg-Nord": [
    "Noord-Hamburg",
    "Północny Hamburg",
    "Norte de Hamburg",
    "Hamburg nord",
    "Sever Hamburgu"
  ],
  "Nord-Ostsee-Kanal": [
    "Noord-Oostzeekanaal",
    "Kanał Kiloński",
    "Canal de Kiel",
    "Canale di Kiel",
    "Kielský průplav"
  ],
  "Nordsee": [
    "Noordzee",
    "Morze Północne",
    "Mar del Norte",
    "Mare del Nord",
    "Severní moře"
  ],
  "Logistikachsen": [
    "Logistieke routes",
    "Szlaki logistyczne",
    "Rutas logísticas",
    "Assi logistici",
    "Logistické trasy"
  ],
  "Hessen": [
    "Hessen",
    "Hesja",
    "Hesse",
    "Assia",
    "Hesensko"
  ],
  "NRW": [
    "Noordrijn-Westfalen",
    "Nadrenia Północna-Westfalia",
    "Renania del Norte-Westfalia",
    "Renania Settentrionale-Vestfalia",
    "Severní Porýní-Vestfálsko"
  ],
  "Rheinland-Pfalz": [
    "Rijnland-Palts",
    "Nadrenia-Palatynat",
    "Renania-Palatinado",
    "Renania-Palatinato",
    "Porýní-Falc"
  ],
  "Saarland": [
    "Saarland",
    "Saara",
    "Sarre",
    "Saarland",
    "Sársko"
  ],
  "Sachsen-Anhalt": [
    "Saksen-Anhalt",
    "Saksonia-Anhalt",
    "Sajonia-Anhalt",
    "Sassonia-Anhalt",
    "Sasko-Anhaltsko"
  ],
  "Transport": [
    "Transport",
    "Transport",
    "Transporte",
    "Trasporto",
    "Doprava"
  ],
  "Schleswig-Holstein": [
    "Sleeswijk-Holstein",
    "Szlezwik-Holsztyn",
    "Schleswig-Holstein",
    "Schleswig-Holstein",
    "Šlesvicko-Holštýnsko"
  ],
  "Baden-Württemberg": [
    "Baden-Württemberg",
    "Badenia-Wirtembergia",
    "Baden-Wurtemberg",
    "Baden-Württemberg",
    "Bádensko-Württembersko"
  ],
  "Brandenburg": [
    "Brandenburg",
    "Brandenburgia",
    "Brandeburgo",
    "Brandeburgo",
    "Braniborsko"
  ]
};
const unchangedCardTerms = new Set(["A23", "A7", "Hamburg", "Pinneberg", "JadeWeserPort", "Berlin", "Bremen"]);

export function cityCardText(text: string, lang: Locale): string {
  const language = contentLocale(lang);
  if (language === "de") return regionalText(text, lang);
  return text.split(/(, | & )/).map((part) => {
    if (part === ", " || part === " & " || unchangedCardTerms.has(part)) return part;
    if (language === "en" || language === "fr") return cardTerms[part]?.[language === "en" ? 0 : 1] ?? part;
    const index = { nl: 0, pl: 1, es: 2, it: 3, cs: 4 }[language];
    const translated = additionalCardTerms[part]?.[index];
    if (!translated) throw new Error(`Missing city card translation: ${part}/${lang}`);
    return translated;
  }).join("");
}

export function stateName(name: string, lang: Locale): string {
  if (contentLocale(lang) === "de") return regionalText(name, lang);
  return cityCardText(name === "Nordrhein-Westfalen" ? "NRW" : name, lang);
}
