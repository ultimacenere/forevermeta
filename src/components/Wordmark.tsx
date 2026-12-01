import logoFile from "@/brand/logo.svg";

/**
 * Logo di ForeverMeta (1/12/2026, Pierluigi: "stesso stile di origins ma con i loro colori … lasciare su forevermeta
 * quel mezzo simbolo di infinito"): scritta a graffiti come quella di OriginsMeta, "FOREVER" oro e "META" blu scuro,
 * contorno crema, con l'infinito dorato del logo di prima attorno alla F. Dal 23/10 all'1/12/2026 le lettere erano in
 * Cinzel Bold; dal 10/10 al 23/10/2026 era un logo testuale. Niente loghi né grafica Blizzard nell'identità del sito
 * (regola del progetto).
 * È un'immagine: `src/brand/logo.svg`, scritto da `scripts/make-logo.mjs` (lì stanno lettere, colori e misure; accanto
 * c'è `mark.svg`, la versione corta con l'infinito e la F). L'infinito viene ancora da `wordmarkPaths.ts`, che il sito
 * non importa più. L'indirizzo ha l'impronta del file nel nome: il browser lo tiene in memoria e un logo nuovo arriva
 * comunque subito.
 * Si ragiona per altezza, come il logo di OriginsMeta: `height` decide la misura, la larghezza viene dalle proporzioni
 * del file. Il nome del sito c'è sempre per chi non vede l'immagine: nell'header il tasto della tendina dei siti
 * (SiteSwitcher, 1/12/2026) ha già il suo `aria-label`, quindi lì l'immagine è muta (`alt` vuoto), altrove l'`alt` porta il nome del sito.
 */
const logo: { src: string; width: number; height: number } = logoFile;

export function Wordmark({ className = "", height = 26, alt = "" }: { className?: string; height?: number; alt?: string }) {
  const width = Math.round((height * logo.width) / logo.height);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo.src} alt={alt} width={width} height={height} className={`w-auto shrink-0 ${className}`} style={{ height }} decoding="async" />
  );
}
