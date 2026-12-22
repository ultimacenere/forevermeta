import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Niente WoW Token né boost in WoW Forever. Fonti, lette il 22/12/2026 mattina:
 * - post su X di Johnny Cash (@QuestTheLine) del 21/12/2026, ripreso e incorporato da Wowhead 384316
 *   (21/12 18:18 UTC), che lo presenta come Principal Game Designer di Blizzard; il post cita l'intervista di
 *   Clayton Stone (YouTube aPFXfLOvs8w, al minuto 10:28) già uscita dopo la BlizzCon;
 * - le voci: GameFragger del 21/12 (due voci del WoW Token nel database di Wowhead, rilanciate su X), lasciate fuori
 *   dal giro del 21/12 perché solo datamining.
 * Il ruolo di Johnny Cash è quello indicato da Wowhead: scritto come tale.
 */
const POST = "https://x.com/QuestTheLine/status/2135074300617167322";
const WOWHEAD = "https://www.wowhead.com/forever/news/blizzard-once-again-confirms-no-plans-for-wow-token-or-boost-in-forever-384316";
const INTERVIEW = "https://www.youtube.com/watch?v=aPFXfLOvs8w&t=628";
const LETTER_SLUG = "hotfixes-december-18-camping-buffs-iron-will-riding-letter-fewer-changes";

const item: NewsItem = {
  slug: "no-wow-token-or-boost-in-wow-forever-blizzard-confirms",
  date: "2026-12-21",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsNoWowTokenBoost.src,
  imageAlt: media.newsNoWowTokenBoost.alt,
  guides: ["what-is-wow-forever", "wow-forever-editions-prices"],
  title: n(
    "No WoW Token or character boost in WoW Forever: Blizzard says nothing has changed since BlizzCon",
    "Niente WoW Token né boost in WoW Forever: Blizzard conferma che nulla è cambiato dalla BlizzCon",
    "Ni WoW Token ni subida de nivel en WoW Forever: Blizzard confirma que nada ha cambiado desde la BlizzCon",
  ),
  metaTitle: n(
    "WoW Forever WoW Token and boost: Blizzard says no",
    "WoW Token e boost in WoW Forever: Blizzard dice no",
    "WoW Token y subida en WoW Forever: Blizzard dice no",
  ),
  summary: n(
    "There are still no plans for a WoW Token or a character boost in WoW Forever. On 21 December 2026 Johnny Cash, described by Wowhead as Principal Game Designer at Blizzard, wrote on X that nothing has changed since BlizzCon, after WoW Token entries found in the game data had spread on social media. He linked an interview in which the developers say the journey is what the game is about.",
    "In WoW Forever non è previsto né il WoW Token né il boost dei personaggi. Il 21 dicembre 2026 Johnny Cash, che Wowhead indica come Principal Game Designer di Blizzard, ha scritto su X che nulla è cambiato dalla BlizzCon, dopo che due voci del WoW Token trovate nei dati del gioco avevano fatto il giro dei social. Ha rimandato a un'intervista in cui gli sviluppatori dicono che il gioco è fatto per il viaggio.",
    "En WoW Forever no hay planes de WoW Token ni de subida de nivel de personajes. El 21 de diciembre de 2026 Johnny Cash, a quien Wowhead presenta como Principal Game Designer de Blizzard, escribió en X que nada ha cambiado desde la BlizzCon, después de que dos entradas del WoW Token halladas en los datos del juego circularan por las redes. Enlazó una entrevista en la que los desarrolladores dicen que el juego trata del viaje.",
  ),
  description: n(
    "Will WoW Forever get the WoW Token or a level boost? Blizzard said no again on 21 December 2026: what was found in the game data and what the developer wrote.",
    "WoW Forever avrà il WoW Token o il boost? Il 21/12/2026 Blizzard ha ridetto di no: cosa è stato trovato nei dati del gioco e cosa ha scritto lo sviluppatore.",
    "¿Tendrá WoW Forever el WoW Token o subida de nivel? El 21/12/2026 Blizzard volvió a decir que no: qué se halló en los datos y qué escribió el desarrollador.",
  ),
  highlights: {
    en: [
      { label: "Answer", text: "no WoW Token and no boost planned, as at BlizzCon", anchor: "answer" },
      { label: "Why now", text: "Token entries found in the game data went viral on X", anchor: "rumour" },
      { label: "Not confirmed", text: "data found in the files is not a feature announcement", anchor: "rumour" },
    ],
    it: [
      { label: "Risposta", text: "niente WoW Token e niente boost, come alla BlizzCon", anchor: "risposta" },
      { label: "Perché ora", text: "voci del Token trovate nei dati del gioco rilanciate su X", anchor: "voci" },
      { label: "Non confermato", text: "dati trovati nei file non sono un annuncio", anchor: "voci" },
    ],
    es: [
      { label: "Respuesta", text: "ni WoW Token ni subida de nivel, como en la BlizzCon", anchor: "respuesta" },
      { label: "Por qué ahora", text: "entradas del Token halladas en los datos del juego se difundieron en X", anchor: "rumores" },
      { label: "Sin confirmar", text: "los datos de los archivos no son un anuncio", anchor: "rumores" },
    ],
  },
  body: n(
    `Blizzard has answered the WoW Token rumours of the past few days. On 21 December [Johnny Cash wrote on X](${POST}) that he had seen the concerns about the WoW Token and confirmed that **nothing has changed since BlizzCon**. Wowhead, which [reported the post](${WOWHEAD}), describes him as Principal Game Designer at Blizzard.

## Blizzard's answer {#answer}

In the post he quotes what the developers had said in [Clayton Stone's interview](${INTERVIEW}): there are **no plans for anything like a WoW Token or a boost** in WoW Forever, because the game is about the journey. In practice:

- **WoW Token**: the item that, in modern World of Warcraft, can be bought with real money and sold for gold, or exchanged for game time. It is not planned for WoW Forever.
- **Boost**: the instant jump of a character to a high level, sold in the shop of other versions of the game. It is not planned either.

Neither he nor Blizzard gave a date or said "never": the wording is "no plans", the same as at BlizzCon.

## Where the rumour came from {#rumour}

On 20 and 21 December two WoW Token entries appeared in the Wowhead database for WoW Forever after the latest patch, and a social account spread them as proof that the Token was coming. The trackers themselves pointed out that it could be **old data left in the files**. We had not reported it on 21 December for exactly that reason: data found in the game files is not an announcement. Now there is an official answer, and it is no.

It comes a few days after the [team letter of 18 December](/en/news/${LETTER_SLUG}), which promised to talk about future plans in the new year. What the editions include and cost is in our [editions and prices guide](/en/guides/wow-forever-editions-prices).`,
    `Blizzard ha risposto alle voci sul WoW Token degli ultimi giorni. Il 21 dicembre [Johnny Cash ha scritto su X](${POST}) di aver visto le preoccupazioni sul WoW Token e ha confermato che **nulla è cambiato dalla BlizzCon**. Wowhead, che [ha ripreso il post](${WOWHEAD}), lo indica come Principal Game Designer di Blizzard.

## La risposta di Blizzard {#risposta}

Nel post cita quello che gli sviluppatori avevano detto nell'[intervista di Clayton Stone](${INTERVIEW}): in WoW Forever **non è previsto niente di simile al WoW Token o a un boost**, perché il gioco è fatto per il viaggio. In pratica:

- **WoW Token**: l'oggetto che nel World of Warcraft moderno si compra con soldi veri e si vende per oro, o si scambia con tempo di gioco. In WoW Forever non è previsto.
- **Boost**: il salto immediato di un personaggio a un livello alto, venduto nel negozio di altre versioni del gioco. Non è previsto nemmeno questo.

Né lui né Blizzard hanno dato una data o detto «mai»: la formula è «nessun piano», la stessa della BlizzCon.

## Da dove veniva la voce {#voci}

Il 20 e il 21 dicembre due voci del WoW Token sono comparse nel database di Wowhead per WoW Forever dopo l'ultima patch, e un account social le ha rilanciate come prova che il Token stava arrivando. Gli stessi siti che seguono il database avevano fatto notare che potevano essere **dati vecchi rimasti nei file**. Il 21 dicembre non ne avevamo scritto proprio per questo: dati trovati nei file del gioco non sono un annuncio. Ora c'è una risposta ufficiale, ed è no.

Arriva pochi giorni dopo la [lettera del team del 18 dicembre](/it/news/${LETTER_SLUG}), che prometteva di parlare dei piani futuri nel nuovo anno. Cosa includono e quanto costano le edizioni è nella nostra [guida a edizioni e prezzi](/it/guides/wow-forever-editions-prices).`,
    `Blizzard ha respondido a los rumores sobre el WoW Token de los últimos días. El 21 de diciembre [Johnny Cash escribió en X](${POST}) que había visto las dudas sobre el WoW Token y confirmó que **nada ha cambiado desde la BlizzCon**. Wowhead, que [recogió el mensaje](${WOWHEAD}), lo presenta como Principal Game Designer de Blizzard.

## La respuesta de Blizzard {#respuesta}

En el mensaje cita lo que los desarrolladores dijeron en la [entrevista de Clayton Stone](${INTERVIEW}): en WoW Forever **no hay planes de nada parecido al WoW Token ni a una subida de nivel**, porque el juego trata del viaje. En la práctica:

- **WoW Token**: el objeto que en el World of Warcraft moderno se compra con dinero real y se vende por oro, o se cambia por tiempo de juego. No está previsto en WoW Forever.
- **Subida de nivel (boost)**: el salto inmediato de un personaje a un nivel alto, que se vende en la tienda de otras versiones del juego. Tampoco está previsto.

Ni él ni Blizzard han dado una fecha ni han dicho «nunca»: la fórmula es «no hay planes», la misma de la BlizzCon.

## De dónde salió el rumor {#rumores}

El 20 y el 21 de diciembre aparecieron dos entradas del WoW Token en la base de datos de Wowhead para WoW Forever tras el último parche, y una cuenta en redes las difundió como prueba de que el Token iba a llegar. Los propios sitios que siguen la base de datos advirtieron que podían ser **datos antiguos que quedaron en los archivos**. El 21 de diciembre no lo publicamos justo por eso: los datos hallados en los archivos del juego no son un anuncio. Ahora hay una respuesta oficial, y es no.

Llega pocos días después de la [carta del equipo del 18 de diciembre](/es/news/${LETTER_SLUG}), que prometía hablar de los planes futuros en el año nuevo. Qué incluyen y cuánto cuestan las ediciones está en nuestra [guía de ediciones y precios](/es/guides/wow-forever-editions-prices).`,
  ),
  faq: {
    en: [
      {
        q: "Is the WoW Token coming to WoW Forever?",
        a: "No. On 21 December 2026 Blizzard repeated that there are no plans for a WoW Token in WoW Forever, as it had said at BlizzCon. The Token entries found in the game data were not an announcement.",
      },
      {
        q: "Can you buy a level boost in WoW Forever?",
        a: "No. Blizzard says there are no plans for a character boost in WoW Forever: the game is meant to be played from the start of the journey.",
      },
      {
        q: "Why did people think the WoW Token was coming to WoW Forever?",
        a: "Because on 20 and 21 December 2026 two WoW Token entries appeared in the Wowhead database for WoW Forever and spread on social media. The trackers themselves said they could be old data left in the files, and Blizzard denied any plan the same day.",
      },
    ],
    it: [
      {
        q: "Il WoW Token arriverà in WoW Forever?",
        a: "No. Il 21 dicembre 2026 Blizzard ha ripetuto che non ci sono piani per un WoW Token in WoW Forever, come aveva detto alla BlizzCon. Le voci del Token trovate nei dati del gioco non erano un annuncio.",
      },
      {
        q: "Si può comprare un boost di livello in WoW Forever?",
        a: "No. Blizzard dice che non ci sono piani per un boost dei personaggi in WoW Forever: il gioco è pensato per essere giocato dall'inizio del viaggio.",
      },
      {
        q: "Perché si pensava che il WoW Token arrivasse in WoW Forever?",
        a: "Perché il 20 e il 21 dicembre 2026 due voci del WoW Token sono comparse nel database di Wowhead per WoW Forever e sono girate sui social. Gli stessi siti che seguono il database dicevano che potevano essere dati vecchi rimasti nei file, e Blizzard ha smentito qualsiasi piano lo stesso giorno.",
      },
    ],
    es: [
      {
        q: "¿Llegará el WoW Token a WoW Forever?",
        a: "No. El 21 de diciembre de 2026 Blizzard repitió que no hay planes de WoW Token en WoW Forever, como dijo en la BlizzCon. Las entradas del Token halladas en los datos del juego no eran un anuncio.",
      },
      {
        q: "¿Se puede comprar una subida de nivel en WoW Forever?",
        a: "No. Blizzard dice que no hay planes de subida de nivel de personajes en WoW Forever: el juego está pensado para jugarse desde el principio del viaje.",
      },
      {
        q: "¿Por qué se pensaba que el WoW Token llegaría a WoW Forever?",
        a: "Porque el 20 y el 21 de diciembre de 2026 aparecieron dos entradas del WoW Token en la base de datos de Wowhead para WoW Forever y circularon por las redes. Los propios sitios que siguen la base de datos decían que podían ser datos antiguos de los archivos, y Blizzard negó cualquier plan ese mismo día.",
      },
    ],
  },
};

export default item;
