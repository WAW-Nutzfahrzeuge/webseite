import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { cities, stateGroups } from '../src/data/cities.ts';
import { routeMap } from '../src/data/i18n.ts';

const root = new URL('../dist/client/', import.meta.url);
const out = new URL('../reports/city-audit/', import.meta.url);
await mkdir(out, { recursive: true });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
const plain = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const sitemap = await readFile(new URL('sitemap-0.xml', root), 'utf8');
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '')));
const records = [];
const names = [...new Set(cities.flatMap((c) => [c.name, c.state]))].sort((a,b) => b.length-a.length);
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const places = new RegExp(names.map(escape).join('|'), 'gi');
const linksByCity = new Map();
const otherSources = new Map();
for (const path of [...new Set([...Object.values(routeMap).map(r=>r.de), ...stateGroups.map(s=>`/standorte/${s.slug}`)])]) {
  const html=await readFile(new URL(`${path==='/'?'':path.slice(1)+'/'}index.html`,root),'utf8');
  otherSources.set(path,new Set([...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>decode(m[1]).replace(/\/$/,''))));
}
for (const city of cities) {
  const path = `/lkw-verkaufen/${city.slug}`;
  const html = await readFile(new URL(`${path.slice(1)}/index.html`, root), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
  const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: decode(m[1]), text: plain(m[2]) }));
  linksByCity.set(path, links);
  // Compare rendered sales content without navigation, form labels or city/state names.
  const content = main.replace(/<nav\b[\s\S]*?<\/nav>/g, '').replace(/<form\b[\s\S]*?<\/form>/g, '');
  const normalized = plain(content).replace(places, '[ort]').toLowerCase();
  const localFocusVisible = plain(main).includes(city.localFocus);
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const robotTags = [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
  records.push({ url: `https://www.wawnutzfahrzeuge.de${path}`, path, city: city.name, state: city.state,
    indexing: robotTags.some((s) => /noindex/i.test(s)) ? 'noindex (HTML)' : 'indexierbar (keine Google-Indexbestaetigung)',
    canonical, canonicalCorrect: canonical === `https://www.wawnutzfahrzeuge.de${path}`,
    title, h1: plain(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || ''), description,
    inSitemap: sitemapUrls.has(`https://www.wawnutzfahrzeuge.de${path}`),
    localFocusVisible, localFocus: localFocusVisible ? city.localFocus : '',
    localProfileVisible: plain(main).includes(city.localProfile),
    talkauClarified: /Talkau/.test(main) && /keine (?:weiteren )?Niederlassung/.test(plain(main)),
    coverageEvidence: 'Nur allgemeine weltweite Abdeckung im Projekt; Ort nicht einzeln betrieblich bestaetigt',
    metrics: 'GSC-Klicks/Impressionen und Backlinks unbekannt; vor jeder URL-Aenderung beschaffen',
    links, normalized,
  });
}
const shingles = (text) => { const w = text.split(/\s+/); return new Set(w.slice(0,-4).map((_,i) => w.slice(i,i+5).join(' '))); };
const sets = records.map((r) => shingles(r.normalized));
for (let i=0;i<records.length;i++) {
  let best = -1, score = -1;
  for (let j=0;j<records.length;j++) {
    if (i===j) continue;
    let intersection=0;
    for (const s of sets[i]) if (sets[j].has(s)) intersection++;
    const similarity=intersection/(sets[i].size+sets[j].size-intersection);
    if (similarity>score) { score=similarity; best=j; }
  }
  const r=records[i];
  r.nearestDuplicate=records[best].url;
  r.similarity=Number(score.toFixed(4));
  r.exactNormalizedDuplicates=records.filter((s) => s!==r && s.normalized===r.normalized).map((s) => s.url);
  r.cityPageInboundSources=[...linksByCity].filter(([,links]) => links.some((l) => l.href.replace(/\/$/,'')===r.path)).map(([path]) => path);
  r.otherInboundSources=[...otherSources].filter(([,links])=>links.has(r.path)).map(([path])=>path);
  const hub=await readFile(new URL('standorte/index.html',root),'utf8');
  r.mainHubLinked=hub.includes(`href="${r.path}"`);
  r.recommendation=r.localFocusVisible
    ? 'Vor Deployment redaktionell und betrieblich freigeben: lokaler Absatz allein kein ausreichender Nachweis eigenen Nutzens; konkrete belegte Abwicklung ergaenzen. Vor Zusammenfuehrung/noindex GSC und Backlinks pruefen.'
    : 'Bestehendes noindex vorerst erhalten; keine Aufwertung in Sitemap. Vor Entfernen/Zusammenfuehren historische GSC-Daten und Backlinks pruefen; bei belegtem Bedarf substanziell verbessern.';
  r.releaseGate=r.indexing.startsWith('indexierbar') ? 'PFLICHT: lokale Substanz, Abdeckung und Leistungsdaten freigeben' : 'Keine Indexfreigabe; Datenpruefung vor URL-/Statusaenderung';
}
for (const r of records) delete r.normalized;
await writeFile(new URL('cities.json',out),JSON.stringify(records,null,2)+'\n');
const keys=['url','city','indexing','canonical','canonicalCorrect','title','h1','description','inSitemap','mainHubLinked','localFocusVisible','localProfileVisible','talkauClarified','nearestDuplicate','similarity','exactNormalizedDuplicates','cityPageInboundSources','otherInboundSources','coverageEvidence','metrics','recommendation','releaseGate'];
const csv=(v)=>'"'+String(Array.isArray(v)?v.join(' | '):v).replaceAll('"','""')+'"';
await writeFile(new URL('cities.csv',out),'\uFEFF'+[keys,...records.map((r)=>keys.map((k)=>r[k]))].map((row)=>row.map(csv).join(';')).join('\n')+'\n');
console.log(JSON.stringify({ total:records.length,indexable:records.filter(r=>r.indexing.startsWith('indexierbar')).map(r=>r.city),sitemap:records.filter(r=>r.inSitemap).length,localFocus:records.filter(r=>r.localFocusVisible).length,profileVisible:records.filter(r=>r.localProfileVisible).length,wrongCanonical:records.filter(r=>!r.canonicalCorrect).length,nearDuplicates:records.filter(r=>r.similarity>=0.9).length,exact:records.filter(r=>r.exactNormalizedDuplicates.length).length,talkauClarified:records.filter(r=>r.talkauClarified).length},null,2));
