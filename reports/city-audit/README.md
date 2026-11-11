# Stadtseiten-Audit vor Deployment

Stand: 2026-11-11. Grundlage: aktuelle Projektquellen und vorhandener Build in dist/client. Keine Seiten, Links, Canonicals oder Indexierungsregeln wurden veraendert. Keine Veroeffentlichung.

## Vollstaendige Uebersicht

- cities.csv: 563 deutsche Haupt-URLs, mit Excel lesbar (UTF-8, Semikolon).
- cities.json: dieselben Ergebnisse inklusive ausgehender Links und lokalem Absatz.
- Reproduktion: node --experimental-strip-types scripts/audit-cities.mjs nach einem aktuellen Build.
- Indexierungsstatus bedeutet HTML-Freigabe, nicht nachgewiesenen Google-Indexstatus. HTTP-Status und Live-Indexierung sind hier nicht verifiziert.
- EN/FR und Alias-URLs sind nicht Teil der 563 deutschen Haupt-URLs; ihre eigenstaendige Qualitaet ist durch diesen Audit nicht freigegeben.

## Ergebnisse

| Pruefung | Ergebnis |
| --- | --- |
| Deutsche Hauptseiten | 563 |
| Indexierbar / Sitemap | 17 / 17 |
| Bereits noindex,follow / nicht in Sitemap | 546 |
| Richtiger Self-Canonical | 563 |
| Title, Description, H1 vorhanden | 563 |
| Hinweis Talkau / keine Niederlassung vor Ort | 563 |
| Eigener lokaler Schwerpunkt im sichtbaren Inhalt | 17 |
| localProfile aus Stadtdaten im sichtbaren Inhalt | 0 |
| Im HTML der Standortuebersicht verlinkt | 563 |
| Duennere Seiten mit internen Eingangslinks | 546 |
| Textgleicher Partner nach Normalisierung | 536 |
| Mindestaehnlichkeit zum naechsten Partner | 93,07 % |

Alle Titel, H1 und Beschreibungen nennen den jeweiligen Ort, sind jedoch schematisch erzeugt. Das ist eine technische Unterscheidung und keine eigenstaendige redaktionelle Suchintention. Self-Canonicals sind technisch konsistent, beheben aber keinen duennen Inhalt.

Die Seiten helfen mit allgemeinen Angaben zu Fahrzeugdaten, Schaeden, Zufahrt, Verladung und Uebergabe. Diese Informationen sind sinnvoll, gelten jedoch ueberwiegend identisch fuer alle Orte. Die 17 lokalen Absaetze nennen Wirtschaft/Logistik der Region; allein diese kurzen Abschnitte belegen noch keinen ausreichenden eigenstaendigen Seitenwert. Stadtbilder sind ebenfalls kein Nachweis eigener lokaler Ankaufserfahrung.

Die Ortsprofile und Transport-Signale in cities.ts sind teilweise spezifischer, werden im aktuellen Template aber nicht als solche ausgegeben. Datenbanktexte duerfen deshalb nicht als sichtbarer Mehrwert angerechnet werden.

## Duplikatmessung

Verglichen wird gerenderter main-Inhalt ohne nav und form. Bekannte Orts-/Bundeslandnamen werden durch einen Platzhalter ersetzt; Kleinschreibung und Leerzeichen werden normalisiert. Exakte Gleichheit und Jaccard-Aehnlichkeit von Wortfolgen mit fuenf Woertern dienen als Indikatoren. Gemeinsame Fahrzeug-/Prozesskomponenten erhoehen bewusst die gemessene Aehnlichkeit. Die Werte sind keine Plagiatsentscheidung und keine Google-Metrik. Die CSV nennt pro URL den naechsten Partner und alle textgleichen Partner.

Die Standortuebersicht enthaelt alle City-Links im HTML; die sichtbare Auswahl/Suche darf daher nicht mit fehlender interner Verlinkung verwechselt werden. Auch Bundeslandseiten und Nachbarstadtlinks leiten zu generischen Seiten weiter. Die Spalten otherInboundSources und cityPageInboundSources dokumentieren diese Quellen; keine Aussage ueber externe Backlinks.

## Bedienung und Fakten

Die allgemeine weltweite Taetigkeit ist in site.ts und vorhandenen Unternehmensinhalten angegeben. Das stuetzt die Positionierung als Ankaufgebiet, beweist aber keine individuelle Bedienung aller 563 Orte. Pro Ort: betriebliche Bestaetigung fehlt. Abholung wird individuell vereinbart, nicht als garantiert dargestellt. Keine lokalen Anschriften oder Teams werden auf den City-Seiten behauptet. Der zentrale AutoDealer ist ueberall dieselbe Entitaet mit Talkauer Betriebsadresse.

Einzelne geografische/wirtschaftliche Aussagen wurden nicht extern fuer jeden Ort verifiziert. Die CSV markiert lokale Absaetze als pruefpflichtig; ihre Sichtbarkeit ist keine Tatsachenfreigabe. Auch Nachbarortzuordnungen sind redaktionell zu kontrollieren.

## Leistungsdaten und sichere Entscheidung

Keine Search-Console-/Backlink-Exporte im Projekt gefunden, kein entsprechender verfuegbarer Datenconnector. Klicks, Impressionen, Suchpositionen, externe Links und historische Rankings sind UNBEKANNT, nicht null. Deshalb keine Loeschung, neue Weiterleitung, Zusammenfuehrung oder noindex-Umstellung vorgenommen.

Vor jeder URL-Aenderung: Search Console mit Domain-Property, maximal verfuegbarem Zeitraum und Filter auf die konkrete URL samt Varianten auswerten; Klicks, Impressionen, Suchanfragen und Canonical-Status sichern. Externe Links ueber GSC und gegebenenfalls weitere Backlink-Daten erfassen. Auch aktuelle noindex-Seiten koennen historische Signale besitzen.

546 duenne Seiten: bestehendes noindex vorerst erhalten; nicht in die Sitemap aufnehmen. Nur bei belegtem Bedarf, bestaetigter Bedienung und substanziellen eigenen Informationen indexierbar machen. Moegliche Inhalte: tatsaechlich durchgefuehrte regionale Ankaeufe mit Freigabe, konkrete organisatorische Hinweise und echte ortsspezifische Fragen. Keine Details erfinden.

Nach Datenpruefung koennen Seiten ohne eigenen Zweck mit einem sachlich passenden regionalen Inhalt zusammengefuehrt werden. Eine 301 braucht ein inhaltlich passendes Ziel und Linkanpassungen; keine pauschalen Weiterleitungen zur Startseite. Seiten mit relevanten Signalen zuerst verbessern oder ihre Signale bei einer fachlich passenden Migration erhalten.

## Vor Deployment freizugeben

ALLE 17 indexierbaren Stadtseiten: Hamburg, Berlin, Muenchen, Koeln, Frankfurt, Stuttgart, Duesseldorf, Dortmund, Essen, Leipzig, Bremen, Hannover, Nuernberg, Luebeck, Kiel, Rostock, Schwerin. Jeweils lokale Substanz, Tatsachen, Bedienung und Leistungsdaten pruefen. Das ist keine automatische Empfehlung, sie auf noindex zu setzen.

Fuer die 546 weiteren Seiten keine Indexfreigabe. Aktuellen noindex-Status erhalten; jede spaetere Status-/URL-Aenderung benoetigt vorherige Leistungsdatenpruefung. Zusaetzlich interne Verlinkungsstrategie von /standorte und Bundeslandseiten redaktionell entscheiden.

## Schema-Faktenpruefung

| Angabe | Vorhandener Beleg | Ergebnis / Freigabe |
| --- | --- | --- |
| Sattelzugmaschinen-Ankauf | ServicesPage.astro Kategorie sattelzugmaschinen, Beschreibung/Detailblock; FahrzeugCards.astro; serviceLinks in site.ts; ausdrueckliche fruehere Unternehmensanforderung | Inhaltlich mehrfach gedeckt; kein neu erfundener Service. Aufnahme in makesOffer konsistent. Keine Garantie fuer jeden Zustand/jedes Modell daraus ableiten. |
| Weitere sieben Ankaufservices | Sichtbare Leistungs- und Fahrzeugkategorien | Konsistent zum vorhandenen Angebot; betriebliche Richtigkeit abschliessend vom Unternehmen bestaetigen. |
| AutoDealer | An-/Verkauf im vorhandenen Unternehmensprofil | Passender Typ; keine 563 eigenstaendigen Betriebe modelliert. |
| Name, Telefon, E-Mail, Talkauer Betriebsanschrift | site.ts, Kontaktseite, Impressum | Projektintern konsistent; keine externe Identitaetspruefung. |
| Registeranschrift Hamburg | site.legal.registeredOffice, Impressum | Vom Talkauer Betrieb getrennt; kein lokaler City-Standort daraus ableiten. |
| Oeffnungszeiten Mo-Fr 08:30-17:30 | site.ts / Kontaktangaben | Vor Livegang betrieblich bestaetigen. |
| Weltweite Abdeckung und Sprachen de/en/fr | site.ts / vorhandene Inhalte und Sprachseiten | Projektbeleg vorhanden, reale Logistik und Sprachbetreuung vom Unternehmen bestaetigen. |
| Bild /og-image.png | Datei vorhanden | Technischer Beleg, kein Standortnachweis. |
| Preise / aggregateRating / neue lokale Anschriften | Nicht hinzugefuegt; priceRange im vorherigen Audit entfernt | Keine solchen Behauptungen ergaenzt. |

Weder Search-Console-Leistung noch Backlinks noch individuelle Ortsbedienung lassen sich allein aus dem Code abschliessend verifizieren. Dieser Bericht ist deshalb eine konkrete Freigabeliste und keine pauschale Deployment-Freigabe.
