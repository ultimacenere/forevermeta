import type { Locale } from "@/lib/i18n";

/**
 * I siti del network nel selettore del logo (01/12/2026, Pierluigi: "vorrei che il logo stesso diventasse un menu a
 * tendina che selezionando si salta da un sito all'altro"; "voglio solo i loghi senza spiegazioni nella tendina"; "il
 * menu a tendina va su tutti i siti del network, tutti connessi tra di loro"). Il logo in alto a sinistra apre una
 * tendina (`SiteSwitcher`) con i loghi degli ALTRI siti (`otherSites`), nell'ordine di `SITES`; il nome del sito sta
 * nell'alt. Il sito in cui si è non c'è (Pierluigi, versione 2 dello stesso giorno: "aggiungendo il tasto della casina,
 * non serve avere nel menu a tendina il sito su cui si è in quel momento cosi risparmiamo un po di spazio"): alla sua
 * home porta la casetta accanto al logo ("di fianco ad ogni logo un iconcina casetta che cliccando riporta alla home del
 * sito, cosi non si deve sempre aprire la tendina").
 *
 * Portato da OriginsMeta (dove è nato, stesso giorno): **stesso elenco e stesso ordine su ogni sito del network**, ogni
 * sito cambia solo `CURRENT_SITE`. Un sito nuovo (DeadlockMeta, l'hub OmniMeta, quando aprono) si aggiunge su tutti i
 * siti insieme. OmniMeta Shop non c'è (versione 2: "rimuovere dalla tendina il market che verrà collegato solo ad
 * originsmeta attraverso la voce del menu Market"). Il test (`siteSwitcher.test.ts`) controlla indirizzi, ordine e file.
 *
 * Loghi: il nostro è `src/brand/logo.svg` (quello dell'header, via `Wordmark`, così resta sempre quello vero); gli
 * altri sono copie dei file dei loro repository in `public/media/sites/` (`src/brand/logo.svg` di GuildrunMeta, rifatto
 * a graffiti l'1/12/2026; D5Meta il logo «metal» del suo commit `6349e0e`; OriginsMeta da
 * `public/media/logo-originsmeta.webp`). Quando un sito cambia logo si ricopia il file su tutti gli altri **con un nome
 * nuovo** (il commit nel nome): con lo stesso nome il browser terrebbe in memoria il logo vecchio.
 */
export type SiteId = "originsmeta" | "forevermeta" | "guildrunmeta" | "d5meta";

export type Site = {
  id: SiteId;
  /** nome del sito, uguale in tutte le lingue: alt del logo */
  name: string;
  /** indirizzo della home, senza la barra finale */
  url: string;
  /** lingue del sito: il link porta a `<url>/<lingua>` quando la lingua della pagina c'è, altrimenti alla home (che sceglie da sé) */
  locales: readonly string[];
  /**
   * logo intero (la scritta, non l'icona quadrata): `file` è il percorso nel repository, con le misure del file. Gli
   * altri siti stanno in public/ (indirizzo: `logoSrc`); il nostro è `src/brand/logo.svg`, quello dell'header.
   */
  logo: { file: string; width: number; height: number };
};

/** altezza dei loghi nella tendina, in px */
export const LOGO_HEIGHT = 36;

export const CURRENT_SITE: SiteId = "forevermeta";

/**
 * Tutti i siti fan del network online, nello stesso ordine su ogni sito. Fuori, finché non aprono: DeadlockMeta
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
    // logo «metal» del commit 6349e0e del repository d5meta, viewBox 500,4 × 196,2
    logo: { file: "public/media/sites/d5meta-logo-6349e0e.svg", width: 500, height: 196 },
  },
];

/** I siti nella tendina: tutti tranne quello in cui si è, nell'ordine di `SITES`. */
export function otherSites(current: SiteId = CURRENT_SITE): Site[] {
  return SITES.filter((s) => s.id !== current);
}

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
  /** la casetta accanto al logo: aria-label e title */
  home: string;
};

export const siteSwitcherLabels: Record<Locale, SiteSwitcherLabels> = {
  en: { menu: "Our sites", switch: "switch site", home: "Home" },
  it: { menu: "I nostri siti", switch: "cambia sito", home: "Home" },
  es: { menu: "Nuestros sitios", switch: "cambiar de sitio", home: "Inicio" },
};
