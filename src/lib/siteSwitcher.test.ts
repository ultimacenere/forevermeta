/**
 * Test della tendina dei siti nel logo (01/12/2026, versione 2, portata da OriginsMeta): `node --test src/lib/siteSwitcher.test.ts`.
 * Un solo elenco di siti fan (`SITES`), uguale e nello stesso ordine su ogni sito del network, senza lo shop; il sito
 * attuale è ForeverMeta, c'è una volta nell'elenco ma non nella tendina (`otherSites`), alla sua home porta la casetta;
 * ogni voce ha indirizzo https e il logo nel repository con le sue proporzioni (nella tendina solo i loghi, niente
 * descrizioni); le etichette sono nelle tre lingue del sito; l'header usa la tendina al posto del link del logo e il clic
 * verso un altro sito conta `site_switch`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { CURRENT_SITE, SITES, logoSrc, otherSites, siteHref, siteSwitcherLabels } from "./siteSwitcher.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es"] as const;
// tutte le lingue che compaiono negli indirizzi del network (quelle di OriginsMeta sono le più numerose)
const networkLocales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"];
const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;

test("il sito attuale è ForeverMeta, c'è una volta nell'elenco e non nella tendina", () => {
  assert.equal(CURRENT_SITE, "forevermeta");
  assert.equal(SITES.filter((s) => s.id === CURRENT_SITE).length, 1);
  assert.deepEqual(
    otherSites().map((s) => s.id),
    ["originsmeta", "guildrunmeta", "d5meta"],
  );
  assert.deepEqual(
    otherSites("originsmeta").map((s) => s.id),
    ["forevermeta", "guildrunmeta", "d5meta"],
  );
});

test("tutti i siti fan online del network, nello stesso ordine su ogni sito (lo shop no: sta nel menu Market di OriginsMeta)", () => {
  assert.deepEqual(
    SITES.map((s) => [s.id, s.url]),
    [
      ["originsmeta", "https://originsmeta.com"],
      ["forevermeta", "https://forevermeta.me"],
      ["guildrunmeta", "https://guildrunmeta.com"],
      ["d5meta", "https://d5meta.me"],
    ],
  );
});

test("il link porta alla stessa lingua quando l'altro sito ce l'ha, altrimenti alla home", () => {
  const by = (id: string) => SITES.find((s) => s.id === id)!;
  assert.equal(siteHref(by("originsmeta"), "it"), "https://originsmeta.com/it");
  assert.equal(siteHref(by("guildrunmeta"), "es"), "https://guildrunmeta.com/es");
  assert.equal(siteHref(by("d5meta"), "en"), "https://d5meta.me/en");
  assert.equal(siteHref(by("forevermeta"), "fr"), "https://forevermeta.me");
  for (const s of SITES) {
    assert.ok(!s.url.endsWith("/"), `${s.id}: niente barra finale`);
    for (const l of s.locales) assert.ok(networkLocales.includes(l), `${s.id}: lingua ${l} sconosciuta`);
  }
  assert.deepEqual([...SITES.find((s) => s.id === CURRENT_SITE)!.locales].sort(), [...locales].sort(), "le tre lingue di ForeverMeta");
});

test("id e indirizzi unici, https, nomi pieni", () => {
  assert.equal(new Set(SITES.map((s) => s.id)).size, SITES.length);
  assert.equal(new Set(SITES.map((s) => new URL(s.url).host)).size, SITES.length);
  for (const s of SITES) {
    assert.equal(new URL(s.url).protocol, "https:", s.id);
    assert.ok(filled(s.name), s.id);
  }
});

test("ogni logo esiste nel repository, con le misure del file; il nostro è quello dell'header", () => {
  for (const s of SITES) {
    if (s.id === CURRENT_SITE) assert.equal(s.logo.file, "src/brand/logo.svg", "il logo di ForeverMeta è quello vero, dell'header");
    else {
      assert.match(s.logo.file, /^public\/media\/sites\/[a-z0-9-]+\.(svg|webp|png)$/, s.id);
      assert.equal(logoSrc(s), s.logo.file.slice("public".length), s.id);
    }
    assert.ok(fs.existsSync(s.logo.file), `${s.id}: manca ${s.logo.file}`);
    assert.ok(s.logo.width > s.logo.height, `${s.id}: il logo è la scritta intera, non l'icona quadrata`);
    if (s.logo.file.endsWith(".svg")) {
      const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(fs.readFileSync(s.logo.file, "utf8"));
      assert.ok(vb, s.id);
      assert.ok(Math.abs(Number(vb[1]) / Number(vb[2]) - s.logo.width / s.logo.height) < 0.02, `${s.id}: proporzioni diverse dal file`);
    }
  }
  // in public/media/sites/ solo i loghi in uso: un logo cambiato si copia con un nome nuovo e il vecchio si toglie
  const used = SITES.map((s) => s.logo.file).filter((f) => f.startsWith("public/media/sites/"));
  assert.deepEqual(fs.readdirSync("public/media/sites").map((f) => `public/media/sites/${f}`).sort(), [...used].sort());
});

test("D5Meta usa il logo «metal» di 6349e0e, con il commit nel nome (cache del browser)", () => {
  const d5 = SITES.find((s) => s.id === "d5meta")!;
  assert.match(d5.logo.file, /-6349e0e\.svg$/);
  assert.match(fs.readFileSync(d5.logo.file, "utf8"), /viewBox="0 0 500\.4 196\.2"/);
});

test("etichette della tendina e della casetta nelle tre lingue", () => {
  assert.deepEqual(Object.keys(siteSwitcherLabels).sort(), [...locales].sort());
  for (const l of locales) {
    for (const [k, v] of Object.entries(siteSwitcherLabels[l])) assert.ok(filled(v), `${l}.${k}`);
  }
  assert.equal(siteSwitcherLabels.es.home, "Inicio");
});

test("l'header usa la tendina al posto del link del logo; nella tendina solo i loghi degli altri siti; la casetta", () => {
  const header = fs.readFileSync("src/components/Header.tsx", "utf8");
  assert.match(header, /<SiteSwitcher locale=\{locale\} siteName=\{dict\.meta\.siteName\} \/>/);
  assert.doesNotMatch(header, /<Wordmark\b/, "il logo sta dentro SiteSwitcher");
  const sw = fs.readFileSync("src/components/SiteSwitcher.tsx", "utf8");
  assert.match(sw, /\{otherSites\(\)\.map\(/, "la tendina non mostra il sito attuale");
  assert.match(sw, /data-om-event="site_switch" data-om-site=\{site\.id\}/);
  assert.match(sw, /alt=\{site\.name\}/, "il nome del sito sta nell'alt del logo");
  assert.match(sw, /aria-label=\{t\.home\}\s+title=\{t\.home\}/, "la casetta ha «Home» tradotto in aria-label e title");
  assert.doesNotMatch(sw, /loading=/, "niente lazy: dentro il <details> chiuso l'immagine non partirebbe");
  assert.doesNotMatch(sw, /description/, "niente spiegazioni nella tendina");
  const analytics = fs.readFileSync("src/lib/analytics.ts", "utf8");
  assert.match(analytics, /site_switch: \{ site: string \};/);
  assert.match(analytics, /site_switch: \["site"\],/);
});
