import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Cambio alla guida di World of Warcraft (30/11/2026). Fonte: l'articolo ufficiale "A Note from Holly Longdale and
 * Ion Hazzikostas" su Blizzard News (id 24315284), online la sera del 30/11 in Europa. Dentro ci sono solo le due
 * lettere: nessuna data per il passaggio, nessun annuncio su Forever. Il ruolo precedente di Hazzikostas non è nel
 * testo e quindi non è scritto qui.
 */
const NOTE = "https://worldofwarcraft.blizzard.com/en-us/news/24315284";

const item: NewsItem = {
  slug: "ion-hazzikostas-executive-producer-wow-holly-longdale-new-role",
  date: "2026-11-30",
  source: "blizzard",
  topic: "news",
  url: NOTE,
  image: media.newsExecutiveProducer.src,
  imageAlt: media.newsExecutiveProducer.alt,
  guides: ["what-is-wow-forever"],
  title: n(
    "Ion Hazzikostas is World of Warcraft's new executive producer; Holly Longdale takes a new Blizzard role",
    "Ion Hazzikostas nuovo executive producer di World of Warcraft; Holly Longdale cambia ruolo in Blizzard",
    "Ion Hazzikostas, nuevo productor ejecutivo de World of Warcraft; Holly Longdale cambia de puesto en Blizzard",
  ),
  metaTitle: n(
    "WoW Forever: Ion Hazzikostas new WoW executive producer",
    "WoW Forever: Ion Hazzikostas nuovo executive producer",
    "WoW Forever: Ion Hazzikostas, nuevo productor ejecutivo",
  ),
  summary: n(
    "On 30 November 2026 Blizzard announced that Ion Hazzikostas is the new executive producer of World of Warcraft, the role that also covers WoW Forever. He takes over from Holly Longdale, who stays at Blizzard to lead a new group called Franchise Development & Strategic Ventures, with a dedicated team for the company's legacy games. The note says the teams making WoW stay the same and announces no change to WoW Forever; Hazzikostas promises more news in the coming weeks and months.",
    "Il 30 novembre 2026 Blizzard ha annunciato che Ion Hazzikostas è il nuovo executive producer di World of Warcraft, il ruolo che copre anche WoW Forever. Prende il posto di Holly Longdale, che resta in Blizzard per guidare un nuovo gruppo chiamato Franchise Development & Strategic Ventures, con una squadra dedicata ai giochi storici dell'azienda. La nota dice che le squadre che fanno WoW restano le stesse e non annuncia nessun cambio per WoW Forever; Hazzikostas promette altre notizie nelle prossime settimane e nei prossimi mesi.",
    "El 30 de noviembre de 2026 Blizzard anunció que Ion Hazzikostas es el nuevo productor ejecutivo de World of Warcraft, el puesto que también abarca WoW Forever. Sustituye a Holly Longdale, que sigue en Blizzard para dirigir un nuevo grupo llamado Franchise Development & Strategic Ventures, con un equipo dedicado a los juegos clásicos de la compañía. La nota dice que los equipos que hacen WoW siguen siendo los mismos y no anuncia ningún cambio para WoW Forever; Hazzikostas promete más novedades en las próximas semanas y meses.",
  ),
  description: n(
    "Blizzard, 30 November 2026: Ion Hazzikostas replaces Holly Longdale as executive producer of World of Warcraft. What it means for WoW Forever.",
    "Blizzard, 30 novembre 2026: Ion Hazzikostas sostituisce Holly Longdale come executive producer di World of Warcraft. Cosa cambia per WoW Forever.",
    "Blizzard, 30 de noviembre de 2026: Ion Hazzikostas releva a Holly Longdale como productor ejecutivo de World of Warcraft. Qué cambia en WoW Forever.",
  ),
  highlights: {
    en: [
      { label: "Who", text: "Ion Hazzikostas is the new executive producer of World of Warcraft", anchor: "what-was-announced" },
      { label: "When", text: "announced on 30 November 2026 on Blizzard News", anchor: "what-was-announced" },
      { label: "Longdale", text: "stays at Blizzard, leading Franchise Development & Strategic Ventures", anchor: "longdale-new-role" },
      { label: "Legacy games", text: "a dedicated team for the older Warcraft, StarCraft and Diablo games and Heroes of the Storm", anchor: "longdale-new-role" },
      { label: "WoW Forever", text: "no change announced; the teams stay the same", anchor: "what-it-means-for-forever" },
      { label: "Next", text: "more news promised in the coming weeks and months", anchor: "what-we-do-not-know" },
    ],
    it: [
      { label: "Chi", text: "Ion Hazzikostas è il nuovo executive producer di World of Warcraft", anchor: "cosa-e-stato-annunciato" },
      { label: "Quando", text: "annuncio del 30 novembre 2026 su Blizzard News", anchor: "cosa-e-stato-annunciato" },
      { label: "Longdale", text: "resta in Blizzard e guida Franchise Development & Strategic Ventures", anchor: "nuovo-ruolo-di-longdale" },
      { label: "Giochi storici", text: "una squadra dedicata ai vecchi Warcraft, StarCraft e Diablo e a Heroes of the Storm", anchor: "nuovo-ruolo-di-longdale" },
      { label: "WoW Forever", text: "nessun cambio annunciato; le squadre restano le stesse", anchor: "cosa-cambia-per-forever" },
      { label: "Poi", text: "altre notizie promesse nelle prossime settimane e nei prossimi mesi", anchor: "cosa-non-sappiamo" },
    ],
    es: [
      { label: "Quién", text: "Ion Hazzikostas es el nuevo productor ejecutivo de World of Warcraft", anchor: "que-se-ha-anunciado" },
      { label: "Cuándo", text: "anuncio del 30 de noviembre de 2026 en Blizzard News", anchor: "que-se-ha-anunciado" },
      { label: "Longdale", text: "sigue en Blizzard al frente de Franchise Development & Strategic Ventures", anchor: "nuevo-puesto-de-longdale" },
      { label: "Juegos clásicos", text: "un equipo dedicado a los antiguos Warcraft, StarCraft y Diablo y a Heroes of the Storm", anchor: "nuevo-puesto-de-longdale" },
      { label: "WoW Forever", text: "ningún cambio anunciado; los equipos siguen siendo los mismos", anchor: "que-cambia-para-forever" },
      { label: "Después", text: "más novedades prometidas en las próximas semanas y meses", anchor: "que-no-sabemos" },
    ],
  },
  body: n(
    `World of Warcraft has a new executive producer, less than a month after the launch of WoW Forever. Blizzard announced it on 30 November 2026 with two short letters published together, one from Holly Longdale and one from Ion Hazzikostas. Here is what they say, and what they leave open.

## What was announced {#what-was-announced}

In the article [A Note from Holly Longdale and Ion Hazzikostas](${NOTE}), Longdale writes that she is taking on a new role at Blizzard and that **Ion Hazzikostas steps up as executive producer of World of Warcraft**. The executive producer is the person responsible for WoW as a whole, in all its versions: the modern game, Classic and WoW Forever.

Longdale explains the timing with the last couple of months: meeting players at BlizzCon, then the launch of WoW Forever and the response to it, made her and others think about what comes next. She describes Hazzikostas as her partner in almost everything the team has done and says nobody knows the game, the team and the community better.

## Holly Longdale's new role {#longdale-new-role}

Longdale is not leaving Blizzard. She will lead a group called **Franchise Development & Strategic Ventures**, which she sums up in two parts:

- **A dedicated team for Blizzard's legacy games.** She names the foundational Warcraft, StarCraft and Diablo games and Heroes of the Storm, and says the response to recent releases showed how much they still matter to players.
- **Bringing Blizzard's worlds to more people.** A team that works with the existing ones, inside Blizzard and outside, on new ideas across games, partnerships and more. No project is named.

In the letter Longdale recalls that she first led Classic and then became executive producer of WoW as a whole. She is also the person who, on 17 November, said that more people play WoW Forever each week than World of Warcraft has seen in 15 years: we covered it in our article on [Forever by the numbers](/en/news/forever-by-the-numbers-15-million-characters).

## What it means for WoW Forever {#what-it-means-for-forever}

For now, nothing changes in the game. Three points from the note:

- **The teams stay the same.** Longdale writes that the people making WoW are the ones players already know.
- **No change of plans is announced.** The note does not mention the roadmap, the raids of 9 December or any feature of WoW Forever. What Blizzard has said so far still stands: see our articles on the [raids of 9 December](/en/news/raids-december-9-developer-interviews) and on the [update cadence](/en/news/blizzard-layering-cadence-dual-spec).
- **Every version counts.** Hazzikostas closes by saying he will do everything he can for World of Warcraft and for everyone who plays it, whichever version of the game they call home.

## What we do not know yet {#what-we-do-not-know}

The note gives no date for the handover and does not say who, if anyone, takes over the work Hazzikostas did until now. It also says nothing specific about the future of WoW Forever under the new executive producer. Hazzikostas writes only that players will hear more about what is next over the coming weeks and months.

We will update this article when Blizzard adds details. If you are new to the game, start from our guide to [what WoW Forever is](/en/guides/what-is-wow-forever).`,
    `World of Warcraft ha un nuovo executive producer, a meno di un mese dal lancio di WoW Forever. Blizzard lo ha annunciato il 30 novembre 2026 con due brevi lettere pubblicate insieme, una di Holly Longdale e una di Ion Hazzikostas. Ecco che cosa dicono, e che cosa lasciano aperto.

## Cosa è stato annunciato {#cosa-e-stato-annunciato}

Nell'articolo [A Note from Holly Longdale and Ion Hazzikostas](${NOTE}) Longdale scrive che assume un nuovo ruolo in Blizzard e che **Ion Hazzikostas diventa executive producer di World of Warcraft**. L'executive producer è la persona responsabile di WoW nel suo insieme, in tutte le versioni: il gioco moderno, Classic e WoW Forever.

Longdale spiega il momento con gli ultimi due mesi: l'incontro con i giocatori alla BlizzCon, poi il lancio di WoW Forever e la risposta che ha avuto, hanno fatto pensare lei e altri a che cosa viene dopo. Descrive Hazzikostas come il suo compagno di lavoro in quasi tutto ciò che la squadra ha fatto e dice che nessuno conosce meglio il gioco, la squadra e la community.

## Il nuovo ruolo di Holly Longdale {#nuovo-ruolo-di-longdale}

Longdale non lascia Blizzard. Guiderà un gruppo chiamato **Franchise Development & Strategic Ventures**, che riassume in due parti:

- **Una squadra dedicata ai giochi storici di Blizzard.** Cita i primi Warcraft, StarCraft e Diablo e Heroes of the Storm, e dice che la risposta alle uscite recenti ha mostrato quanto contino ancora per i giocatori.
- **Portare i mondi di Blizzard a più persone.** Una squadra che lavora con quelle esistenti, dentro e fuori Blizzard, su idee nuove fra giochi, collaborazioni e altro. Nessun progetto viene nominato.

Nella lettera Longdale ricorda di aver guidato prima Classic e poi tutto WoW come executive producer. È anche la persona che il 17 novembre ha detto che ogni settimana gioca a WoW Forever più gente di quanta World of Warcraft ne abbia vista in 15 anni: ne abbiamo parlato nell'articolo sui [numeri di Forever](/it/news/forever-by-the-numbers-15-million-characters).

## Cosa cambia per WoW Forever {#cosa-cambia-per-forever}

Per ora, nel gioco non cambia niente. Tre punti dalla nota:

- **Le squadre restano le stesse.** Longdale scrive che chi fa WoW sono le persone che i giocatori conoscono già.
- **Nessun cambio di programma annunciato.** La nota non parla della roadmap, delle incursioni del 9 dicembre né di alcuna funzione di WoW Forever. Vale quello che Blizzard ha detto finora: lo trovate nei nostri articoli sulle [incursioni del 9 dicembre](/it/news/raids-december-9-developer-interviews) e sulla [cadenza degli aggiornamenti](/it/news/blizzard-layering-cadence-dual-spec).
- **Ogni versione conta.** Hazzikostas chiude dicendo che farà tutto il possibile per World of Warcraft e per chiunque ci giochi, qualunque sia la versione che considera casa.

## Cosa non sappiamo ancora {#cosa-non-sappiamo}

La nota non dà una data per il passaggio e non dice chi prende, se qualcuno lo prende, il lavoro che Hazzikostas ha fatto finora. Non dice niente di preciso nemmeno sul futuro di WoW Forever con il nuovo executive producer. Hazzikostas scrive soltanto che nelle prossime settimane e nei prossimi mesi i giocatori sapranno di più su ciò che arriva.

Aggiorneremo questo articolo quando Blizzard darà altri dettagli. Se siete nuovi, partite dalla nostra guida su [che cos'è WoW Forever](/it/guides/what-is-wow-forever).`,
    `World of Warcraft tiene nuevo productor ejecutivo, menos de un mes después del lanzamiento de WoW Forever. Blizzard lo anunció el 30 de noviembre de 2026 con dos cartas breves publicadas juntas, una de Holly Longdale y otra de Ion Hazzikostas. Esto es lo que dicen y lo que dejan abierto.

## Qué se ha anunciado {#que-se-ha-anunciado}

En el artículo [A Note from Holly Longdale and Ion Hazzikostas](${NOTE}), Longdale escribe que asume un nuevo puesto en Blizzard y que **Ion Hazzikostas pasa a ser productor ejecutivo de World of Warcraft**. El productor ejecutivo es la persona responsable de WoW en su conjunto, en todas sus versiones: el juego moderno, Classic y WoW Forever.

Longdale explica el momento con los dos últimos meses: el encuentro con los jugadores en la BlizzCon y después el lanzamiento de WoW Forever y la respuesta que tuvo la hicieron pensar, a ella y a otros, en lo que viene después. Describe a Hazzikostas como su compañero en casi todo lo que ha hecho el equipo y dice que nadie conoce mejor el juego, el equipo y la comunidad.

## El nuevo puesto de Holly Longdale {#nuevo-puesto-de-longdale}

Longdale no se va de Blizzard. Dirigirá un grupo llamado **Franchise Development & Strategic Ventures**, que resume en dos partes:

- **Un equipo dedicado a los juegos clásicos de Blizzard.** Menciona los primeros Warcraft, StarCraft y Diablo y Heroes of the Storm, y dice que la respuesta a los lanzamientos recientes mostró cuánto siguen importando a los jugadores.
- **Llevar los mundos de Blizzard a más gente.** Un equipo que trabaja con los existentes, dentro y fuera de Blizzard, en ideas nuevas entre juegos, colaboraciones y más. No se nombra ningún proyecto.

En la carta Longdale recuerda que primero dirigió Classic y después todo WoW como productora ejecutiva. Es también quien el 17 de noviembre dijo que cada semana juega a WoW Forever más gente de la que World of Warcraft ha visto en 15 años: lo contamos en el artículo sobre las [cifras de Forever](/es/news/forever-by-the-numbers-15-million-characters).

## Qué cambia para WoW Forever {#que-cambia-para-forever}

Por ahora, en el juego no cambia nada. Tres puntos de la nota:

- **Los equipos siguen siendo los mismos.** Longdale escribe que quienes hacen WoW son las personas que los jugadores ya conocen.
- **Ningún cambio de planes anunciado.** La nota no habla de la hoja de ruta, de las bandas del 9 de diciembre ni de ninguna función de WoW Forever. Sigue valiendo lo que Blizzard ha dicho hasta ahora: está en nuestros artículos sobre las [bandas del 9 de diciembre](/es/news/raids-december-9-developer-interviews) y sobre el [ritmo de las actualizaciones](/es/news/blizzard-layering-cadence-dual-spec).
- **Todas las versiones cuentan.** Hazzikostas termina diciendo que hará todo lo posible por World of Warcraft y por todos los que lo juegan, sea cual sea la versión que consideren su casa.

## Qué no sabemos todavía {#que-no-sabemos}

La nota no da fecha para el relevo y no dice quién asume, si alguien lo hace, el trabajo que Hazzikostas hacía hasta ahora. Tampoco dice nada concreto sobre el futuro de WoW Forever con el nuevo productor ejecutivo. Hazzikostas escribe solo que en las próximas semanas y meses los jugadores sabrán más sobre lo que viene.

Actualizaremos este artículo cuando Blizzard dé más detalles. Si acabas de llegar, empieza por nuestra guía sobre [qué es WoW Forever](/es/guides/what-is-wow-forever).`,
  ),
  faq: {
    en: [
      {
        q: "Who is the executive producer of World of Warcraft now?",
        a: "Ion Hazzikostas. Blizzard announced on 30 November 2026 that he takes over from Holly Longdale as executive producer of World of Warcraft, the role that covers every version of the game, WoW Forever included.",
      },
      {
        q: "Is Holly Longdale leaving Blizzard?",
        a: "No. According to her letter of 30 November 2026, Holly Longdale stays at Blizzard to lead Franchise Development & Strategic Ventures, which includes a dedicated team for legacy games such as the older Warcraft, StarCraft and Diablo titles and Heroes of the Storm.",
      },
      {
        q: "Does the new executive producer change anything in WoW Forever?",
        a: "Nothing has been announced. The note of 30 November 2026 says the teams making WoW stay the same and does not mention the roadmap or the raids of 9 December. Ion Hazzikostas says players will hear more in the coming weeks and months.",
      },
      {
        q: "When does Ion Hazzikostas take over as executive producer?",
        a: "Blizzard's note of 30 November 2026 gives no date: it only says that Ion Hazzikostas is stepping up as the new executive producer of World of Warcraft.",
      },
    ],
    it: [
      {
        q: "Chi è adesso l'executive producer di World of Warcraft?",
        a: "Ion Hazzikostas. Blizzard ha annunciato il 30 novembre 2026 che prende il posto di Holly Longdale come executive producer di World of Warcraft, il ruolo che copre tutte le versioni del gioco, WoW Forever compreso.",
      },
      {
        q: "Holly Longdale lascia Blizzard?",
        a: "No. Secondo la sua lettera del 30 novembre 2026, Holly Longdale resta in Blizzard per guidare Franchise Development & Strategic Ventures, che comprende una squadra dedicata ai giochi storici come i vecchi Warcraft, StarCraft e Diablo e Heroes of the Storm.",
      },
      {
        q: "Il nuovo executive producer cambia qualcosa in WoW Forever?",
        a: "Non è stato annunciato niente. La nota del 30 novembre 2026 dice che le squadre che fanno WoW restano le stesse e non parla della roadmap né delle incursioni del 9 dicembre. Ion Hazzikostas dice che i giocatori sapranno di più nelle prossime settimane e nei prossimi mesi.",
      },
      {
        q: "Da quando Ion Hazzikostas è executive producer?",
        a: "La nota di Blizzard del 30 novembre 2026 non dà una data: dice soltanto che Ion Hazzikostas diventa il nuovo executive producer di World of Warcraft.",
      },
    ],
    es: [
      {
        q: "¿Quién es ahora el productor ejecutivo de World of Warcraft?",
        a: "Ion Hazzikostas. Blizzard anunció el 30 de noviembre de 2026 que sustituye a Holly Longdale como productor ejecutivo de World of Warcraft, el puesto que abarca todas las versiones del juego, WoW Forever incluido.",
      },
      {
        q: "¿Holly Longdale se va de Blizzard?",
        a: "No. Según su carta del 30 de noviembre de 2026, Holly Longdale sigue en Blizzard para dirigir Franchise Development & Strategic Ventures, que incluye un equipo dedicado a los juegos clásicos, como los antiguos Warcraft, StarCraft y Diablo y Heroes of the Storm.",
      },
      {
        q: "¿Cambia algo en WoW Forever con el nuevo productor ejecutivo?",
        a: "No se ha anunciado nada. La nota del 30 de noviembre de 2026 dice que los equipos que hacen WoW siguen siendo los mismos y no habla de la hoja de ruta ni de las bandas del 9 de diciembre. Ion Hazzikostas dice que los jugadores sabrán más en las próximas semanas y meses.",
      },
      {
        q: "¿Desde cuándo es Ion Hazzikostas productor ejecutivo?",
        a: "La nota de Blizzard del 30 de noviembre de 2026 no da fecha: solo dice que Ion Hazzikostas pasa a ser el nuevo productor ejecutivo de World of Warcraft.",
      },
    ],
  },
};

export default item;
