import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * PTR di WoW Forever comparso nel launcher di Battle.net (30/11/2026). Fonte: Wowhead (Squishei), 30/11. NON è un
 * annuncio di Blizzard: è un'osservazione sul launcher, che non abbiamo verificato di persona. Anche la primavera 2027
 * e ciò che il PTR proverà (intervista di MrGM) sono riportati da Wowhead. La cadenza di quattro mesi e le incursioni
 * del 9/12 sono già nelle nostre news.
 */
const WH = "https://www.wowhead.com/forever/news/wow-forever-ptr-added-to-battle-net-launcher-384019";

/** Il PTR è aperto dal 15/12 (ora americana): aggiornata il 16/12, il racconto è nella news nuova. */
const OPEN_SLUG = "wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode";

const item: NewsItem = {
  slug: "wow-forever-ptr-battle-net-launcher-next-content-update",
  date: "2026-11-30",
  updated: "2026-12-16",
  source: "site",
  topic: "news",
  image: media.newsPtrLauncher.src,
  imageAlt: media.newsPtrLauncher.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-release-date"],
  title: n(
    "WoW Forever PTR appeared in the Battle.net launcher on 30 November; the test servers are now open",
    "Il PTR di WoW Forever è comparso nel launcher di Battle.net il 30 novembre: ora i server sono aperti",
    "El PTR de WoW Forever apareció en el launcher de Battle.net el 30 de noviembre: ya está abierto",
  ),
  metaTitle: n(
    "WoW Forever PTR added to the Battle.net launcher",
    "WoW Forever: il PTR compare nel launcher di Battle.net",
    "WoW Forever: el PTR aparece en el launcher de Battle.net",
  ),
  summary: n(
    "On 30 November 2026 a WoW Forever PTR entry appeared in the Battle.net launcher, in place of the Forever Beta, according to Wowhead. Blizzard then opened the test servers on 15 December, US time, with patch 1.60.2. The PTR (Public Test Realm) is where players try an update before it goes live. This article tells how the entry appeared and what the developers had said about the PTR.",
    "Il 30 novembre 2026 nel launcher di Battle.net è comparsa la voce WoW Forever PTR, al posto della Forever Beta, secondo Wowhead. Blizzard ha poi aperto i server di prova il 15 dicembre, ora americana, con la patch 1.60.2. Il PTR (Public Test Realm) è il posto in cui i giocatori provano un aggiornamento prima che arrivi sui server live. Qui raccontiamo come è comparsa la voce e cosa avevano detto gli sviluppatori sul PTR.",
    "El 30 de noviembre de 2026 apareció en el launcher de Battle.net la entrada WoW Forever PTR, en lugar de la Forever Beta, según Wowhead. Blizzard abrió después los servidores de pruebas el 15 de diciembre, hora de América, con el parche 1.60.2. El PTR (Public Test Realm) es donde los jugadores prueban una actualización antes de que llegue a los servidores en vivo. Aquí contamos cómo apareció la entrada y qué habían dicho los desarrolladores sobre el PTR.",
  ),
  description: n(
    "A WoW Forever PTR entry replaced the Forever Beta in the Battle.net launcher on 30 November 2026, Wowhead reported. The servers opened on 15 December.",
    "Dal 30 novembre 2026 nel launcher di Battle.net c'è il PTR di WoW Forever al posto della beta, secondo Wowhead. Server aperti dal 15 dicembre.",
    "Desde el 30 de noviembre de 2026 el launcher de Battle.net muestra el PTR de WoW Forever en lugar de la beta, según Wowhead. Abierto el 15 de diciembre.",
  ),
  highlights: {
    en: [
      { label: "Launcher", text: "WoW Forever PTR listed since 30 November, Forever Beta removed", anchor: "what-changed" },
      { label: "Servers", text: "closed at the end of November, open since 15 December", anchor: "what-changed" },
      { label: "What a PTR is", text: "public test servers for an update before it goes live", anchor: "what-is-the-ptr" },
      { label: "Next update", text: "Blizzard aims for about one every four months", anchor: "next-update" },
      { label: "Raids", text: "in interviews Blizzard said the PTR will probably not test raids", anchor: "what-the-ptr-will-test" },
      { label: "Blizzard", text: "no announcement at the end of November", anchor: "not-official" },
    ],
    it: [
      { label: "Launcher", text: "WoW Forever PTR in elenco dal 30 novembre, Forever Beta tolta", anchor: "cosa-e-cambiato" },
      { label: "Server", text: "chiusi a fine novembre, aperti dal 15 dicembre", anchor: "cosa-e-cambiato" },
      { label: "Cos'è un PTR", text: "server pubblici di prova per un aggiornamento prima che arrivi sui live", anchor: "cose-il-ptr" },
      { label: "Prossimo aggiornamento", text: "Blizzard punta a circa uno ogni quattro mesi", anchor: "prossimo-aggiornamento" },
      { label: "Incursioni", text: "nelle interviste Blizzard ha detto che il PTR probabilmente non le proverà", anchor: "cosa-provera-il-ptr" },
      { label: "Blizzard", text: "a fine novembre nessun annuncio", anchor: "non-ufficiale" },
    ],
    es: [
      { label: "Launcher", text: "WoW Forever PTR en la lista desde el 30 de noviembre, Forever Beta retirada", anchor: "que-ha-cambiado" },
      { label: "Servidores", text: "cerrados a finales de noviembre, abiertos desde el 15 de diciembre", anchor: "que-ha-cambiado" },
      { label: "Qué es un PTR", text: "servidores públicos de pruebas para una actualización antes de que salga", anchor: "que-es-el-ptr" },
      { label: "Próxima actualización", text: "Blizzard apunta a una cada cuatro meses, más o menos", anchor: "proxima-actualizacion" },
      { label: "Bandas", text: "en entrevistas Blizzard dijo que el PTR probablemente no las probará", anchor: "que-probara-el-ptr" },
      { label: "Blizzard", text: "a finales de noviembre, sin anuncio", anchor: "no-oficial" },
    ],
  },
  body: n(
    `**Update of 16 December 2026.** The PTR is now open, with patch 1.60.2: how to join and what is in it is in our [new article](/en/news/${OPEN_SLUG}). What follows is the situation at the end of November.

A new entry showed up in the Battle.net launcher on 30 November 2026: WoW Forever PTR. Wowhead noticed it the same day. It is a small technical change, but it is the first sign of how Blizzard will test the updates of WoW Forever now that the game is live. This article separates what has been seen from what Blizzard has actually said.

## What changed in the launcher {#what-changed}

[According to Wowhead](${WH}), on the morning of 30 November (US time) the Battle.net launcher was updated in two ways:

- the **Forever Beta** entry, left over from the beta that closed on 23 October, was removed;
- a **WoW Forever PTR** entry was added to the game's version list.

The entry is there, the content is not: Wowhead writes that the PTR servers have not been updated yet. Installing it today gives you nothing new to play.

## What a PTR is {#what-is-the-ptr}

PTR stands for Public Test Realm. It is a separate copy of the game, on its own servers, where Blizzard puts an update before releasing it, so that players can try it and report bugs. Characters and progress on the PTR are separate from the live game. World of Warcraft and Classic have had one for years; for WoW Forever it would be the first since launch, because until now testing happened in the closed beta.

## When the next update could arrive {#next-update}

Blizzard has not given a date. What it has said is the pace: about one update every four months, three a year, as we explained in our article on the [update cadence](/en/news/blizzard-layering-cadence-dual-spec). Wowhead adds that the roadmap places the next release in spring 2027.

Before that there is content already scheduled: the raids open on **9 December**, covered in our article on the [raids of 9 December](/en/news/raids-december-9-developer-interviews). A PTR entry at the end of November fits with testing that starts in the weeks after the raids, but that is a deduction, not an announcement.

## What the PTR will probably test {#what-the-ptr-will-test}

Wowhead recalls what the developers said in the interview with the creator MrGM in November: WoW Forever will have a PTR for general stability, but Blizzard will probably not use it to test raids and may hide some questlines. In other words, do not expect to see all of the next update in advance: the idea is to check that things work, not to reveal the content.

## Why this is not official {#not-official}

- **Blizzard has not announced the PTR.** There is no article, no forum post and no date. When we checked on the morning of 1 December, the last official post on WoW Forever was still the hotfix entry of 25 November.
- **The source is one observation.** Wowhead saw the entry in the launcher and published a screenshot. We have not checked the launcher ourselves.
- **A launcher entry is not a schedule.** Entries can appear well before the servers open.

We will update this article when Blizzard opens the PTR or publishes test notes. For the dates already confirmed, see our guide to the [release date and schedule](/en/guides/wow-forever-release-date).`,
    `**Aggiornamento del 16 dicembre 2026.** Il PTR ora è aperto, con la patch 1.60.2: come entrare e cosa c'è dentro è nella [news nuova](/it/news/${OPEN_SLUG}). Quello che segue è la situazione di fine novembre.

Il 30 novembre 2026 nel launcher di Battle.net è comparsa una voce nuova: WoW Forever PTR. Wowhead se n'è accorto lo stesso giorno. È un cambio tecnico piccolo, ma è il primo segnale di come Blizzard proverà gli aggiornamenti di WoW Forever ora che il gioco è uscito. Questo articolo separa ciò che si è visto da ciò che Blizzard ha detto davvero.

## Cosa è cambiato nel launcher {#cosa-e-cambiato}

[Secondo Wowhead](${WH}), la mattina del 30 novembre (ora degli Stati Uniti) il launcher di Battle.net è stato aggiornato in due modi:

- la voce **Forever Beta**, rimasta dalla beta chiusa il 23 ottobre, è stata tolta;
- nell'elenco delle versioni del gioco è stata aggiunta la voce **WoW Forever PTR**.

La voce c'è, i contenuti no: Wowhead scrive che i server del PTR non sono ancora stati aggiornati. Installarlo oggi non dà niente di nuovo da giocare.

## Cos'è un PTR {#cose-il-ptr}

PTR sta per Public Test Realm. È una copia separata del gioco, su server suoi, in cui Blizzard mette un aggiornamento prima di pubblicarlo, così i giocatori possono provarlo e segnalare i bug. Personaggi e progressi sul PTR sono separati dal gioco live. World of Warcraft e Classic ne hanno uno da anni; per WoW Forever sarebbe il primo dopo il lancio, perché finora le prove si sono fatte nella beta chiusa.

## Quando può arrivare il prossimo aggiornamento {#prossimo-aggiornamento}

Blizzard non ha dato una data. Ha detto il ritmo: circa un aggiornamento ogni quattro mesi, tre all'anno, come abbiamo spiegato nell'articolo sulla [cadenza degli aggiornamenti](/it/news/blizzard-layering-cadence-dual-spec). Wowhead aggiunge che la roadmap colloca la prossima uscita nella primavera del 2027.

Prima c'è un contenuto già in calendario: le incursioni aprono il **9 dicembre**, e ne parliamo nell'articolo sulle [incursioni del 9 dicembre](/it/news/raids-december-9-developer-interviews). Una voce PTR a fine novembre è compatibile con prove che partono nelle settimane dopo le incursioni, ma è una deduzione, non un annuncio.

## Cosa proverà probabilmente il PTR {#cosa-provera-il-ptr}

Wowhead ricorda quello che gli sviluppatori hanno detto a novembre nell'intervista con il creator MrGM: WoW Forever avrà un PTR per la stabilità generale, ma Blizzard probabilmente non lo userà per provare le incursioni e potrebbe nascondere alcune serie di missioni. In altre parole, non aspettatevi di vedere in anticipo tutto il prossimo aggiornamento: l'idea è controllare che le cose funzionino, non svelare i contenuti.

## Perché non è ufficiale {#non-ufficiale}

- **Blizzard non ha annunciato il PTR.** Non c'è un articolo, non c'è un post sul forum e non c'è una data. Quando abbiamo controllato, la mattina del 1° dicembre, l'ultimo post ufficiale su WoW Forever era ancora la voce degli hotfix del 25 novembre.
- **La fonte è una sola osservazione.** Wowhead ha visto la voce nel launcher e ha pubblicato uno screenshot. Noi non abbiamo controllato il launcher di persona.
- **Una voce nel launcher non è un calendario.** Le voci possono comparire molto prima che i server aprano.

Aggiorneremo questo articolo quando Blizzard aprirà il PTR o pubblicherà le note delle prove. Per le date già confermate c'è la nostra guida a [data di uscita e calendario](/it/guides/wow-forever-release-date).`,
    `**Actualización del 16 de diciembre de 2026.** El PTR ya está abierto, con el parche 1.60.2: cómo entrar y qué trae está en nuestra [nueva noticia](/es/news/${OPEN_SLUG}). Lo que sigue es la situación de finales de noviembre.

El 30 de noviembre de 2026 apareció una entrada nueva en el launcher de Battle.net: WoW Forever PTR. Wowhead lo vio ese mismo día. Es un cambio técnico pequeño, pero es la primera señal de cómo va a probar Blizzard las actualizaciones de WoW Forever ahora que el juego ya ha salido. Este artículo separa lo que se ha visto de lo que Blizzard ha dicho de verdad.

## Qué ha cambiado en el launcher {#que-ha-cambiado}

[Según Wowhead](${WH}), la mañana del 30 de noviembre (hora de Estados Unidos) el launcher de Battle.net se actualizó de dos maneras:

- se retiró la entrada **Forever Beta**, que seguía ahí desde la beta cerrada el 23 de octubre;
- se añadió la entrada **WoW Forever PTR** a la lista de versiones del juego.

La entrada está, el contenido no: Wowhead escribe que los servidores del PTR aún no se han actualizado. Instalarlo hoy no da nada nuevo que jugar.

## Qué es un PTR {#que-es-el-ptr}

PTR significa Public Test Realm. Es una copia separada del juego, en servidores propios, donde Blizzard pone una actualización antes de publicarla para que los jugadores la prueben y avisen de los errores. Los personajes y el progreso del PTR van aparte del juego en vivo. World of Warcraft y Classic tienen uno desde hace años; para WoW Forever sería el primero desde el lanzamiento, porque hasta ahora las pruebas se hicieron en la beta cerrada.

## Cuándo puede llegar la próxima actualización {#proxima-actualizacion}

Blizzard no ha dado fecha. Lo que sí ha dicho es el ritmo: más o menos una actualización cada cuatro meses, tres al año, como explicamos en el artículo sobre el [ritmo de las actualizaciones](/es/news/blizzard-layering-cadence-dual-spec). Wowhead añade que la hoja de ruta sitúa el próximo lanzamiento en la primavera de 2027.

Antes hay contenido ya programado: las bandas abren el **9 de diciembre**, y lo contamos en el artículo sobre las [bandas del 9 de diciembre](/es/news/raids-december-9-developer-interviews). Una entrada de PTR a finales de noviembre encaja con unas pruebas que empiecen en las semanas posteriores a las bandas, pero es una deducción, no un anuncio.

## Qué probará seguramente el PTR {#que-probara-el-ptr}

Wowhead recuerda lo que dijeron los desarrolladores en noviembre, en la entrevista con el creador MrGM: WoW Forever tendrá un PTR para la estabilidad general, pero Blizzard probablemente no lo usará para probar las bandas y podría ocultar algunas cadenas de misiones. Es decir, no esperes ver por adelantado toda la próxima actualización: la idea es comprobar que las cosas funcionan, no enseñar el contenido.

## Por qué no es oficial {#no-oficial}

- **Blizzard no ha anunciado el PTR.** No hay artículo, ni mensaje en el foro, ni fecha. Cuando lo revisamos, la mañana del 1 de diciembre, el último mensaje oficial sobre WoW Forever seguía siendo la entrada de hotfixes del 25 de noviembre.
- **La fuente es una sola observación.** Wowhead vio la entrada en el launcher y publicó una captura. Nosotros no hemos comprobado el launcher en persona.
- **Una entrada en el launcher no es un calendario.** Las entradas pueden aparecer mucho antes de que abran los servidores.

Actualizaremos este artículo cuando Blizzard abra el PTR o publique las notas de las pruebas. Para las fechas ya confirmadas tienes nuestra guía de la [fecha de salida y el calendario](/es/guides/wow-forever-release-date).`,
  ),
  faq: {
    en: [
      {
        q: "Is there a PTR for WoW Forever?",
        a: "Yes. Blizzard opened it on 15 December 2026, US time, with patch 1.60.2. The entry had been in the Battle.net launcher since 30 November, according to Wowhead.",
      },
      {
        q: "When did the WoW Forever PTR open?",
        a: "On 15 December 2026, US time (the night of 16 December in Europe). To join, change the game version to PTR (WoW: Forever) in the Battle.net app.",
      },
      {
        q: "When is the next WoW Forever content update?",
        a: "The raids open on 9 December 2026. After that, Blizzard has said it aims for about one update every four months; Wowhead reports that the roadmap places the next release in spring 2027. No exact date has been given.",
      },
      {
        q: "Will the WoW Forever PTR let players test raids?",
        a: "Probably not. In an interview with the creator MrGM in November 2026, as summarised by Wowhead, the developers said the PTR is meant for general stability, that raids will likely not be tested there and that some questlines may be hidden.",
      },
    ],
    it: [
      {
        q: "Esiste un PTR per WoW Forever?",
        a: "Sì. Blizzard l'ha aperto il 15 dicembre 2026, ora americana, con la patch 1.60.2. La voce era nel launcher di Battle.net dal 30 novembre, secondo Wowhead.",
      },
      {
        q: "Quando ha aperto il PTR di WoW Forever?",
        a: "Il 15 dicembre 2026, ora americana (la notte del 16 in Italia). Per entrare si cambia la versione del gioco in PTR (WoW: Forever) nell'app Battle.net.",
      },
      {
        q: "Quando esce il prossimo aggiornamento di WoW Forever?",
        a: "Le incursioni aprono il 9 dicembre 2026. Dopo, Blizzard ha detto di puntare a circa un aggiornamento ogni quattro mesi; Wowhead riporta che la roadmap colloca la prossima uscita nella primavera del 2027. Una data precisa non c'è.",
      },
      {
        q: "Sul PTR di WoW Forever si potranno provare le incursioni?",
        a: "Probabilmente no. Nell'intervista di novembre 2026 con il creator MrGM, riassunta da Wowhead, gli sviluppatori hanno detto che il PTR serve alla stabilità generale, che le incursioni probabilmente non verranno provate lì e che alcune serie di missioni potrebbero essere nascoste.",
      },
    ],
    es: [
      {
        q: "¿Hay un PTR para WoW Forever?",
        a: "Sí. Blizzard lo abrió el 15 de diciembre de 2026, hora de América, con el parche 1.60.2. La entrada estaba en el launcher de Battle.net desde el 30 de noviembre, según Wowhead.",
      },
      {
        q: "¿Cuándo abrió el PTR de WoW Forever?",
        a: "El 15 de diciembre de 2026, hora de América (la noche del 16 en España). Para entrar, cambia la versión del juego a PTR (WoW: Forever) en la aplicación de Battle.net.",
      },
      {
        q: "¿Cuándo sale la próxima actualización de WoW Forever?",
        a: "Las bandas abren el 9 de diciembre de 2026. Después, Blizzard ha dicho que apunta a una actualización cada cuatro meses, más o menos; Wowhead indica que la hoja de ruta sitúa el próximo lanzamiento en la primavera de 2027. No hay fecha exacta.",
      },
      {
        q: "¿Se podrán probar las bandas en el PTR de WoW Forever?",
        a: "Probablemente no. En la entrevista de noviembre de 2026 con el creador MrGM, resumida por Wowhead, los desarrolladores dijeron que el PTR sirve para la estabilidad general, que las bandas seguramente no se probarán ahí y que algunas cadenas de misiones podrían ocultarse.",
      },
    ],
  },
};

export default item;
