import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Lettera di Ion Hazzikostas del 14/12/2026 (Blizzard News 24317870), letta per intero il 15/12 mattina.
 * Su Forever dice una cosa sola: non molto dopo Eclipse e la fine della storia di Midnight ci sarà uno sguardo da vicino
 * a un grande aggiornamento. La data di metà febbraio è quella di Eclipse (Midnight), non dell'aggiornamento di Forever.
 */
const LETTER = "https://worldofwarcraft.blizzard.com/en-us/news/24317870/eclipse-and-the-road-ahead-for-the-worldsoul-saga";
const PODCAST_SLUG = "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";
const PIRATE_SLUG = "pirate-raid-teaser-10-player-unannounced-podcast-9";
const CADENCE_SLUG = "blizzard-layering-cadence-dual-spec";
const PTR_SLUG = "wow-forever-ptr-battle-net-launcher-next-content-update";
const EP_SLUG = "ion-hazzikostas-executive-producer-wow-holly-longdale-new-role";

const item: NewsItem = {
  slug: "major-update-preview-2027-ion-hazzikostas-after-eclipse",
  date: "2026-12-14",
  source: "blizzard",
  topic: "news",
  url: LETTER,
  image: media.newsMajorUpdate2027.src,
  imageAlt: media.newsMajorUpdate2027.alt,
  guides: ["wow-forever-release-date", "what-is-wow-forever"],
  title: n(
    "WoW Forever's next major update will be shown in 2027, after Midnight's Eclipse, says Ion Hazzikostas",
    "Il prossimo grande aggiornamento di WoW Forever si vedrà nel 2027, dopo Eclipse: lo dice Ion Hazzikostas",
    "La próxima gran actualización de WoW Forever se verá en 2027, después de Eclipse, según Ion Hazzikostas",
  ),
  metaTitle: n(
    "WoW Forever next major update: preview in 2027",
    "WoW Forever, prossimo aggiornamento: si vedrà nel 2027",
    "WoW Forever: la próxima gran actualización, en 2027",
  ),
  summary: n(
    "In a letter of 14 December 2026 executive producer Ion Hazzikostas says Blizzard will give a close look at a major WoW Forever update not long after Eclipse, the Midnight update now planned for mid-February 2027, likely the 16th. That is the date of Eclipse, not of the WoW Forever update, which has no release date yet.",
    "In una lettera del 14 dicembre 2026 l'executive producer Ion Hazzikostas dice che Blizzard mostrerà da vicino un grande aggiornamento di WoW Forever non molto dopo Eclipse, l'aggiornamento di Midnight ora previsto per metà febbraio 2027, probabilmente il 16. Quella è la data di Eclipse, non dell'aggiornamento di WoW Forever, che non ha ancora una data di uscita.",
    "En una carta del 14 de diciembre de 2026, el productor ejecutivo Ion Hazzikostas dice que Blizzard mostrará de cerca una gran actualización de WoW Forever no mucho después de Eclipse, la actualización de Midnight prevista ahora para mediados de febrero de 2027, probablemente el 16. Esa es la fecha de Eclipse, no la de la actualización de WoW Forever, que aún no tiene fecha de salida.",
  ),
  description: n(
    "When is the next WoW Forever major update? Ion Hazzikostas promises a close look after Eclipse, due in mid-February 2027. What we know so far.",
    "Quando esce il prossimo aggiornamento di WoW Forever? Ion Hazzikostas lo mostrerà dopo Eclipse, previsto a metà febbraio 2027. Cosa si sa.",
    "¿Cuándo llega la próxima gran actualización de WoW Forever? Ion Hazzikostas la mostrará tras Eclipse, a mediados de febrero de 2027.",
  ),
  highlights: {
    en: [
      { label: "What", text: "a close look at a major WoW Forever update", anchor: "letter" },
      { label: "When", text: "not long after Eclipse, likely out on 16 February 2027", anchor: "letter" },
      { label: "Release date", text: "none yet for the WoW Forever update", anchor: "release" },
      { label: "Known content", text: "a level 60 outdoor zone, according to podcast 10", anchor: "content" },
    ],
    it: [
      { label: "Cosa", text: "uno sguardo da vicino a un grande aggiornamento di WoW Forever", anchor: "lettera" },
      { label: "Quando", text: "non molto dopo Eclipse, in uscita probabilmente il 16 febbraio 2027", anchor: "lettera" },
      { label: "Data di uscita", text: "ancora nessuna per l'aggiornamento di WoW Forever", anchor: "uscita" },
      { label: "Contenuti noti", text: "una zona all'aperto per il livello 60, secondo il podcast 10", anchor: "contenuti" },
    ],
    es: [
      { label: "Qué", text: "un vistazo de cerca a una gran actualización de WoW Forever", anchor: "carta" },
      { label: "Cuándo", text: "no mucho después de Eclipse, que saldría el 16 de febrero de 2027", anchor: "carta" },
      { label: "Fecha de salida", text: "aún ninguna para la actualización de WoW Forever", anchor: "salida" },
      { label: "Contenido conocido", text: "una zona al aire libre de nivel 60, según el pódcast 10", anchor: "contenido" },
    ],
  },
  body: n(
    `On 14 December 2026 Blizzard published [a letter from Ion Hazzikostas](${LETTER}), [executive producer of World of Warcraft](/en/news/${EP_SLUG}) for two weeks. It is mostly about Midnight, the modern game, but one passage concerns WoW Forever.

## What the letter says about WoW Forever {#letter}

Hazzikostas recalls a promise made at BlizzCon 2026: not long after **Eclipse**, the update that closes Midnight's story, Blizzard will fully reveal the next expansion, The Last Titan, and give **a close look at a major update to WoW Forever**.

Eclipse itself moves from the end of January to **mid-February 2027**, likely the 16th, and that day could still change. So the WoW Forever preview should come after that. The letter gives no day for it.

## When the update comes out {#release}

**There is no release date.** The letter speaks of showing the update, not of launching it. What Blizzard has said before:

- before launch, the target was a new raid tier [about every four months](/en/news/${CADENCE_SLUG}), or 17 weeks;
- in [podcast 10](/en/news/${PODCAST_SLUG}) the developers placed the next patch roughly in spring, early 2027.

The letter also says Blizzard will stop tying patches to a fixed rhythm, but it refers to **Modern** WoW. It does not say whether the pace of WoW Forever changes.

## What we know about the content {#content}

The letter lists nothing. From the developers' earlier statements:

- **a new outdoor zone** designed for level 60 characters, with elite areas, in the next patch;
- **Druid and Shaman talents** revised in the same patch, if there is time;
- **a 10-player raid** that Blizzard [teased but has not announced](/en/news/${PIRATE_SLUG}): we do not know whether it belongs to this update.

We do not know for certain that the "major update" in the letter and the "next patch" of the podcast are the same thing: it is the most likely reading, not something Blizzard has written. A [WoW Forever PTR entry](/en/news/${PTR_SLUG}) has been in the Battle.net launcher since 30 November, according to Wowhead.`,
    `Il 14 dicembre 2026 Blizzard ha pubblicato [una lettera di Ion Hazzikostas](${LETTER}), da due settimane [executive producer di World of Warcraft](/it/news/${EP_SLUG}). Parla soprattutto di Midnight, il gioco moderno, ma un passaggio riguarda WoW Forever.

## Cosa dice la lettera su WoW Forever {#lettera}

Hazzikostas ricorda una promessa fatta al BlizzCon 2026: non molto dopo **Eclipse**, l'aggiornamento che chiude la storia di Midnight, Blizzard presenterà per intero la prossima espansione, The Last Titan, e mostrerà **da vicino un grande aggiornamento di WoW Forever**.

Eclipse passa da fine gennaio a **metà febbraio 2027**, probabilmente il 16, e il giorno può ancora cambiare. La presentazione di WoW Forever dovrebbe quindi arrivare dopo. La lettera non indica un giorno.

## Quando esce l'aggiornamento {#uscita}

**Non c'è una data di uscita.** La lettera parla di mostrare l'aggiornamento, non di pubblicarlo. Quello che Blizzard aveva detto prima:

- prima del lancio l'obiettivo era un nuovo gruppo di incursioni [ogni quattro mesi circa](/it/news/${CADENCE_SLUG}), cioè 17 settimane;
- nel [podcast 10](/it/news/${PODCAST_SLUG}) gli sviluppatori collocavano la prossima patch all'incirca in primavera, a inizio 2027.

La lettera dice anche che Blizzard smetterà di legare le patch a un ritmo fisso, ma si riferisce al WoW **moderno**. Non dice se cambia il ritmo di WoW Forever.

## Cosa si sa dei contenuti {#contenuti}

La lettera non elenca niente. Dalle dichiarazioni precedenti degli sviluppatori:

- **una nuova zona all'aperto** pensata per il livello 60, con aree elite, nella prossima patch;
- **i talenti di Druido e Sciamano** rivisti nella stessa patch, se ci sarà tempo;
- **un'incursione da 10** che Blizzard [ha fatto intravedere ma non ha annunciato](/it/news/${PIRATE_SLUG}): non sappiamo se faccia parte di questo aggiornamento.

Non è certo che il «grande aggiornamento» della lettera e la «prossima patch» del podcast siano la stessa cosa: è la lettura più probabile, ma Blizzard non l'ha scritto. Nel launcher di Battle.net dal 30 novembre c'è una [voce WoW Forever PTR](/it/news/${PTR_SLUG}), secondo Wowhead.`,
    `El 14 de diciembre de 2026 Blizzard publicó [una carta de Ion Hazzikostas](${LETTER}), [productor ejecutivo de World of Warcraft](/es/news/${EP_SLUG}) desde hace dos semanas. Habla sobre todo de Midnight, el juego moderno, pero un pasaje se refiere a WoW Forever.

## Qué dice la carta sobre WoW Forever {#carta}

Hazzikostas recuerda una promesa hecha en la BlizzCon 2026: no mucho después de **Eclipse**, la actualización que cierra la historia de Midnight, Blizzard presentará por completo la próxima expansión, The Last Titan, y mostrará **de cerca una gran actualización de WoW Forever**.

Eclipse pasa de finales de enero a **mediados de febrero de 2027**, probablemente el 16, y el día aún puede cambiar. La presentación de WoW Forever debería llegar, por tanto, después. La carta no indica un día.

## Cuándo sale la actualización {#salida}

**No hay fecha de salida.** La carta habla de mostrar la actualización, no de lanzarla. Lo que Blizzard había dicho antes:

- antes del lanzamiento, el objetivo era un nuevo nivel de bandas [cada cuatro meses, más o menos](/es/news/${CADENCE_SLUG}), es decir, 17 semanas;
- en el [pódcast 10](/es/news/${PODCAST_SLUG}) los desarrolladores situaban el próximo parche más o menos en primavera, a principios de 2027.

La carta también dice que Blizzard dejará de atar los parches a un ritmo fijo, pero se refiere al WoW **moderno**. No dice si cambia el ritmo de WoW Forever.

## Qué se sabe del contenido {#contenido}

La carta no enumera nada. Según declaraciones anteriores de los desarrolladores:

- **una nueva zona al aire libre** pensada para el nivel 60, con áreas de élite, en el próximo parche;
- **los talentos de Druida y Chamán** revisados en el mismo parche, si hay tiempo;
- **una banda de 10** que Blizzard [dejó entrever pero no ha anunciado](/es/news/${PIRATE_SLUG}): no sabemos si forma parte de esta actualización.

No es seguro que la «gran actualización» de la carta y el «próximo parche» del pódcast sean lo mismo: es la lectura más probable, pero Blizzard no lo ha escrito. En el launcher de Battle.net hay desde el 30 de noviembre una [entrada WoW Forever PTR](/es/news/${PTR_SLUG}), según Wowhead.`,
  ),
  faq: {
    en: [
      {
        q: "When is the next major WoW Forever update?",
        a: "It has no release date. On 14 December 2026 Blizzard said it will show it not long after Midnight's Eclipse update, likely out on 16 February 2027; in podcast 10 the developers placed the next patch roughly in spring, early 2027.",
      },
      {
        q: "Does 16 February 2027 apply to WoW Forever?",
        a: "No. It is the likely date of Eclipse, an update for Midnight, the modern version of World of Warcraft.",
      },
      {
        q: "What will the next WoW Forever patch include?",
        a: "The developers have mentioned a new outdoor zone for level 60 characters and, if there is time, revised Druid and Shaman talents. Blizzard has not published an official list.",
      },
    ],
    it: [
      {
        q: "Quando esce il prossimo grande aggiornamento di WoW Forever?",
        a: "Non ha una data di uscita. Il 14 dicembre 2026 Blizzard ha detto che lo mostrerà non molto dopo Eclipse di Midnight, in uscita probabilmente il 16 febbraio 2027; nel podcast 10 gli sviluppatori collocavano la prossima patch all'incirca in primavera, a inizio 2027.",
      },
      {
        q: "Il 16 febbraio 2027 riguarda WoW Forever?",
        a: "No. È la data probabile di Eclipse, un aggiornamento di Midnight, la versione moderna di World of Warcraft.",
      },
      {
        q: "Cosa ci sarà nella prossima patch di WoW Forever?",
        a: "Gli sviluppatori hanno parlato di una nuova zona all'aperto per il livello 60 e, se ci sarà tempo, di talenti rivisti per Druido e Sciamano. Blizzard non ha pubblicato un elenco ufficiale.",
      },
    ],
    es: [
      {
        q: "¿Cuándo sale la próxima gran actualización de WoW Forever?",
        a: "No tiene fecha de salida. El 14 de diciembre de 2026 Blizzard dijo que la mostrará no mucho después de Eclipse, de Midnight, que saldría el 16 de febrero de 2027; en el pódcast 10 los desarrolladores situaban el próximo parche más o menos en primavera, a principios de 2027.",
      },
      {
        q: "¿El 16 de febrero de 2027 se refiere a WoW Forever?",
        a: "No. Es la fecha probable de Eclipse, una actualización de Midnight, la versión moderna de World of Warcraft.",
      },
      {
        q: "¿Qué traerá el próximo parche de WoW Forever?",
        a: "Los desarrolladores han hablado de una nueva zona al aire libre para nivel 60 y, si hay tiempo, de talentos revisados para Druida y Chamán. Blizzard no ha publicado una lista oficial.",
      },
    ],
  },
};

export default item;
