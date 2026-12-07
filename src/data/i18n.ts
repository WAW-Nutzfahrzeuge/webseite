import { supportedLocales, localeMeta, isLocale, expandRegionalLocales, type Locale } from "./localeRegistry.ts";
export type { Locale } from "./localeRegistry.ts";

export const defaultLocale: Locale = "de";
export const locales: Locale[] = [...supportedLocales];

export const localeLabels = Object.fromEntries(locales.map(locale => [locale, localeMeta[locale].label])) as Record<Locale, string>;

export const localeShortLabels = Object.fromEntries(locales.map(locale => [locale, localeMeta[locale].short])) as Record<Locale, string>;

const originalRoutes = {
  home: { de: "/", en: "/en", fr: "/fr" },
  about: { de: "/ueber-uns", en: "/en/about", fr: "/fr/a-propos" },
  services: { de: "/leistungen", en: "/en/services", fr: "/fr/services" },
  process: { de: "/ablauf", en: "/en/process", fr: "/fr/processus" },
  vehicles: { de: "/fahrzeuge", en: "/en/vehicles", fr: "/fr/vehicules" },
  locations: { de: "/standorte", en: "/en/locations", fr: "/fr/implantations" },
  contact: { de: "/kontakt", en: "/en/contact", fr: "/fr/contact" },
  legalNotice: { de: "/impressum", en: "/en/legal-notice", fr: "/fr/mentions-legales" },
  privacy: { de: "/datenschutz", en: "/en/privacy-policy", fr: "/fr/confidentialite" },
  terms: { de: "/agb", en: "/en/terms", fr: "/fr/cgv" },
} as const;

const translatedSlugs = {
  nl: ["", "over-ons", "diensten", "werkwijze", "voertuigen", "regios", "contact", "colofon", "privacy", "voorwaarden"],
  pl: ["", "o-nas", "uslugi", "przebieg", "pojazdy", "regiony", "kontakt", "informacje-prawne", "prywatnosc", "warunki"],
  es: ["", "nosotros", "servicios", "proceso", "vehiculos", "regiones", "contacto", "aviso-legal", "privacidad", "condiciones"],
  it: ["", "chi-siamo", "servizi", "procedura", "veicoli", "regioni", "contatti", "note-legali", "privacy", "condizioni"],
  cs: ["", "o-nas", "sluzby", "postup", "vozidla", "regiony", "kontakt", "pravni-udaje", "soukromi", "podminky"],
};
export const routeMap = Object.fromEntries(Object.entries(originalRoutes).map(([key, original], index) => {
  const paths = { ...original } as Record<Locale, string>;
  for (const locale of locales.filter(l => !["de", "en", "fr"].includes(l))) {
    const slug = locale === "de-AT" || locale === "de-CH" ? original.de.replace(/^\//, "") : translatedSlugs[locale === "nl-BE" ? "nl" : locale as keyof typeof translatedSlugs][index];
    paths[locale] = `/${locale}${slug ? `/${slug}` : ""}`;
  }
  return [key, paths];
})) as Record<keyof typeof originalRoutes, Record<Locale, string>>;

export type RouteKey = keyof typeof routeMap;
export type StaticRouteKey = Exclude<RouteKey, "home">;

export const routeSlugAliases: Record<StaticRouteKey, string[]> = {
  about: ["about", "a-propos", "ueber-uns"],
  services: ["services", "leistungen"],
  process: ["process", "processus", "ablauf"],
  vehicles: ["vehicles", "vehicules", "fahrzeuge"],
  locations: ["locations", "implantations", "standorte"],
  contact: ["contact", "kontakt"],
  legalNotice: ["legal-notice", "mentions-legales", "impressum"],
  privacy: ["privacy-policy", "confidentialite", "datenschutz"],
  terms: ["terms", "cgv", "agb"],
};

export const cityRoutePrefixes: Record<Locale, string> = {
  de: "/lkw-verkaufen",
  en: "/en/sell-trucks",
  fr: "/fr/vendre-camion",
  nl: "/nl/vrachtwagen-verkopen",
  "nl-BE": "/nl-BE/vrachtwagen-verkopen",
  pl: "/pl/sprzedaz-ciezarowek",
  es: "/es/vender-camion",
  it: "/it/vendere-camion",
  "de-AT": "/de-AT/lkw-verkaufen",
  cs: "/cs/prodat-nakladni-auto",
  "de-CH": "/de-CH/lkw-verkaufen",
};

const originalUi = {
  de: {
    language: "Sprache",
    home: "Startseite",
    about: "Über uns",
    services: "Leistungen",
    allServices: "Alle Leistungen",
    process: "Ablauf",
    vehicles: "Was wir ankaufen",
    locations: "Ankaufgebiete",
    allLocations: "Alle Ankaufgebiete",
    contact: "Kontakt",
    startInquiry: "Fahrzeug anbieten",
    call: "Anrufen",
    writeWhatsapp: "WhatsApp schreiben",
    serviceLinks: {
      lkw: "LKW Ankauf",
      nutzfahrzeuge: "Nutzfahrzeuge Ankauf",
      sattelzugmaschinen: "Sattelzugmaschinen Ankauf",
      auflieger: "Auflieger Ankauf",
      anhaenger: "Anhänger Ankauf",
      transporter: "Transporter Ankauf",
      baumaschinen: "Baumaschinen Ankauf",
      fuhrpark: "Fuhrpark Ankauf",
    },
    footerText:
      "WAW kauft LKW, Nutzfahrzeuge, Anhänger, Auflieger, Baumaschinen und Fuhrparks direkt an.",
    regions: "Regionen",
    company: "Unternehmen",
    legal: "Rechtliches",
    legalNotice: "Impressum",
    privacy: "Datenschutz",
    terms: "AGB",
    sellTrucksCity: "LKW verkaufen",
  },
  en: {
    language: "Language",
    home: "Home",
    about: "About us",
    services: "Services",
    allServices: "All services",
    process: "Process",
    vehicles: "Vehicles we buy",
    locations: "Coverage",
    allLocations: "All purchase areas",
    contact: "Contact",
    startInquiry: "Start inquiry",
    call: "Call",
    writeWhatsapp: "Write on WhatsApp",
    serviceLinks: {
      lkw: "Truck purchase",
      nutzfahrzeuge: "Commercial vehicle purchase",
      sattelzugmaschinen: "Tractor unit purchase",
      auflieger: "Semi-trailer purchase",
      anhaenger: "Trailer purchase",
      transporter: "Van purchase",
      baumaschinen: "Construction machinery purchase",
      fuhrpark: "Fleet purchase",
    },
    footerText:
      "WAW is your partner for purchasing trucks, commercial vehicles, trailers, semi-trailers, construction machinery and fleets.",
    regions: "Regions",
    company: "Company",
    legal: "Legal",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    terms: "Terms",
    sellTrucksCity: "Sell trucks",
  },
  fr: {
    language: "Langue",
    home: "Accueil",
    about: "À propos",
    services: "Services",
    allServices: "Tous les services",
    process: "Processus",
    vehicles: "Véhicules rachetés",
    locations: "Zones de rachat",
    allLocations: "Toutes les zones de rachat",
    contact: "Contact",
    startInquiry: "Démarrer une demande",
    call: "Appeler",
    writeWhatsapp: "Écrire sur WhatsApp",
    serviceLinks: {
      lkw: "Rachat de camions",
      nutzfahrzeuge: "Rachat de véhicules utilitaires",
      sattelzugmaschinen: "Rachat de tracteurs routiers",
      auflieger: "Rachat de semi-remorques",
      anhaenger: "Rachat de remorques",
      transporter: "Rachat de fourgons",
      baumaschinen: "Rachat de machines de chantier",
      fuhrpark: "Rachat de flottes",
    },
    footerText:
      "WAW est votre interlocuteur pour le rachat de camions, véhicules utilitaires, remorques, semi-remorques, machines de chantier et flottes.",
    regions: "Régions",
    company: "Entreprise",
    legal: "Mentions légales",
    legalNotice: "Mentions légales",
    privacy: "Confidentialité",
    terms: "CGV",
    sellTrucksCity: "Vendre un camion",
  },
} as const;

function makeUi(words: string[], services: string[], footerText: string) {
  const [language, home, about, service, allServices, process, vehicles, locations, allLocations, contact, startInquiry, call, writeWhatsapp, regions, company, legal, legalNotice, privacy, terms, sellTrucksCity] = words;
  return { language, home, about, services: service, allServices, process, vehicles, locations, allLocations, contact, startInquiry, call, writeWhatsapp, footerText, regions, company, legal, legalNotice, privacy, terms, sellTrucksCity,
    serviceLinks: Object.fromEntries(Object.keys(originalUi.en.serviceLinks).map((key, index) => [key, services[index]])) as Record<keyof typeof originalUi.en.serviceLinks, string>,
  };
}

export const ui = expandRegionalLocales({
  ...originalUi,
  nl: makeUi(["Taal", "Home", "Over ons", "Diensten", "Alle diensten", "Werkwijze", "Wat wij inkopen", "Inkoopregio’s", "Alle inkoopregio’s", "Contact", "Voertuig aanbieden", "Bellen", "WhatsApp sturen", "Regio’s", "Bedrijf", "Juridisch", "Colofon", "Privacy", "Voorwaarden", "Vrachtwagen verkopen"], ["Vrachtwageninkoop", "Bedrijfsvoertuigen", "Trekkers", "Opleggers", "Aanhangwagens", "Bestelwagens", "Bouwmachines", "Wagenparken"], "Wij kopen vrachtwagens, bedrijfsvoertuigen, aanhangwagens, opleggers, bouwmachines en wagenparken rechtstreeks in."),
  pl: makeUi(["Język", "Strona główna", "O nas", "Usługi", "Wszystkie usługi", "Przebieg", "Jakie pojazdy kupujemy", "Regiony skupu", "Wszystkie regiony", "Kontakt", "Zaproponuj pojazd", "Zadzwoń", "Napisz na WhatsApp", "Regiony", "Firma", "Informacje prawne", "Dane firmy", "Prywatność", "Warunki", "Sprzedaż ciężarówki"], ["Skup ciężarówek", "Skup pojazdów użytkowych", "Skup ciągników siodłowych", "Skup naczep", "Skup przyczep", "Skup samochodów dostawczych", "Skup maszyn budowlanych", "Skup flot"], "Kupujemy bezpośrednio ciężarówki, pojazdy użytkowe, przyczepy, naczepy, maszyny budowlane i floty."),
  es: makeUi(["Idioma", "Inicio", "Nosotros", "Servicios", "Todos los servicios", "Proceso", "Qué vehículos compramos", "Zonas de compra", "Todas las zonas", "Contacto", "Ofrecer vehículo", "Llamar", "Escribir por WhatsApp", "Regiones", "Empresa", "Información legal", "Aviso legal", "Privacidad", "Condiciones", "Vender camión"], ["Compra de camiones", "Vehículos comerciales", "Cabezas tractoras", "Semirremolques", "Remolques", "Furgonetas", "Maquinaria de construcción", "Flotas"], "Compramos directamente camiones, vehículos comerciales, remolques, semirremolques, maquinaria de construcción y flotas."),
  it: makeUi(["Lingua", "Home", "Chi siamo", "Servizi", "Tutti i servizi", "Procedura", "Quali veicoli acquistiamo", "Zone di acquisto", "Tutte le zone", "Contatti", "Proponi un veicolo", "Chiama", "Scrivi su WhatsApp", "Regioni", "Azienda", "Informazioni legali", "Note legali", "Privacy", "Condizioni", "Vendere un camion"], ["Acquisto camion", "Veicoli commerciali", "Trattori stradali", "Semirimorchi", "Rimorchi", "Furgoni", "Macchine edili", "Flotte"], "Acquistiamo direttamente camion, veicoli commerciali, rimorchi, semirimorchi, macchine edili e flotte."),
  cs: makeUi(["Jazyk", "Úvod", "O nás", "Služby", "Všechny služby", "Postup", "Jaká vozidla vykupujeme", "Oblasti výkupu", "Všechny oblasti", "Kontakt", "Nabídnout vozidlo", "Zavolat", "Napsat na WhatsApp", "Regiony", "Společnost", "Právní informace", "Údaje o společnosti", "Soukromí", "Podmínky", "Prodat nákladní auto"], ["Výkup nákladních aut", "Užitková vozidla", "Tahače", "Návěsy", "Přívěsy", "Dodávky", "Stavební stroje", "Vozové parky"], "Přímo vykupujeme nákladní a užitková vozidla, přívěsy, návěsy, stavební stroje a vozové parky."),
});

export function localizePath(route: RouteKey, locale: Locale): string {
  return routeMap[route][locale];
}

export function localizeCityPath(slug: string, locale: Locale): string {
  return `${cityRoutePrefixes[locale]}/${slug}`;
}

export function withTrailingSlash(path: string): string {
  return path === "/" ? "/" : path.replace(/\/$/, "");
}

export function getRouteKeyFromPath(pathname: string): RouteKey | null {
  const cleanPath = withTrailingSlash(pathname);
  for (const key of Object.keys(routeMap) as RouteKey[]) {
    if (Object.values(routeMap[key]).some((path) => withTrailingSlash(path) === cleanPath)) {
      return key;
    }
  }

  for (const locale of locales.filter((entry) => entry !== "de")) {
    const prefix = `/${locale}/`;
    if (!cleanPath.startsWith(prefix)) continue;

    const slug = cleanPath.slice(prefix.length);
    for (const key of Object.keys(routeSlugAliases) as StaticRouteKey[]) {
      if (routeSlugAliases[key].includes(slug)) return key;
    }
  }

  return null;
}

export function getCitySlugFromPath(pathname: string): string | null {
  const cleanPath = withTrailingSlash(pathname);
  for (const prefix of Object.values(cityRoutePrefixes)) {
    const cleanPrefix = withTrailingSlash(prefix);
    if (cleanPath.startsWith(`${cleanPrefix}/`)) {
      return cleanPath.slice(cleanPrefix.length + 1).split("/")[0] || null;
    }
  }
  return null;
}

export function getLocalizedEquivalentPath(pathname: string, locale: Locale): string {
  if (pathname.replace(/\/$/, "") === "/danke" || locales.some(entry => pathname.replace(/\/$/, "") === `/${entry}/danke`)) {
    return locale === "de" ? "/danke" : `/${locale}/danke`;
  }
  const citySlug = getCitySlugFromPath(pathname);
  if (citySlug) return localizeCityPath(citySlug, locale);

  const stateSlug = getStateSlugFromPath(pathname);
  if (stateSlug) return `${localizePath("locations", locale)}/${stateSlug}`;

  const routeKey = getRouteKeyFromPath(pathname);
  if (routeKey) return localizePath(routeKey, locale);

  return localizePath("home", locale);
}

export function getAlternates(pathname: string) {
  if (!getRouteKeyFromPath(pathname) && !getCitySlugFromPath(pathname) && !getStateSlugFromPath(pathname)) return [];
  return locales.map((locale) => ({
    locale,
    href: getLocalizedEquivalentPath(pathname, locale),
  }));
}

export function getStateSlugFromPath(pathname: string): string | null {
  const cleanPath = withTrailingSlash(pathname);
  for (const prefix of Object.values(routeMap.locations)) {
    if (cleanPath.startsWith(`${prefix}/`)) {
      return cleanPath.slice(prefix.length + 1).split("/")[0] || null;
    }
  }
  return null;
}

export function getLocaleFromPath(pathname: string): Locale {
  const cleanPath = withTrailingSlash(pathname);
  const prefix = cleanPath.split("/")[1];
  return isLocale(prefix) ? prefix : "de";
}
