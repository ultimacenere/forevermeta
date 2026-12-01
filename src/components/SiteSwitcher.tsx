import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { LOGO_HEIGHT, logoSrc, logoWidth, otherSites, siteHref, siteSwitcherLabels } from "@/lib/siteSwitcher";
import { AutoCloseDetails } from "./AutoCloseDetails";
import { Wordmark } from "./Wordmark";

/**
 * Il logo in alto a sinistra è la tendina dei siti del network (01/12/2026, Pierluigi: "vorrei che il logo stesso
 * diventasse un menu a tendina che selezionando si salta da un sito all'altro"; portato da OriginsMeta). Il logo resta
 * com'è, con accanto una piccola freccia; al clic si apre l'elenco degli ALTRI siti (`otherSites`, src/lib/siteSwitcher.ts),
 * fatto dei soli loghi, che portano alla loro home nella stessa lingua se ce l'hanno. Si chiude al clic fuori, con Esc
 * (il fuoco torna sul logo) e al cambio pagina (AutoCloseDetails); da tastiera: Tab sul logo, Invio o Spazio per aprire,
 * Tab fra le voci. Il tasto è un <summary>, che i lettori di schermo annunciano come pulsante con lo stato
 * aperto/chiuso; il nome del sito lo dice il suo aria-label ("ForeverMeta, cambia sito"), quindi l'immagine del logo lì
 * resta muta.
 *
 * Fino al 30/11/2026 il logo era un link alla home: ora alla home si torna dalla casetta accanto al logo (01/12/2026,
 * Pierluigi: "di fianco ad ogni logo un iconcina casetta che cliccando riporta alla home del sito").
 * Server component: l'header resta statico, la sola parte nel browser è AutoCloseDetails. Il clic verso un altro sito
 * conta l'evento `site_switch` con gli attributi (src/lib/analytics.ts).
 */
export function SiteSwitcher({ locale, siteName }: { locale: Locale; siteName: string }) {
  const t = siteSwitcherLabels[locale];
  return (
    // il logo con la tendina e, accanto, la casetta che porta alla home senza aprire la tendina
    <div className="flex shrink-0 items-center gap-1 max-[359px]:gap-0.5">
      <AutoCloseDetails
        className="group relative shrink-0"
        summaryClassName="flex cursor-pointer list-none items-center gap-1.5 rounded-lg py-0.5 pr-1 text-chalk-muted transition hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint max-[359px]:gap-1 [&::-webkit-details-marker]:hidden"
        summaryLabel={`${siteName}, ${t.switch}`}
        summary={
          <>
            {/* 32 px: il logo a graffiti è più corto di quello di prima e l'header resta alto uguale (1/12/2026) */}
            <Wordmark height={32} className="max-[359px]:!h-6" />
            <svg aria-hidden="true" viewBox="0 0 10 10" className="h-2.5 w-2.5 shrink-0 transition-transform group-open:rotate-180" fill="currentColor">
              <path d="M1 3h8L5 8z" />
            </svg>
          </>
        }
      >
        {/* mai più alta dello schermo (scorre dentro) né più larga; left-0: si apre sotto il logo */}
        {/* solo i loghi degli altri siti (Pierluigi: "voglio solo i loghi senza spiegazioni nella tendina"; "non serve avere
            nel menu a tendina il sito su cui si è in quel momento"): il nome sta nell'alt dell'immagine */}
        <nav
          aria-label={t.menu}
          className="absolute left-0 z-50 mt-2 max-h-[calc(100dvh-5rem)] w-max max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-xl border border-felt-line bg-felt-deep p-1.5 shadow-lift"
        >
          <ul className="flex flex-col gap-1">
            {otherSites().map((site) => {
              const width = logoWidth(site);
              return (
                <li key={site.id}>
                  <a href={siteHref(site, locale)} className="flex items-center rounded-lg px-4 py-2.5 transition hover:bg-night-2" data-om-event="site_switch" data-om-site={site.id}>
                    {/* misure fisse e niente lazy: dentro il <details> chiuso un'immagine lazy non parte e all'apertura la
                        tendina si disegnerebbe larga zero; i loghi sono file piccoli */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoSrc(site)} alt={site.name} width={width} height={LOGO_HEIGHT} className="block max-w-full" style={{ width, height: LOGO_HEIGHT }} decoding="async" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </AutoCloseDetails>
      {/* casetta: 32 px di bersaglio (28 sotto i 360 px), icona da 16; "Home" tradotto sta in aria-label e title */}
      <Link
        href={href(locale)}
        aria-label={t.home}
        title={t.home}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-chalk-muted transition hover:bg-night-2 hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint max-[359px]:h-7 max-[359px]:w-7"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.2 7.4 8 2.4l5.8 5" />
          <path d="M3.8 6.2v7.3h3V10h2.4v3.5h3V6.2" />
        </svg>
      </Link>
    </div>
  );
}
