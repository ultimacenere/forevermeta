import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Post di fine anno di Blizzard "Celebrating 2026: Thank You for an Incredible Year" (articolo 24315747, 7/12/2026), letto
 * l'8/12 con l'infografica "Blizzard by the Numbers 2026: WoW Forever" (immagine guardata): Sharp Arrow oggetto più
 * comprato, oltre 5,2 miliardi; rotta di volo più usata Sentinel Hill-Stormwind, oltre 9 milioni di voli. Dati di novembre
 * 2026 per Forever (nota a piè di pagina). Blizzard Showcase nella prima metà del 2027, BlizzCon 18-19/11/2028 ad Anaheim.
 * Che non ci sia un BlizzCon nel 2027 è la conseguenza dell'annuncio, riportata così dalla stampa (PC Gamer, 7/12).
 */
const ARTICLE = "https://news.blizzard.com/en-us/article/24315747/celebrating-2026-thank-you-for-an-incredible-year";
const PCGAMER = "https://www.pcgamer.com/games/blizzcon-wont-be-back-until-november-2028/";

const item: NewsItem = {
  slug: "blizzard-2026-numbers-sharp-arrow-flight-path-blizzcon-2028",
  date: "2026-12-07",
  source: "blizzard",
  topic: "event",
  url: ARTICLE,
  image: media.newsNumbers2026.src,
  imageAlt: media.newsNumbers2026.alt,
  guides: ["wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever in Blizzard's 2026 numbers: 5.2 billion Sharp Arrows, and BlizzCon returns in 2028",
    "WoW Forever nei numeri 2026 di Blizzard: 5,2 miliardi di Sharp Arrow, e il BlizzCon torna nel 2028",
    "WoW Forever en las cifras de 2026 de Blizzard: 5.200 millones de Sharp Arrow, y la BlizzCon vuelve en 2028",
  ),
  metaTitle: n(
    "WoW Forever 2026 numbers and BlizzCon 2028 dates",
    "WoW Forever: numeri 2026 e date del BlizzCon 2028",
    "WoW Forever: cifras de 2026 y fechas BlizzCon 2028",
  ),
  summary: n(
    "In its year-end post of 7 December 2026 Blizzard gave two new WoW Forever figures: the most purchased item is the Sharp Arrow, with over 5.2 billion bought, and the most used flight path is Sentinel Hill to Stormwind, with over 9 million flights. The data is from November 2026. The same post announces the next BlizzCon for 18-19 November 2028 in Anaheim and a new Blizzard Showcase, with news from the game teams, in the first half of 2027.",
    "Nel post di fine anno del 7 dicembre 2026 Blizzard ha dato due numeri nuovi su WoW Forever: l'oggetto più comprato è la Sharp Arrow, con oltre 5,2 miliardi di acquisti, e la rotta di volo più usata è Sentinel Hill-Stormwind, con oltre 9 milioni di voli. I dati sono di novembre 2026. Lo stesso post annuncia il prossimo BlizzCon per il 18-19 novembre 2028 ad Anaheim e un nuovo Blizzard Showcase, con le novità dei team di gioco, nella prima metà del 2027.",
    "En su publicación de fin de año del 7 de diciembre de 2026 Blizzard dio dos cifras nuevas de WoW Forever: el objeto más comprado es la Sharp Arrow, con más de 5.200 millones, y la ruta de vuelo más usada es Sentinel Hill-Stormwind, con más de 9 millones de vuelos. Los datos son de noviembre de 2026. La misma publicación anuncia la próxima BlizzCon para el 18 y 19 de noviembre de 2028 en Anaheim y un nuevo Blizzard Showcase, con novedades de los equipos, en la primera mitad de 2027.",
  ),
  description: n(
    "Blizzard's 2026 numbers for WoW Forever: 5.2 billion Sharp Arrows, 9 million flights from Sentinel Hill to Stormwind. BlizzCon returns 18-19 November 2028.",
    "I numeri 2026 di Blizzard su WoW Forever: 5,2 miliardi di Sharp Arrow e 9 milioni di voli Sentinel Hill-Stormwind. BlizzCon il 18-19 novembre 2028.",
    "Las cifras de 2026 de Blizzard sobre WoW Forever: 5.200 millones de Sharp Arrow y 9 millones de vuelos. BlizzCon vuelve el 18 y 19 de noviembre de 2028.",
  ),
  highlights: {
    en: [
      { label: "Two new figures", text: "over 5.2 billion Sharp Arrows, over 9 million flights over Westfall", anchor: "numbers" },
      { label: "BlizzCon", text: "18-19 November 2028 in Anaheim", anchor: "blizzcon" },
      { label: "2027", text: "a Blizzard Showcase in the first half of the year", anchor: "blizzcon" },
      { label: "What we don't know", text: "players, subscriptions, what the Showcase says about Forever", anchor: "unknowns" },
    ],
    it: [
      { label: "Due numeri nuovi", text: "oltre 5,2 miliardi di Sharp Arrow, oltre 9 milioni di voli sopra Westfall", anchor: "numeri" },
      { label: "BlizzCon", text: "18-19 novembre 2028 ad Anaheim", anchor: "blizzcon" },
      { label: "2027", text: "un Blizzard Showcase nella prima metà dell'anno", anchor: "blizzcon" },
      { label: "Cosa non sappiamo", text: "giocatori, abbonamenti, cosa dirà lo Showcase su Forever", anchor: "cosa-non-sappiamo" },
    ],
    es: [
      { label: "Dos cifras nuevas", text: "más de 5.200 millones de Sharp Arrow, más de 9 millones de vuelos sobre Westfall", anchor: "cifras" },
      { label: "BlizzCon", text: "18 y 19 de noviembre de 2028 en Anaheim", anchor: "blizzcon" },
      { label: "2027", text: "un Blizzard Showcase en la primera mitad del año", anchor: "blizzcon" },
      { label: "Lo que no sabemos", text: "jugadores, suscripciones, qué dirá el Showcase de Forever", anchor: "lo-que-no-sabemos" },
    ],
  },
  body: n(
    `On Monday 7 December 2026 Blizzard published its year-end post, [Celebrating 2026](${ARTICLE}), with one infographic for each of its games. The one for World of Warcraft: Forever has two figures, and the post also says when the next BlizzCon will be.

## The two WoW Forever figures {#numbers}

| What Blizzard counted | Figure |
| --- | --- |
| Most purchased item: Sharp Arrow | over 5.2 billion |
| Most used flight path: Sentinel Hill to Stormwind | over 9 million flights |

A footnote says the Forever data is current as of **November 2026**, the month of the launch.

Two notes of ours. The arrow figure is huge because arrows are ammunition, bought in bulk and used up one shot at a time; Blizzard does not say whether it counts single arrows or stacks. And Sentinel Hill is the Alliance post in **Westfall**, an early Alliance zone, so the route fits the first weeks of a new game: a lot of low-level characters going back to the capital.

These figures add to those of 17 November, when Blizzard counted [over 15 million characters and 1.48 billion quests](/en/news/forever-by-the-numbers-15-million-characters).

## BlizzCon in 2028, a Showcase in 2027 {#blizzcon}

- **BlizzCon** returns to the Anaheim Convention Center on **18-19 November 2028**. That leaves 2027 without one, [as PC Gamer notes](${PCGAMER}). The last edition was in September 2026.
- **Blizzard Showcase** returns in the **first half of 2027**: a series of developer-led spotlights in which the game teams will share news and closer looks at what is coming. Dates and times will follow.

For Forever players the Showcase is the closer appointment. Until then, the next content on the calendar is the [raid opening of 9 December](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## What we don't know {#unknowns}

- How many people play or subscribe to WoW Forever: this post gives no figure either.
- Whether the Showcase will have a part on Forever: Blizzard speaks of its game teams without listing them.
- Tickets, prices and program for BlizzCon 2028.`,
    `Lunedì 7 dicembre 2026 Blizzard ha pubblicato il suo post di fine anno, [Celebrating 2026](${ARTICLE}) (in inglese), con un'infografica per ciascuno dei suoi giochi. Quella di World of Warcraft: Forever ha due numeri, e il post dice anche quando sarà il prossimo BlizzCon.

## I due numeri di WoW Forever {#numeri}

| Cosa ha contato Blizzard | Numero |
| --- | --- |
| Oggetto più comprato: Sharp Arrow | oltre 5,2 miliardi |
| Rotta di volo più usata: da Sentinel Hill a Stormwind | oltre 9 milioni di voli |

Una nota a piè di pagina dice che i dati di Forever sono aggiornati a **novembre 2026**, il mese dell'uscita.

Due osservazioni nostre. Il numero delle frecce è enorme perché sono munizioni: si comprano a mucchi e se ne consuma una per colpo; Blizzard non dice se conta le singole frecce o le pile. Sentinel Hill, poi, è l'avamposto dell'Alleanza a **Westfall**, una delle sue prime zone, quindi la rotta è quella che ci si aspetta nelle prime settimane di un gioco nuovo: tanti personaggi di basso livello che tornano nella capitale.

Questi numeri si aggiungono a quelli del 17 novembre, quando Blizzard aveva contato [oltre 15 milioni di personaggi e 1,48 miliardi di missioni](/it/news/forever-by-the-numbers-15-million-characters).

## BlizzCon nel 2028, uno Showcase nel 2027 {#blizzcon}

- Il **BlizzCon** torna all'Anaheim Convention Center il **18-19 novembre 2028**. Il 2027 resta quindi senza, [come nota PC Gamer](${PCGAMER}). L'ultima edizione è stata a settembre 2026.
- Il **Blizzard Showcase** torna nella **prima metà del 2027**: una serie di appuntamenti condotti dagli sviluppatori, in cui i team di gioco racconteranno novità e contenuti in arrivo. Date e orari arriveranno più avanti.

Per chi gioca a Forever l'appuntamento più vicino è lo Showcase. Prima di allora, il prossimo contenuto in calendario è l'[apertura delle incursioni del 9 dicembre](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Cosa non sappiamo {#cosa-non-sappiamo}

- Quante persone giocano a WoW Forever o sono abbonate: nemmeno questo post dà una cifra.
- Se lo Showcase avrà una parte su Forever: Blizzard parla dei suoi team di gioco senza elencarli.
- Biglietti, prezzi e programma del BlizzCon 2028.`,
    `El lunes 7 de diciembre de 2026 Blizzard publicó su texto de fin de año, [Celebrating 2026](${ARTICLE}) (en inglés), con una infografía para cada uno de sus juegos. La de World of Warcraft: Forever tiene dos cifras, y el texto dice también cuándo será la próxima BlizzCon.

## Las dos cifras de WoW Forever {#cifras}

| Qué contó Blizzard | Cifra |
| --- | --- |
| Objeto más comprado: Sharp Arrow | más de 5.200 millones |
| Ruta de vuelo más usada: de Sentinel Hill a Stormwind | más de 9 millones de vuelos |

Una nota al pie dice que los datos de Forever están actualizados a **noviembre de 2026**, el mes del lanzamiento.

Dos observaciones nuestras. La cifra de las flechas es enorme porque son munición: se compran a montones y se gasta una por disparo; Blizzard no dice si cuenta flechas sueltas o paquetes. Y Sentinel Hill es el puesto de la Alianza en **Westfall**, una de sus primeras zonas, así que la ruta encaja con las primeras semanas de un juego nuevo: muchos personajes de nivel bajo que vuelven a la capital.

Estas cifras se suman a las del 17 de noviembre, cuando Blizzard contó [más de 15 millones de personajes y 1.480 millones de misiones](/es/news/forever-by-the-numbers-15-million-characters).

## BlizzCon en 2028, un Showcase en 2027 {#blizzcon}

- La **BlizzCon** vuelve al Anaheim Convention Center el **18 y 19 de noviembre de 2028**. 2027 se queda sin ella, [como señala PC Gamer](${PCGAMER}). La última edición fue en septiembre de 2026.
- El **Blizzard Showcase** vuelve en la **primera mitad de 2027**: una serie de presentaciones a cargo de los desarrolladores, en las que los equipos contarán novedades y lo que está por llegar. Las fechas y horas se darán más adelante.

Para quien juega a Forever, la cita más cercana es el Showcase. Antes, el próximo contenido del calendario es la [apertura de las bandas del 9 de diciembre](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Lo que no sabemos {#lo-que-no-sabemos}

- Cuánta gente juega a WoW Forever o está suscrita: este texto tampoco da una cifra.
- Si el Showcase tendrá una parte sobre Forever: Blizzard habla de sus equipos sin enumerarlos.
- Entradas, precios y programa de la BlizzCon 2028.`,
  ),
  faq: {
    en: [
      {
        q: "What is the most purchased item in WoW Forever?",
        a: "The Sharp Arrow, with over 5.2 billion bought, according to the figures Blizzard published on 7 December 2026 with data from November 2026.",
      },
      {
        q: "What is the most used flight path in WoW Forever?",
        a: "Sentinel Hill to Stormwind, with over 9 million flights, according to Blizzard's data from November 2026.",
      },
      {
        q: "When is the next BlizzCon?",
        a: "On 18-19 November 2028 at the Anaheim Convention Center. Blizzard announced it on 7 December 2026; in the first half of 2027 there will be a Blizzard Showcase instead.",
      },
    ],
    it: [
      {
        q: "Qual è l'oggetto più comprato in WoW Forever?",
        a: "La Sharp Arrow, con oltre 5,2 miliardi di acquisti, secondo i numeri pubblicati da Blizzard il 7 dicembre 2026 con dati di novembre 2026.",
      },
      {
        q: "Qual è la rotta di volo più usata in WoW Forever?",
        a: "Da Sentinel Hill a Stormwind, con oltre 9 milioni di voli, secondo i dati di Blizzard di novembre 2026.",
      },
      {
        q: "Quando si tiene il prossimo BlizzCon?",
        a: "Il 18-19 novembre 2028 all'Anaheim Convention Center. Blizzard l'ha annunciato il 7 dicembre 2026; nella prima metà del 2027 ci sarà invece un Blizzard Showcase.",
      },
    ],
    es: [
      {
        q: "¿Cuál es el objeto más comprado en WoW Forever?",
        a: "La Sharp Arrow, con más de 5.200 millones, según las cifras que Blizzard publicó el 7 de diciembre de 2026 con datos de noviembre de 2026.",
      },
      {
        q: "¿Cuál es la ruta de vuelo más usada en WoW Forever?",
        a: "De Sentinel Hill a Stormwind, con más de 9 millones de vuelos, según los datos de Blizzard de noviembre de 2026.",
      },
      {
        q: "¿Cuándo es la próxima BlizzCon?",
        a: "El 18 y 19 de noviembre de 2028 en el Anaheim Convention Center. Blizzard lo anunció el 7 de diciembre de 2026; en la primera mitad de 2027 habrá en cambio un Blizzard Showcase.",
      },
    ],
  },
};

export default item;
