/**
 * Test della tendina dei siti nel logo (01/12/2026, portata da OriginsMeta): `node --test src/lib/siteSwitcher.test.ts`.
 * Un solo elenco di siti (`SITES`), uguale e nello stesso ordine su ogni sito del network; il sito attuale è ForeverMeta
 * e c'è una volta; ogni voce ha indirizzo https e il logo nel repository con le sue proporzioni (nella tendina solo i
 * loghi, niente descrizioni); le etichette della tendina sono nelle tre lingue del sito; l'header usa la tendina al posto
 * del link del logo e il clic verso un altro sito conta `site_switch`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { CURRENT_SITE, SITES, logoSrc, siteHref, siteSwitcherLabels } from "./siteSwitcher.ts";

// le lingue del sito (i18n.ts non si importa: carica i dizionari)
const locales = ["en", "it", "es"] as const;
// tutte le lingue che compaiono negli indirizzi del network (quelle di OriginsMeta sono le più numerose)
const networkLocales = ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"];
const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;

test("il sito attuale è ForeverMeta e c'è una volta", () => {
  assert.equal(CURRENT_SITE, "forevermeta");
  assert.equal(SITES.filter((s) => s.id === CURRENT_SITE).length, 1);
});

test("tutti i siti online del network, nello stesso ordine su ogni sito", () => {
  assert.deepEqual(
    SITES.map((s) => [s.id, s.url]),
    [
      ["originsmeta", "https://originsmeta.com"],
      ["forevermeta", "https://forevermeta.me"],
      ["guildrunmeta", "https://guildrunmeta.com"],
      ["d5meta", "https://d5meta.me"],
      ["omnimeta-shop", "https://omnimeta.shop"],
    ],
  );
});

test("il link porta alla stessa lingua quando l'altro sito ce l'ha, altrimenti alla home", () => {
  const by = (id: string) => SITES.find((s) => s.id === id)!;
  assert.equal(siteHref(by("originsmeta"), "it"), "https://originsmeta.com/it");
  assert.equal(siteHref(by("guildrunmeta"), "es"), "https://guildrunmeta.com/es");
  assert.equal(siteHref(by("d5meta"), "en"), "https://d5meta.me/en");
  assert.equal(siteHref(by("omnimeta-shop"), "it"), "https://omnimeta.shop");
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
});

test("lo shop usa il logo a graffiti di fab0f55 (1/12/2026), «OMNI» con il gradiente in stile Instagram", () => {
  const shop = SITES.find((s) => s.id === "omnimeta-shop");
  assert.ok(shop);
  assert.match(shop.logo.file, /-fab0f55\.svg$/, "un logo cambiato si copia con un nome nuovo (cache del browser)");
  const svg = fs.readFileSync(shop.logo.file, "utf8");
  assert.match(svg, /viewBox="0 0 752 205\.1"/);
  assert.match(svg, /id="oro"/, "«SHOP» color oro");
  assert.match(svg, /id="ig"/, "«OMNI» con il gradiente in stile Instagram");
});

test("etichette della tendina nelle tre lingue", () => {
  assert.deepEqual(Object.keys(siteSwitcherLabels).sort(), [...locales].sort());
  for (const l of locales) {
    for (const [k, v] of Object.entries(siteSwitcherLabels[l])) assert.ok(filled(v), `${l}.${k}`);
  }
});

test("l'header usa la tendina al posto del link del logo; nella tendina solo i loghi", () => {
  const header = fs.readFileSync("src/components/Header.tsx", "utf8");
  assert.match(header, /<SiteSwitcher locale=\{locale\} siteName=\{dict\.meta\.siteName\} \/>/);
  assert.doesNotMatch(header, /<Wordmark\b/, "il logo sta dentro SiteSwitcher");
  const sw = fs.readFileSync("src/components/SiteSwitcher.tsx", "utf8");
  assert.match(sw, /data-om-event="site_switch" data-om-site=\{site\.id\}/);
  assert.match(sw, /aria-current="true"/);
  assert.match(sw, /alt=\{site\.name\}/, "il nome del sito sta nell'alt del logo");
  assert.doesNotMatch(sw, /loading=/, "niente lazy: dentro il <details> chiuso l'immagine non partirebbe");
  assert.doesNotMatch(sw, /description/, "niente spiegazioni nella tendina");
  const analytics = fs.readFileSync("src/lib/analytics.ts", "utf8");
  assert.match(analytics, /site_switch: \{ site: string \};/);
  assert.match(analytics, /site_switch: \["site"\],/);
});
