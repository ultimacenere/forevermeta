import type { Locale } from "@/lib/i18n";

/**
 * I siti del network nel selettore del logo (01/12/2026, Pierluigi: "vorrei che il logo stesso diventasse un menu a
 * tendina che selezionando si salta da un sito all'altro"; "voglio solo i loghi senza spiegazioni nella tendina"; "il
 * menu a tendina va su tutti i siti del network, tutti connessi tra di loro"). Il logo in alto a sinistra apre una
 * tendina (`SiteSwitcher`) con queste voci, nell'ordine: solo i loghi, il nome del sito sta nell'alt.
 *
 * Portato da OriginsMeta (dove è nato, stesso giorno): **stesso elenco e stesso ordine su ogni sito del network**, ogni
 * sito cambia solo `CURRENT_SITE`. Un sito nuovo (DeadlockMeta, l'hub OmniMeta, quando aprono) si aggiunge su tutti i
 * siti insieme. Il test (`siteSwitcher.test.ts`) controlla indirizzi, ordine e file.
 *
 * Loghi: il nostro è `src/brand/logo.svg` (quello dell'header, via `Wordmark`, così resta sempre quello vero); gli
 * altri sono copie dei file dei loro repository in `public/media/sites/` (`src/brand/logo.svg` di GuildrunMeta e dello
 * shop, rifatti a graffiti l'1/12/2026; D5Meta dal suo `Wordmark.tsx`, con il colore del testo scritto nel file;
 * OriginsMeta da `public/media/logo-originsmeta.webp`; lo shop dal suo commit `fab0f55`, «OMNI» con il gradiente in stile
 * Instagram). Quando un sito cambia logo si ricopia il file su tutti gli altri **con un nome nuovo** (il commit nel
 * nome): con lo stesso nome il browser terrebbe in memoria il logo vecchio.
 */
export type SiteId = "originsmeta" | "forevermeta" | "guildrunmeta" | "d5meta" | "omnimeta-shop";

export type Site = {
  id: SiteId;
  /** nome del sito, uguale in tutte le lingue: alt del logo */
  name: string;
  /** indirizzo della home, senza la barra finale; per il sito attuale il componente usa la home nella lingua della pagina */
  url: string;
  /** lingue del sito: il link porta a `<url>/<lingua>` quando la lingua della pagina c'è, altrimenti alla home (che sceglie da sé) */
  locales: readonly string[];
  /**
   * logo intero (la scritta, non l'icona quadrata): `file` è il percorso nel repository, con le misure del file. Gli
   * altri siti stanno in public/ (indirizzo: `logoSrc`), il nostro è `src/brand/logo.svg` e lo disegna `Wordmark`.
   */
  logo: { file: string; width: number; height: number };
};

/** altezza dei loghi nella tendina, in px */
export const LOGO_HEIGHT = 36;

export const CURRENT_SITE: SiteId = "forevermeta";

/**
 * Tutti i siti del network online, nello stesso ordine su ogni sito. Fuori, finché non aprono: DeadlockMeta
 * (deadlockmeta.me parcheggiato) e l'hub OmniMeta (omnimeta.me non ancora online).
 */
export const SITES: readonly Site[] = [
  {
    id: "originsmeta",
    name: "OriginsMeta",
    url: "https://originsmeta.com",
    locales: ["en", "it", "es", "fr", "pt", "de", "ru", "zh-cn"],
    logo: { file: "public/media/sites/originsmeta-logo.webp", width: 640, height: 197 },
  },
  {
    id: "forevermeta",
    name: "ForeverMeta",
    url: "https://forevermeta.me",
    locales: ["en", "it", "es"],
    // il logo dell'header (Wordmark), viewBox 870,1 × 198,7
    logo: { file: "src/brand/logo.svg", width: 870, height: 199 },
  },
  {
    id: "guildrunmeta",
    name: "GuildrunMeta",
    url: "https://guildrunmeta.com",
    locales: ["en", "it", "es"],
    logo: { file: "public/media/sites/guildrunmeta-logo.svg", width: 811, height: 205 },
  },
  {
    id: "d5meta",
    name: "D5Meta",
    url: "https://d5meta.me",
    locales: ["en", "it", "es", "fr"],
    logo: { file: "public/media/sites/d5meta-logo.svg", width: 430, height: 100 },
  },
  {
    id: "omnimeta-shop",
    name: "OmniMeta Shop",
    url: "https://omnimeta.shop",
    // lo shop non ha lingue nell'indirizzo
    locales: [],
    logo: { file: "public/media/sites/omnimeta-shop-logo-fab0f55.svg", width: 752, height: 205 },
  },
];

/** Dove porta la voce di un altro sito: la sua home nella lingua della pagina, se ce l'ha. */
export function siteHref(site: Site, locale: string): string {
  return site.locales.includes(locale) ? `${site.url}/${locale}` : site.url;
}

/** Indirizzo del logo di un altro sito (il file sta in public/). */
export function logoSrc(site: Site): string {
  return site.logo.file.replace(/^public/, "");
}

/** Larghezza del logo disegnato alto `LOGO_HEIGHT`. */
export function logoWidth(site: Site): number {
  return Math.round((site.logo.width / site.logo.height) * LOGO_HEIGHT);
}

export type SiteSwitcherLabels = {
  /** nome della tendina per i lettori di schermo */
  menu: string;
  /** dopo il nome del sito, sul tasto del logo: "ForeverMeta, cambia sito" */
  switch: string;
};

export const siteSwitcherLabels: Record<Locale, SiteSwitcherLabels> = {
  en: { menu: "Our sites", switch: "switch site" },
  it: { menu: "I nostri siti", switch: "cambia sito" },
  es: { menu: "Nuestros sitios", switch: "cambiar de sitio" },
};
