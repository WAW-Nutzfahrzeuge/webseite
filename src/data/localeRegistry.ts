export const supportedLocales = ["de", "en", "fr", "nl", "nl-BE", "pl", "es", "it", "de-AT", "cs", "de-CH"] as const;
export type Locale = typeof supportedLocales[number];
export type BaseLocale = "de" | "en" | "fr" | "nl" | "pl" | "es" | "it" | "cs";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && supportedLocales.includes(value as Locale);
}

export function contentLocale(locale: Locale): BaseLocale {
  return locale === "de-AT" || locale === "de-CH" ? "de" : locale === "nl-BE" ? "nl" : locale;
}

function swissCopy<T>(value: T): T {
  if (typeof value === "string") return value.replace(/ß/g, "ss").replace(/ẞ/g, "SS") as T;
  if (Array.isArray(value)) return value.map(swissCopy) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, swissCopy(item)])) as T;
  return value;
}

export function expandRegionalLocales<T>(base: Record<BaseLocale, T>): Record<Locale, T> {
  return { ...base, "de-AT": base.de, "de-CH": swissCopy(base.de), "nl-BE": base.nl };
}

export const localeMeta: Record<Locale, { label: string; short: string; flag: string; og: string; number: string }> = {
  de: { label: "Deutsch", short: "DE", flag: "de", og: "de_DE", number: "de-DE" },
  en: { label: "English", short: "EN", flag: "us", og: "en_GB", number: "en-GB" },
  fr: { label: "Français", short: "FR", flag: "fr", og: "fr_FR", number: "fr-FR" },
  nl: { label: "Nederlands", short: "NL", flag: "nl", og: "nl_NL", number: "nl-NL" },
  "nl-BE": { label: "Nederlands (België)", short: "BE", flag: "be", og: "nl_BE", number: "nl-BE" },
  pl: { label: "Polski", short: "PL", flag: "pl", og: "pl_PL", number: "pl-PL" },
  es: { label: "Español", short: "ES", flag: "es", og: "es_ES", number: "es-ES" },
  it: { label: "Italiano", short: "IT", flag: "it", og: "it_IT", number: "it-IT" },
  "de-AT": { label: "Deutsch (Österreich)", short: "AT", flag: "at", og: "de_AT", number: "de-AT" },
  cs: { label: "Čeština", short: "CZ", flag: "cz", og: "cs_CZ", number: "cs-CZ" },
  "de-CH": { label: "Deutsch (Schweiz)", short: "CH", flag: "ch", og: "de_CH", number: "de-CH" },
};

export const accessibilityCopy = expandRegionalLocales({
  de: { navigation: "Hauptnavigation", open: "Menü öffnen", close: "Menü schließen", hours: "Mo–Fr 08:30–17:30", skip: "Zum Inhalt" },
  en: { navigation: "Main navigation", open: "Open menu", close: "Close menu", hours: "Mon–Fri 08:30–17:30", skip: "Skip to content" },
  fr: { navigation: "Navigation principale", open: "Ouvrir le menu", close: "Fermer le menu", hours: "Lun–ven 08:30–17:30", skip: "Aller au contenu" },
  nl: { navigation: "Hoofdnavigatie", open: "Menu openen", close: "Menu sluiten", hours: "Ma–vr 08:30–17:30", skip: "Naar inhoud" },
  pl: { navigation: "Nawigacja główna", open: "Otwórz menu", close: "Zamknij menu", hours: "Pon.–pt. 08:30–17:30", skip: "Przejdź do treści" },
  es: { navigation: "Navegación principal", open: "Abrir menú", close: "Cerrar menú", hours: "Lun.–vie. 08:30–17:30", skip: "Ir al contenido" },
  it: { navigation: "Navigazione principale", open: "Apri menu", close: "Chiudi menu", hours: "Lun–ven 08:30–17:30", skip: "Vai al contenuto" },
  cs: { navigation: "Hlavní navigace", open: "Otevřít menu", close: "Zavřít menu", hours: "Po–pá 08:30–17:30", skip: "Přejít k obsahu" },
});
