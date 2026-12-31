import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Addon Wuber: evocazioni dei Warlock a pagamento, versione 3.0.0 senza precedenze. Fonti, lette il 30/12/2026 mattina:
 * - CurseForge: 1,22 milioni di download, note della 3.0.0, "The VIG and founder privileges are gone";
 * - GitHub WuberAddon/wuber: release 3.0.0 del 30/12 06:01 UTC; proposta 1353 del 29/12 (esempio con i prezzi, ancora
 *   aperta); segnalazione 1359, con la risposta dell'autore del 30/12;
 * - PC Games, 28/12 17:00 UTC: 785.000 download, circa 450 monete l'ora, pietre d'incontro che non evocano;
 * - Game Rant, 29/12: 60-70 monete l'ora (da un utente di Reddit), nessuna posizione di Blizzard;
 * - forum US: molte discussioni dal 24/12, nessuna risposta di Blizzard (ricerca del 30/12 mattina);
 * - regole di Blizzard sugli addon (forum US, 24534).
 * Che il VIG si ottenesse donando lo dicono alcuni giocatori sul forum: non ci sono prove pubbliche, scritto così. La
 * frase "until I've sought clarification from Blizzard" arriva da un post su X di HelloJTello, non trovata su GitHub.
 */
const CURSE = "https://www.curseforge.com/wow/addons/wuber";
const RELEASE = "https://github.com/WuberAddon/wuber/releases/tag/v3.0.0";
const PR = "https://github.com/WuberAddon/wuber/pull/1353";
const ISSUE = "https://github.com/WuberAddon/wuber/issues/1359";
const PCG = "https://www.pcgames.de/World-of-Warcraft-Spiel-42971/News/WoW-Forever-addon-forces-devs-to-rethink-1563410/";
const GAMERANT = "https://gamerant.com/world-of-warcraft-forever-wuber-warlock-gold-farm/";
const FORUM = "https://us.forums.blizzard.com/en/wow/t/wuber-prioritizing-summoners-that-donate/2463538";
const POLICY = "https://us.forums.blizzard.com/en/wow/t/ui-add-on-development-policy/24534";
const TELLO = "https://x.com/HelloJTello/status/2138035521712705673";
const FAQ = "https://wuber.io/faq";

const item: NewsItem = {
  slug: "wuber-addon-warlock-summons-3-0-vig-priority-removed-blizzard",
  date: "2026-12-30",
  updated: "2026-12-31",
  source: "site",
  topic: "news",
  image: media.newsWuber.src,
  imageAlt: media.newsWuber.alt,
  guides: ["wow-forever-addons-interface", "wow-forever-zones-dungeons-raids"],
  title: n(
    "Wuber in WoW Forever: the Warlock summon addon drops its VIG priority, Blizzard still silent",
    "Wuber in WoW Forever: l'addon delle evocazioni toglie le precedenze VIG, Blizzard ancora non risponde",
    "Wuber en WoW Forever: el addon de invocaciones quita la prioridad VIG y Blizzard sigue sin responder",
  ),
  metaTitle: n(
    "Wuber in WoW Forever: what it is, is it allowed?",
    "Wuber in WoW Forever: che cos'è e se è permesso",
    "Wuber en WoW Forever: qué es y si está permitido",
  ),
  summary: n(
    "Wuber is a free WoW Forever addon that lets you book a Warlock summon for gold, and it has passed 1.2 million downloads on CurseForge. Version 3.0.0, released on 30 December 2026, removes the priority it gave to some drivers, called VIG, after complaints from players. Blizzard has not said whether the addon is allowed: as of the morning of 30 December it is neither banned nor approved.",
    "Wuber è un addon gratuito di WoW Forever che permette di prenotare in cambio d'oro l'evocazione di un Warlock, e ha superato 1,2 milioni di download su CurseForge. La versione 3.0.0, uscita il 30 dicembre 2026, toglie la precedenza che dava ad alcuni evocatori, chiamata VIG, dopo le proteste dei giocatori. Blizzard non ha detto se l'addon è permesso: la mattina del 30 dicembre non è né vietato né approvato.",
    "Wuber es un addon gratuito de WoW Forever que permite reservar por oro la invocación de un Warlock, y ya supera los 1,2 millones de descargas en CurseForge. La versión 3.0.0, publicada el 30 de diciembre de 2026, quita la prioridad que daba a algunos invocadores, llamada VIG, después de las quejas de los jugadores. Blizzard no ha dicho si el addon está permitido: la mañana del 30 de diciembre no está ni prohibido ni aprobado.",
  ),
  description: n(
    "Wuber lets you book Warlock summons in WoW Forever: how it works, what version 3.0.0 changes about VIG drivers and what Blizzard's addon rules say.",
    "Wuber fa prenotare le evocazioni dei Warlock in WoW Forever: come funziona, che cosa cambia con la 3.0.0 sui VIG e che cosa dicono le regole Blizzard.",
    "Wuber permite reservar invocaciones de Warlock en WoW Forever: cómo funciona, qué cambia la 3.0.0 con los VIG y qué dicen las reglas de Blizzard.",
  ),
  highlights: {
    en: [
      { label: "What it is", text: "a list of Warlocks who summon you for gold", anchor: "what-it-is" },
      { label: "Version 3.0.0", text: "VIG and founder priority removed", anchor: "vig" },
      { label: "Blizzard", text: "no public answer as of 30 December", anchor: "blizzard" },
      { label: "If you use it", text: "agree the price and pay after you arrive", anchor: "tips" },
    ],
    it: [
      { label: "Che cos'è", text: "un elenco di Warlock che vi evocano in cambio d'oro", anchor: "che-cose" },
      { label: "Versione 3.0.0", text: "tolte le precedenze a VIG e fondatore", anchor: "vig" },
      { label: "Blizzard", text: "nessuna risposta pubblica al 30 dicembre", anchor: "blizzard" },
      { label: "Se lo usate", text: "prezzo chiaro prima, pagamento all'arrivo", anchor: "consigli" },
    ],
    es: [
      { label: "Qué es", text: "una lista de Warlocks que os invocan por oro", anchor: "que-es" },
      { label: "Versión 3.0.0", text: "sin prioridad para los VIG ni el fundador", anchor: "vig" },
      { label: "Blizzard", text: "sin respuesta pública a 30 de diciembre", anchor: "blizzard" },
      { label: "Si lo usáis", text: "precio claro antes y pago al llegar", anchor: "consejos" },
    ],
  },
  body: n(
    `**Update of 31 December 2026.** Wuber's author has [ended its development](/en/news/wuber-addon-final-version-4-2-0-development-ends-wyft-fork) with version 4.2.0. The addon still works but will not be updated. The text below describes the situation on 30 December.

## What Wuber is and how it works {#what-it-is}

Meeting stones do not summon anyone in WoW Forever. To skip a long trip you need a Warlock with Ritual of Summoning and two more players to click the portal. Until now that meant asking in chat.

[Wuber](${CURSE}) turns it into a booking. Riders see which Warlocks are open, where they summon to and what they charge, and send a request with a click. The Warlock gets a queue. Gold changes hands in the normal trade window: [according to the author](${FAQ}), the addon takes no cut and never casts or trades by itself. Mages can also deliver conjured food and water.

It has grown very fast. [PC Games](${PCG}) counted about 785,000 downloads on 28 December; on the morning of the 30th CurseForge showed 1.22 million. Downloads are not players, though: the addon is updated very often, and one person can download it many times.

How much Warlocks earn is less clear. PC Games mentions around 450 gold an hour. [Game Rant](${GAMERANT}), quoting a Reddit user, puts it at 60-70 now that there are more drivers. Neither figure comes from a measured sample.

## What changes with version 3.0.0 {#vig}

Some drivers had a status called **VIG** that put them ahead of the others. A [proposal on GitHub](${PR}) of 29 December showed the effect with an example: a VIG asking 90 silver got the request before drivers asking 50, 60 and 70.

[Version 3.0.0](${RELEASE}) came out on 30 December at 06:01 UTC:

- **VIG drivers no longer come first**, and neither does the addon's founder. VIG is now only a gold look.
- **The crowns** over the heads of VIG drivers and the founder are gone.
- **The lowest fare is 1 gold**, except during the addon's daily happy hour.
- **You must close the game and start it again** after updating: \`/reload\` is not enough.

Just before release a player pointed out that VIG still affected which drivers were contacted first. The author [confirmed it and fixed it](${ISSUE}) in the same version.

One point is still disputed. [Some players on the forums](${FORUM}) say VIG was given to people who donated real money. The author describes it as a thank-you to those who helped early on. We found no public evidence that settles it.

## Is Wuber allowed? {#blizzard}

**Blizzard has not said.** There are many threads about it on the American forums, and on the morning of 30 December we found no reply from Blizzard in any of them. Content creator [HelloJTello](${TELLO}) reports that the author wants to ask Blizzard for clarification about VIG.

[Blizzard's addon policy](${POLICY}) sets out the rules that matter here:

- addons must be free, with no paid extra features or paid services;
- the code must be visible to everyone;
- requests for donations may appear on the addon's website, not in the game;
- Blizzard can disable any addon function at its own discretion.

Wuber is free and its code is public. Whether the old VIG status broke the first rule depends on how it was handed out, and that is for Blizzard to judge.

## If you want to use it {#tips}

- Check the price before you confirm, and pay only once you have arrived.
- Download it from CurseForge or from the links on the official site, not from copies.
- Remember that Blizzard could limit it at any time, so do not plan your gold around it.

Our [guide to addons and the interface](/en/guides/wow-forever-addons-interface) explains what the game already offers without installing anything.`,
    `**Aggiornamento del 31 dicembre 2026.** L'autore di Wuber ha [chiuso lo sviluppo](/it/news/wuber-addon-final-version-4-2-0-development-ends-wyft-fork) con la versione 4.2.0. L'addon funziona ancora ma non sarà più aggiornato. Il testo qui sotto descrive la situazione del 30 dicembre.

## Che cos'è Wuber e come funziona {#che-cose}

In WoW Forever le pietre d'incontro (meeting stone) non evocano nessuno. Per saltare un viaggio lungo servono un Warlock con Ritual of Summoning e altri due giocatori che cliccano sul portale. Finora si chiedeva in chat.

[Wuber](${CURSE}) lo trasforma in una prenotazione. Chi viaggia vede quali Warlock sono disponibili, dove evocano e quanto chiedono, e manda la richiesta con un clic. Il Warlock riceve una coda. L'oro passa dalla normale finestra di scambio: [secondo l'autore](${FAQ}) l'addon non trattiene niente e non lancia incantesimi né scambia da solo. Anche i Mage possono consegnare cibo e acqua evocati.

È cresciuto in fretta. Il 28 dicembre [PC Games](${PCG}) contava circa 785.000 download; la mattina del 30 su CurseForge erano 1,22 milioni. I download però non sono giocatori: l'addon si aggiorna spessissimo e la stessa persona può scaricarlo molte volte.

Quanto guadagnino i Warlock è meno chiaro. PC Games parla di circa 450 monete d'oro l'ora. [Game Rant](${GAMERANT}), che cita un utente di Reddit, scende a 60-70 ora che gli evocatori sono di più. Nessuna delle due cifre viene da una misura su un campione.

## Che cosa cambia con la versione 3.0.0 {#vig}

Alcuni evocatori avevano uno stato chiamato **VIG** che li metteva davanti agli altri. Una [proposta su GitHub](${PR}) del 29 dicembre mostrava l'effetto con un esempio: un VIG che chiedeva 90 monete d'argento riceveva la richiesta prima di chi ne chiedeva 50, 60 e 70.

La [versione 3.0.0](${RELEASE}) è uscita il 30 dicembre alle 7:01 italiane:

- **I VIG non passano più davanti**, e nemmeno il fondatore dell'addon. VIG ora è solo un aspetto dorato.
- **Le corone** sopra la testa dei VIG e del fondatore non ci sono più.
- **Il prezzo minimo è 1 moneta d'oro**, tranne nell'ora scontata che l'addon prevede ogni giorno.
- **Dopo l'aggiornamento bisogna chiudere e riaprire il gioco**: \`/reload\` non basta.

Poco prima dell'uscita un giocatore ha segnalato che il VIG contava ancora nella scelta di chi contattare per primo. L'autore [ha confermato e corretto](${ISSUE}) nella stessa versione.

Un punto resta controverso. [Alcuni giocatori sul forum](${FORUM}) sostengono che il VIG andasse a chi donava soldi veri. L'autore lo descrive come un ringraziamento a chi ha aiutato all'inizio. Non abbiamo trovato prove pubbliche che chiudano la questione.

## Wuber è permesso? {#blizzard}

**Blizzard non l'ha detto.** Sul forum americano ci sono molte discussioni e la mattina del 30 dicembre non abbiamo trovato nessuna risposta di Blizzard. Il creator [HelloJTello](${TELLO}) riferisce che l'autore vuole chiedere un chiarimento a Blizzard proprio sul VIG.

Le [regole di Blizzard sugli addon](${POLICY}) che contano qui sono queste:

- gli addon devono essere gratuiti, senza funzioni o servizi a pagamento;
- il codice deve essere visibile a tutti;
- le richieste di donazioni possono stare sul sito dell'addon, non nel gioco;
- Blizzard può disattivare qualsiasi funzione di un addon a sua discrezione.

Wuber è gratuito e il suo codice è pubblico. Se il vecchio VIG violasse la prima regola dipende da come veniva assegnato, e lo può stabilire solo Blizzard.

## Se volete usarlo {#consigli}

- Controllate il prezzo prima di confermare e pagate solo quando siete arrivati.
- Scaricatelo da CurseForge o dai link del sito ufficiale, non da copie.
- Blizzard potrebbe limitarlo in qualsiasi momento: non costruiteci sopra i vostri piani per l'oro.

Nella nostra [guida ad addon e interfaccia](/it/guides/wow-forever-addons-interface) trovate che cosa offre già il gioco senza installare niente.`,
    `**Actualización del 31 de diciembre de 2026.** El autor de Wuber ha [cerrado su desarrollo](/es/news/wuber-addon-final-version-4-2-0-development-ends-wyft-fork) con la versión 4.2.0. El addon sigue funcionando, pero no se actualizará más. El texto de abajo describe la situación del 30 de diciembre.

## Qué es Wuber y cómo funciona {#que-es}

En WoW Forever las piedras de encuentro (meeting stones) no invocan a nadie. Para ahorraros un viaje largo hacen falta un Warlock con Ritual of Summoning y otros dos jugadores que hagan clic en el portal. Hasta ahora se pedía por el chat.

[Wuber](${CURSE}) lo convierte en una reserva. Quien viaja ve qué Warlocks están disponibles, adónde invocan y cuánto cobran, y envía la petición con un clic. El Warlock recibe una cola. El oro pasa por la ventana de comercio normal: [según el autor](${FAQ}), el addon no se queda nada y no lanza hechizos ni comercia por sí solo. Los Mage también pueden entregar comida y agua conjuradas.

Ha crecido muy deprisa. El 28 de diciembre [PC Games](${PCG}) contaba unas 785.000 descargas; la mañana del 30, CurseForge mostraba 1,22 millones. Pero las descargas no son jugadores: el addon se actualiza muy a menudo y una misma persona puede descargarlo muchas veces.

Cuánto ganan los Warlocks está menos claro. PC Games habla de unas 450 monedas de oro por hora. [Game Rant](${GAMERANT}), que cita a un usuario de Reddit, lo deja en 60-70 ahora que hay más invocadores. Ninguna de las dos cifras sale de una muestra medida.

## Qué cambia con la versión 3.0.0 {#vig}

Algunos invocadores tenían un estado llamado **VIG** que los ponía por delante de los demás. Una [propuesta en GitHub](${PR}) del 29 de diciembre mostraba el efecto con un ejemplo: un VIG que pedía 90 monedas de plata recibía la petición antes que quienes pedían 50, 60 y 70.

La [versión 3.0.0](${RELEASE}) salió el 30 de diciembre a las 7:01, hora peninsular:

- **Los VIG ya no van primero**, y tampoco el fundador del addon. VIG es ahora solo un aspecto dorado.
- **Las coronas** sobre la cabeza de los VIG y del fundador han desaparecido.
- **El precio mínimo es 1 moneda de oro**, salvo en la hora con descuento que el addon tiene cada día.
- **Tras actualizar hay que cerrar el juego y volver a abrirlo**: \`/reload\` no basta.

Poco antes del lanzamiento, un jugador avisó de que el VIG aún influía en a quién se contactaba primero. El autor [lo confirmó y lo corrigió](${ISSUE}) en la misma versión.

Queda un punto en disputa. [Algunos jugadores en el foro](${FORUM}) dicen que el VIG se daba a quien donaba dinero real. El autor lo describe como un agradecimiento a quienes ayudaron al principio. No hemos encontrado pruebas públicas que lo resuelvan.

## ¿Está permitido Wuber? {#blizzard}

**Blizzard no lo ha dicho.** En el foro americano hay muchos hilos y, la mañana del 30 de diciembre, no encontramos ninguna respuesta de Blizzard. El creador de contenido [HelloJTello](${TELLO}) cuenta que el autor quiere pedir una aclaración a Blizzard precisamente sobre el VIG.

Estas son las [reglas de Blizzard sobre los addons](${POLICY}) que importan aquí:

- los addons deben ser gratuitos, sin funciones ni servicios de pago;
- el código debe ser visible para todos;
- las peticiones de donaciones pueden estar en la web del addon, no en el juego;
- Blizzard puede desactivar cualquier función de un addon a su criterio.

Wuber es gratuito y su código es público. Si el antiguo VIG incumplía la primera regla depende de cómo se repartía, y eso solo puede decidirlo Blizzard.

## Si queréis usarlo {#consejos}

- Comprobad el precio antes de confirmar y pagad solo cuando hayáis llegado.
- Descargadlo de CurseForge o desde los enlaces de la web oficial, no de copias.
- Blizzard podría limitarlo en cualquier momento: no baséis en él vuestros planes para ganar oro.

En nuestra [guía de addons e interfaz](/es/guides/wow-forever-addons-interface) veréis qué ofrece ya el juego sin instalar nada.`,
  ),
  faq: {
    en: [
      {
        q: "What is Wuber in WoW Forever?",
        a: "A free addon that lists the Warlocks who are available to summon players for gold, with their location and price, and lets you book one with a click. It also handles food and water deliveries from Mages.",
      },
      {
        q: "Is Wuber banned by Blizzard?",
        a: "No, but it has not been approved either. As of the morning of 30 December 2026 Blizzard had made no public statement about it. Its addon policy lets it disable any addon function at any time.",
      },
      {
        q: "What was VIG in Wuber?",
        a: "A status that put some drivers ahead of the others, even with a higher price. Since version 3.0.0 of 30 December 2026 it is only a gold look and gives no priority.",
      },
      {
        q: "Do meeting stones summon players in WoW Forever?",
        a: "No. To be summoned you need a Warlock with Ritual of Summoning and two other group members who click the portal.",
      },
    ],
    it: [
      {
        q: "Che cos'è Wuber in WoW Forever?",
        a: "Un addon gratuito che elenca i Warlock disponibili a evocare altri giocatori in cambio d'oro, con posizione e prezzo, e permette di prenotarne uno con un clic. Gestisce anche le consegne di cibo e acqua dei Mage.",
      },
      {
        q: "Wuber è vietato da Blizzard?",
        a: "No, ma non è nemmeno approvato. La mattina del 30 dicembre 2026 Blizzard non aveva ancora detto niente in pubblico. Le sue regole le permettono di disattivare in qualsiasi momento le funzioni di un addon.",
      },
      {
        q: "Che cos'era il VIG di Wuber?",
        a: "Uno stato che metteva alcuni evocatori davanti agli altri, anche con un prezzo più alto. Dalla versione 3.0.0 del 30 dicembre 2026 è solo un aspetto dorato e non dà precedenza.",
      },
      {
        q: "Le meeting stone evocano i giocatori in WoW Forever?",
        a: "No. Per essere evocati servono un Warlock con Ritual of Summoning e altri due membri del gruppo che cliccano sul portale.",
      },
    ],
    es: [
      {
        q: "¿Qué es Wuber en WoW Forever?",
        a: "Un addon gratuito que muestra los Warlocks disponibles para invocar a otros jugadores por oro, con su posición y su precio, y permite reservar uno con un clic. También gestiona entregas de comida y agua de los Mage.",
      },
      {
        q: "¿Blizzard ha prohibido Wuber?",
        a: "No, pero tampoco lo ha aprobado. La mañana del 30 de diciembre de 2026 Blizzard no había dicho nada en público. Sus reglas le permiten desactivar las funciones de un addon en cualquier momento.",
      },
      {
        q: "¿Qué era el VIG de Wuber?",
        a: "Un estado que ponía a algunos invocadores por delante de los demás, incluso con un precio más alto. Desde la versión 3.0.0 del 30 de diciembre de 2026 es solo un aspecto dorado y no da prioridad.",
      },
      {
        q: "¿Las piedras de encuentro invocan jugadores en WoW Forever?",
        a: "No. Para que os invoquen hacen falta un Warlock con Ritual of Summoning y otros dos miembros del grupo que hagan clic en el portal.",
      },
    ],
  },
};

export default item;
