import assert from "node:assert/strict";
import { test } from "node:test";
import { getAlternates, getLocaleFromPath, getLocalizedEquivalentPath, locales, routeMap, cityRoutePrefixes } from "../src/data/i18n.ts";

test("only equivalent routes receive hreflang, never unrelated homepage links", () => {
  assert.deepEqual(getAlternates("/standorte/bayern"), locales.map(locale => ({ locale, href: `${routeMap.locations[locale]}/bayern` })));
  assert.equal(getLocalizedEquivalentPath("/fr/implantations/bayern", "en"), "/en/locations/bayern");
  assert.deepEqual(getAlternates("/danke"), []);
  assert.deepEqual(getAlternates("/en/danke"), []);
  assert.equal(getLocalizedEquivalentPath("/kontakt", "fr"), "/fr/contact");
  assert.equal(getLocalizedEquivalentPath("/lkw-verkaufen/hamburg", "en"), "/en/sell-trucks/hamburg");
  assert.equal(getAlternates("/leistungen").length, locales.length);
  assert.equal(getLocaleFromPath("/fr/contact"), "fr");
});

test("every language and regional variant preserves equivalent routes", () => {
  for (const locale of locales) {
    assert.equal(getLocaleFromPath(routeMap.home[locale]), locale);
    for (const key of Object.keys(routeMap)) {
      assert.equal(getLocaleFromPath(routeMap[key][locale]), locale);
      assert.equal(getLocalizedEquivalentPath(routeMap[key].de, locale), routeMap[key][locale]);
      assert.equal(getLocalizedEquivalentPath(routeMap[key][locale], "de"), routeMap[key].de);
    }
    assert.equal(getLocalizedEquivalentPath("/lkw-verkaufen/hamburg", locale), `${cityRoutePrefixes[locale]}/hamburg`);
    assert.equal(getLocalizedEquivalentPath("/standorte/bayern", locale), `${routeMap.locations[locale]}/bayern`);
  }
  assert.equal(getLocaleFromPath("/plausible"), "de");
});
