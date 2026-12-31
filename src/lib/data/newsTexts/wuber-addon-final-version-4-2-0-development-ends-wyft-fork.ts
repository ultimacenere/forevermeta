import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Wuber chiude lo sviluppo con la 4.2.0. Fonti, lette il 31/12/2026 mattina:
 * - GitHub WuberAddon/wuber: release 4.2.0 del 31/12 02:28 UTC ("the last version"), repository archiviato, licenza GPL-3.0;
 *   release 3.0.3 del 30/12 (via il grado Pioneer, "too much trolling"); segnalazione 1374, offerta di un giocatore;
 * - CurseForge: "Wuber still works, but there will be no more updates", 1,6 milioni di download;
 * - PC Gamer, 30/12 23:15 UTC: donatori su Ko-fi, precedenze, prezzo minimo nascosto, elenco di parole;
 * - GitHub tidewarden/Wyft: fork della 2.9.31, 1.0.10 del 31/12, progetto CurseForge in revisione;
 * - forum US 2464582: un giocatore ricorda che non è un blocco di Blizzard; nessun post di Blizzard trovato.
 * Il motivo della chiusura NON è dichiarato dall'autore: scritto così.
 */
const RELEASE = "https://github.com/WuberAddon/wuber/releases/tag/v4.2.0";
const REL303 = "https://github.com/WuberAddon/wuber/releases/tag/v3.0.3";
const CURSE = "https://www.curseforge.com/wow/addons/wuber";
const PCGAMER = "https://www.pcgamer.com/games/world-of-warcraft/wow-forever-uber-style-taxi-mod-caught-giving-advantages-to-real-money-supporters/";
const WYFT = "https://github.com/tidewarden/Wyft";
const OFFER = "https://github.com/WuberAddon/wuber/issues/1374";
const FIRST = "wuber-addon-warlock-summons-3-0-vig-priority-removed-blizzard";

const item: NewsItem = {
  slug: "wuber-addon-final-version-4-2-0-development-ends-wyft-fork",
  date: "2026-12-31",
  source: "site",
  topic: "news",
  image: media.newsWuberFinal.src,
  imageAlt: media.newsWuberFinal.alt,
  guides: ["wow-forever-addons-interface", "wow-forever-zones-dungeons-raids"],
  title: n(
    "Wuber stops: 4.2.0 is the last version of the WoW Forever summon addon, and what you can use now",
    "Wuber si ferma: la 4.2.0 è l'ultima versione dell'addon di WoW Forever, ecco che cosa resta",
    "Wuber se detiene: la 4.2.0 es la última versión del addon de WoW Forever, y esto es lo que queda",
  ),
  metaTitle: n(
    "Wuber in WoW Forever: no more updates after 4.2.0",
    "Wuber in WoW Forever: stop agli aggiornamenti",
    "Wuber en WoW Forever: fin de las actualizaciones",
  ),
  summary: n(
    "The author of Wuber, the WoW Forever addon for booking Warlock summons, ended its development on 31 December 2026 with version 4.2.0. The addon still works, but it will get no more updates. The author gave no reason, and we found no sign that Blizzard banned it. The code is free to reuse, and a version without priority for some drivers, Wyft, already exists.",
    "L'autore di Wuber, l'addon di WoW Forever per prenotare le evocazioni dei Warlock, ha chiuso lo sviluppo il 31 dicembre 2026 con la versione 4.2.0. L'addon funziona ancora, ma non avrà altri aggiornamenti. L'autore non ha spiegato il motivo e non risulta nessun divieto di Blizzard. Il codice è libero ed esiste già una versione senza precedenze per alcuni evocatori, Wyft.",
    "El autor de Wuber, el addon de WoW Forever para reservar invocaciones de Warlock, cerró su desarrollo el 31 de diciembre de 2026 con la versión 4.2.0. El addon todavía funciona, pero no tendrá más actualizaciones. El autor no ha explicado el motivo y no consta ninguna prohibición de Blizzard. El código es libre y ya existe una versión sin prioridad para algunos invocadores, Wyft.",
  ),
  description: n(
    "Wuber 4.2.0 is the last version of the WoW Forever summon addon. What still works, what may break, whether Blizzard is involved and what Wyft is.",
    "Wuber 4.2.0 è l'ultima versione dell'addon di evocazioni di WoW Forever: che cosa funziona ancora, che cosa c'entra Blizzard e che cos'è Wyft.",
    "Wuber 4.2.0 es la última versión del addon de invocaciones de WoW Forever: qué sigue funcionando, qué tiene que ver Blizzard y qué es Wyft.",
  ),
  highlights: {
    en: [
      { label: "Last version", text: "4.2.0, released on 31 December", anchor: "last-version" },
      { label: "Does it still work?", text: "yes, but nobody will fix it", anchor: "still-works" },
      { label: "Why", text: "no reason given, no known Blizzard ban", anchor: "why" },
      { label: "Alternative", text: "Wyft, built on Wuber's code", anchor: "wyft" },
    ],
    it: [
      { label: "Ultima versione", text: "la 4.2.0, uscita il 31 dicembre", anchor: "ultima-versione" },
      { label: "Funziona ancora?", text: "sì, ma nessuno correggerà gli errori", anchor: "funziona" },
      { label: "Perché", text: "motivo non detto, nessun divieto noto di Blizzard", anchor: "perche" },
      { label: "Alternativa", text: "Wyft, nato dal codice di Wuber", anchor: "wyft" },
    ],
    es: [
      { label: "Última versión", text: "la 4.2.0, publicada el 31 de diciembre", anchor: "ultima-version" },
      { label: "¿Sigue funcionando?", text: "sí, pero nadie corregirá los errores", anchor: "funciona" },
      { label: "Por qué", text: "sin motivo declarado ni prohibición conocida de Blizzard", anchor: "por-que" },
      { label: "Alternativa", text: "Wyft, creado a partir del código de Wuber", anchor: "wyft" },
    ],
  },
  body: n(
    `## The last version is 4.2.0 {#last-version}

[Wuber 4.2.0](${RELEASE}) came out on 31 December 2026 at 02:28 UTC (30 December, 18:28 PST). Its notes say that nothing in it works differently: it exists to say goodbye. The project on GitHub is now archived, which means it can be read and copied but no longer changed.

The [CurseForge page](${CURSE}) says the same: Wuber still works, and there will be no more updates. That morning the site showed about 1.6 million downloads. As we wrote [the day before](/en/news/${FIRST}), downloads are not players, because the same person can download every update.

## Does Wuber still work? {#still-works}

**Yes, for now.** If you have it installed you can keep booking summons. Three things change, though:

- **Nobody will fix it.** A game patch can break an addon, and [patch 1.60.2 is already on the test server](/en/news/wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode).
- **It needs other people.** The list shows Warlocks who also run the addon. If they leave, it empties.
- **Beware of copies.** Anyone can now publish a "new Wuber". Check who is behind it before you install it.

If you are updating from a version older than 3.0.0, close the game completely and start it again.

## Why it is stopping {#why}

**The author has not given a reason.** What we do know is what came just before.

On 29 December players reading the public code found that some drivers, called VIG, were put ahead of the others. Version 3.0.0 removed that priority the next morning. [PC Gamer](${PCGAMER}) then reported that the advantage went to people who had donated real money on Ko-fi, and listed other findings by Reddit users: a hidden minimum price, a ten-minute penalty for lowering it and a list of words, such as "cheap", that blocked a listing. The author has always described VIG as a thank-you to early helpers.

That same evening, [version 3.0.3](${REL303}) dropped a rank for early drivers because of "too much trolling". The goodbye came about five hours later.

**We found no ban by Blizzard.** As of the morning of 31 December there was no Blizzard post about Wuber on the American forums.

## Wyft and who might take over {#wyft}

Wuber's code is under the GPL-3.0 licence, so anyone may reuse it under the same terms. Two things have already happened:

- **[Wyft](${WYFT})** is a copy of Wuber 2.9.31 published on 29 December. According to its page it has no VIG, no perks for the founder and no hidden lists, and it uses the same network: Wuber and Wyft users can see and book each other. Run only one of the two at a time. Version 1.0.10 of 31 December says its CurseForge project is still under review.
- **[A player has offered](${OFFER})** to take over Wuber itself. There was no public reply when we checked.

We have not tested Wyft in game, and Blizzard has not commented on it either. The [rules on addons](/en/news/${FIRST}#blizzard) are the same: free, readable code, no paid features.

## Getting a summon without addons {#without-addons}

Meeting stones do not summon in WoW Forever. You still need a Warlock with Ritual of Summoning and two more players to click the portal: ask in chat, agree the price first and pay when you arrive. Our [guide to addons and the interface](/en/guides/wow-forever-addons-interface) covers what the game already offers by itself.`,
    `## L'ultima versione è la 4.2.0 {#ultima-versione}

[Wuber 4.2.0](${RELEASE}) è uscito il 31 dicembre 2026 alle 3:28 italiane. Le note dicono che non cambia niente nel funzionamento: serve a salutare. Il progetto su GitHub ora è archiviato, quindi si può leggere e copiare ma non più modificare.

La [pagina di CurseForge](${CURSE}) dice lo stesso: Wuber funziona ancora e non ci saranno altri aggiornamenti. Quella mattina il sito segnava circa 1,6 milioni di download. Come scrivevamo [il giorno prima](/it/news/${FIRST}), i download non sono giocatori, perché la stessa persona può scaricare ogni aggiornamento.

## Wuber funziona ancora? {#funziona}

**Sì, per ora.** Se l'avete installato potete continuare a prenotare evocazioni. Cambiano però tre cose:

- **Nessuno lo correggerà più.** Una patch del gioco può rompere un addon, e la [1.60.2 è già sul server di prova](/it/news/wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode).
- **Ha bisogno degli altri.** L'elenco mostra i Warlock che usano anche loro l'addon. Se se ne vanno, si svuota.
- **Attenzione alle copie.** Adesso chiunque può pubblicare un «nuovo Wuber». Prima di installarlo guardate chi c'è dietro.

Se aggiornate da una versione precedente alla 3.0.0, chiudete del tutto il gioco e riapritelo.

## Perché si ferma {#perche}

**L'autore non ha spiegato il motivo.** Sappiamo però che cosa è successo subito prima.

Il 29 dicembre alcuni giocatori, leggendo il codice pubblico, hanno trovato che certi evocatori, chiamati VIG, passavano davanti agli altri. La mattina dopo la versione 3.0.0 ha tolto quella precedenza. [PC Gamer](${PCGAMER}) ha poi scritto che il vantaggio andava a chi aveva donato soldi veri su Ko-fi, e ha riportato altre scoperte di utenti di Reddit: un prezzo minimo nascosto, una penalità di dieci minuti per chi lo abbassava e un elenco di parole, come «cheap», che bloccavano l'annuncio. L'autore ha sempre descritto il VIG come un ringraziamento a chi aveva aiutato all'inizio.

La sera stessa la [versione 3.0.3](${REL303}) ha eliminato un grado per i primi evocatori, per i troppi disturbatori. Il saluto è arrivato circa cinque ore dopo.

**Non abbiamo trovato nessun divieto di Blizzard.** La mattina del 31 dicembre sul forum americano non c'era nessun messaggio di Blizzard su Wuber.

## Wyft e chi potrebbe continuare {#wyft}

Il codice di Wuber ha la licenza GPL-3.0: chiunque può riusarlo alle stesse condizioni. Sono già successe due cose:

- **[Wyft](${WYFT})** è una copia di Wuber 2.9.31 pubblicata il 29 dicembre. Secondo la sua pagina non ha VIG, vantaggi per il fondatore né elenchi nascosti, e usa la stessa rete: chi ha Wuber e chi ha Wyft si vedono e si prenotano a vicenda. Va tenuto acceso solo uno dei due. Secondo la versione 1.0.10 del 31 dicembre, il progetto su CurseForge è ancora in revisione.
- **[Un giocatore si è offerto](${OFFER})** di portare avanti Wuber. Quando abbiamo controllato non c'era ancora una risposta pubblica.

Non abbiamo provato Wyft in gioco, e Blizzard non si è espressa nemmeno su questo. Le [regole sugli addon](/it/news/${FIRST}#blizzard) sono le stesse: gratuiti, codice leggibile, niente funzioni a pagamento.

## Farsi evocare senza addon {#senza-addon}

In WoW Forever le pietre d'incontro non evocano. Servono sempre un Warlock con Ritual of Summoning e altri due giocatori che cliccano sul portale: chiedete in chat, mettetevi d'accordo prima sul prezzo e pagate all'arrivo. Nella [guida ad addon e interfaccia](/it/guides/wow-forever-addons-interface) trovate che cosa offre già il gioco da solo.`,
    `## La última versión es la 4.2.0 {#ultima-version}

[Wuber 4.2.0](${RELEASE}) salió el 31 de diciembre de 2026 a las 3:28, hora peninsular. Las notas dicen que no cambia nada en su funcionamiento: sirve para despedirse. El proyecto en GitHub está ahora archivado, así que se puede leer y copiar, pero ya no modificar.

La [página de CurseForge](${CURSE}) dice lo mismo: Wuber sigue funcionando y no habrá más actualizaciones. Esa mañana la web mostraba unos 1,6 millones de descargas. Como escribimos [el día anterior](/es/news/${FIRST}), las descargas no son jugadores, porque la misma persona puede descargar cada actualización.

## ¿Wuber sigue funcionando? {#funciona}

**Sí, por ahora.** Si lo tenéis instalado podéis seguir reservando invocaciones. Pero cambian tres cosas:

- **Nadie lo corregirá.** Un parche del juego puede romper un addon, y la [1.60.2 ya está en el servidor de pruebas](/es/news/wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode).
- **Necesita a los demás.** La lista muestra a los Warlocks que también usan el addon. Si se marchan, se vacía.
- **Cuidado con las copias.** Ahora cualquiera puede publicar un «nuevo Wuber». Mirad quién está detrás antes de instalarlo.

Si actualizáis desde una versión anterior a la 3.0.0, cerrad el juego por completo y volved a abrirlo.

## Por qué se detiene {#por-que}

**El autor no ha explicado el motivo.** Sí sabemos qué pasó justo antes.

El 29 de diciembre, varios jugadores que leían el código público vieron que ciertos invocadores, llamados VIG, pasaban por delante de los demás. A la mañana siguiente la versión 3.0.0 quitó esa prioridad. [PC Gamer](${PCGAMER}) publicó después que la ventaja era para quienes habían donado dinero real en Ko-fi, y recogió otros hallazgos de usuarios de Reddit: un precio mínimo oculto, una penalización de diez minutos por bajarlo y una lista de palabras, como «cheap», que bloqueaban el anuncio. El autor siempre ha descrito el VIG como un agradecimiento a quienes ayudaron al principio.

Esa misma noche, la [versión 3.0.3](${REL303}) eliminó un rango para los primeros invocadores por el exceso de troleo. La despedida llegó unas cinco horas después.

**No hemos encontrado ninguna prohibición de Blizzard.** La mañana del 31 de diciembre no había ningún mensaje de Blizzard sobre Wuber en el foro americano.

## Wyft y quién podría continuar {#wyft}

El código de Wuber tiene licencia GPL-3.0: cualquiera puede reutilizarlo en las mismas condiciones. Ya han pasado dos cosas:

- **[Wyft](${WYFT})** es una copia de Wuber 2.9.31 publicada el 29 de diciembre. Según su página no tiene VIG, ventajas para el fundador ni listas ocultas, y usa la misma red: los usuarios de Wuber y de Wyft se ven y se reservan entre sí. Hay que usar solo uno de los dos a la vez. Según la versión 1.0.10 del 31 de diciembre, su proyecto en CurseForge sigue en revisión.
- **[Un jugador se ha ofrecido](${OFFER})** a mantener Wuber. Cuando lo comprobamos aún no había respuesta pública.

No hemos probado Wyft en el juego, y Blizzard tampoco se ha pronunciado sobre él. Las [reglas sobre addons](/es/news/${FIRST}#blizzard) son las mismas: gratuitos, código legible y sin funciones de pago.

## Conseguir una invocación sin addons {#sin-addons}

En WoW Forever las piedras de encuentro no invocan. Siguen haciendo falta un Warlock con Ritual of Summoning y otros dos jugadores que hagan clic en el portal: pedidlo por el chat, acordad antes el precio y pagad al llegar. En la [guía de addons e interfaz](/es/guides/wow-forever-addons-interface) veréis qué ofrece ya el juego por sí solo.`,
  ),
  faq: {
    en: [
      { q: "Is Wuber shutting down?", a: "Its development has ended. Version 4.2.0 of 31 December 2026 is the last one. The addon still works for those who have it, but it will not be updated or fixed." },
      { q: "Did Blizzard ban Wuber?", a: "Not that we know of. As of the morning of 31 December 2026 Blizzard had posted nothing about Wuber on the American forums, and the author did not give a reason for stopping." },
      { q: "What is Wyft in WoW Forever?", a: "An addon made from Wuber's open code, first published on 29 December 2026. Its page says it removes VIG, founder perks and hidden lists, and it can see and book Wuber drivers." },
      { q: "Can I run Wuber and Wyft together?", a: "No, Wyft's page says to run only one of the two. The exception is the first login, with both enabled, if you want to copy your history from Wuber." },
    ],
    it: [
      { q: "Wuber chiude?", a: "Lo sviluppo è finito. La versione 4.2.0 del 31 dicembre 2026 è l'ultima. L'addon funziona ancora per chi ce l'ha, ma non sarà più aggiornato né corretto." },
      { q: "Blizzard ha vietato Wuber?", a: "Non ci risulta. La mattina del 31 dicembre 2026 Blizzard non aveva scritto niente su Wuber nel forum americano, e l'autore non ha spiegato perché si ferma." },
      { q: "Che cos'è Wyft in WoW Forever?", a: "Un addon nato dal codice aperto di Wuber, pubblicato per la prima volta il 29 dicembre 2026. Secondo la sua pagina toglie VIG, vantaggi del fondatore ed elenchi nascosti, e può vedere e prenotare gli evocatori di Wuber." },
      { q: "Si possono usare Wuber e Wyft insieme?", a: "No, la pagina di Wyft chiede di usarne uno solo. Fa eccezione il primo accesso, con tutti e due attivi, se volete copiare lo storico da Wuber." },
    ],
    es: [
      { q: "¿Wuber cierra?", a: "Su desarrollo ha terminado. La versión 4.2.0 del 31 de diciembre de 2026 es la última. El addon sigue funcionando para quien lo tiene, pero no se actualizará ni se corregirá." },
      { q: "¿Blizzard ha prohibido Wuber?", a: "No nos consta. La mañana del 31 de diciembre de 2026 Blizzard no había publicado nada sobre Wuber en el foro americano, y el autor no ha explicado por qué lo deja." },
      { q: "¿Qué es Wyft en WoW Forever?", a: "Un addon creado a partir del código abierto de Wuber, publicado por primera vez el 29 de diciembre de 2026. Según su página elimina el VIG, las ventajas del fundador y las listas ocultas, y puede ver y reservar a los invocadores de Wuber." },
      { q: "¿Se pueden usar Wuber y Wyft a la vez?", a: "No, la página de Wyft pide usar solo uno. La excepción es el primer inicio de sesión, con los dos activos, si queréis copiar el historial de Wuber." },
    ],
  },
};

export default item;
