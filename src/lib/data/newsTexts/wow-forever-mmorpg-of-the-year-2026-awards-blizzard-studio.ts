import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Premi di fine anno 2026 a WoW Forever. Fonti, lette il 31/12/2026 mattina:
 * - MMORPG.com, voto dei lettori, 18/12: MMORPG of the Year, seconda Final Fantasy XIV; seconda tra le sorprese;
 * - MMORPG.com, redazione, 30/12: Blizzard studio MMO dell'anno; recensione di WoW Forever 9.0 (23/12);
 * - MassivelyOP, 29/12: "MMO Story of the Year"; Classic MMO of the Year (21/12) a EverQuest Legends;
 * - Grand Game Awards (The Outerhaven, membro della giuria, 17/12): Best Multiplayer Game;
 * - GamesRadar+, 7/12: 23° su 25; IGN: candidatura ai New York Game Awards (Best Multiplayer);
 * - The Game Awards: nessuna candidatura a Best Ongoing Game (GameSpot), fuori al primo turno di Players' Voice (KeenGamer).
 * Aggiornata il 2/1/2027: MMORPG.com, redazione, 31/12 18:30 ET (00:30 dell'1/1 in Italia), MMORPG of the Year a WoW
 * Forever, seconda Final Fantasy XIV. Manca ancora quello di MassivelyOP (feed dei premi letto il 2/1, fermo all'1/1).
 */
const READERS = "https://www.mmorpg.com/awards/mmorpgcoms-players-choice-awards-see-all-the-winners-from-our-readers-poll-2000139529";
const STAFF = "https://www.mmorpg.com/awards/mmorpg-2026-goty-awards-mmorpg-of-the-year-2000139585";
const STUDIO = "https://www.mmorpg.com/awards/mmorpg-2026-goty-awards-mmo-studio-of-the-year-2000139576";
const REVIEW = "https://www.mmorpg.com/reviews/world-of-warcraft-forever-review-old-azeroth-meets-new-2000139553";
const STORY = "https://massivelyop.com/2026/12/29/massivelyops-2026-awards-mmo-story-of-the-year/";
const CLASSIC = "https://massivelyop.com/2026/12/21/massivelyops-2026-awards-classic-mmo-of-the-year/";
const GRAND = "https://www.theouterhaven.net/grand-game-awards-2026-winners/";
const RADAR = "https://www.gamesradar.com/games/gamesradar-goty-the-25-best-games-of-2026/";
const NYGA = "https://www.ign.com/articles/new-york-game-awards-2027-nominees-revealed-alongside-three-new-categories";
const SPOT = "https://www.gamespot.com/articles/what-does-it-take-for-world-of-warcraft-to-be-nominated-at-the-game-awards";
const KEEN = "https://www.keengamer.com/articles/news/the-game-awards-2026-cuts-players-voice-vote-to-10-finalists/";

const item: NewsItem = {
  slug: "wow-forever-mmorpg-of-the-year-2026-awards-blizzard-studio",
  date: "2026-12-31",
  updated: "2027-01-02",
  source: "site",
  topic: "news",
  image: media.newsAwards2026.src,
  imageAlt: media.newsAwards2026.alt,
  guides: ["what-is-wow-forever", "wow-forever-release-date"],
  title: n(
    "WoW Forever is MMORPG of the Year 2026 for MMORPG.com, staff and readers: awards won and missed",
    "WoW Forever è l'MMORPG dell'anno 2026 per MMORPG.com, redazione e lettori: i premi vinti e mancati",
    "WoW Forever es el MMORPG del año 2026 para MMORPG.com, redacción y lectores: premios ganados y perdidos",
  ),
  metaTitle: n(
    "WoW Forever: MMORPG of the Year 2026, all awards",
    "WoW Forever: MMORPG dell'anno 2026, i premi",
    "WoW Forever: MMORPG del año 2026, los premios",
  ),
  summary: n(
    "World of Warcraft: Forever is MMORPG of the Year 2026 for both the staff of MMORPG.com (31 December) and its readers (18 December), ahead of Final Fantasy XIV each time. The staff also named Blizzard MMO Studio of the Year, and MassivelyOP chose the game's success as MMO Story of the Year. At The Game Awards it won nothing: it was not nominated for Best Ongoing Game.",
    "World of Warcraft: Forever è l'MMORPG dell'anno 2026 sia per la redazione di MMORPG.com (31 dicembre) sia per i suoi lettori (18 dicembre), entrambe le volte davanti a Final Fantasy XIV. La redazione ha premiato anche Blizzard come studio MMO dell'anno, e per MassivelyOP il successo del gioco è la storia MMO dell'anno. Ai The Game Awards invece non ha vinto niente: non era candidato come Best Ongoing Game.",
    "World of Warcraft: Forever es el MMORPG del año 2026 tanto para la redacción de MMORPG.com (31 de diciembre) como para sus lectores (18 de diciembre), las dos veces por delante de Final Fantasy XIV. La redacción también eligió a Blizzard como estudio MMO del año, y para MassivelyOP el éxito del juego es la historia MMO del año. En The Game Awards no ganó nada: no estaba nominado a Best Ongoing Game.",
  ),
  description: n(
    "WoW Forever awards in 2026: MMORPG of the Year for MMORPG.com staff and readers, Blizzard studio of the year, MassivelyOP and The Game Awards.",
    "I premi 2026 di WoW Forever: MMORPG dell'anno per redazione e lettori di MMORPG.com, Blizzard studio dell'anno, MassivelyOP e i Game Awards.",
    "Los premios de WoW Forever en 2026: MMORPG del año para redacción y lectores de MMORPG.com, Blizzard estudio del año y The Game Awards.",
  ),
  highlights: {
    en: [
      { label: "MMORPG.com", text: "MMORPG of the Year for staff and readers", anchor: "won" },
      { label: "Blizzard", text: "MMO Studio of the Year for MMORPG.com", anchor: "won" },
      { label: "The Game Awards", text: "no nomination for Best Ongoing Game", anchor: "missed" },
      { label: "Still to come", text: "MassivelyOP's MMORPG of the Year", anchor: "next" },
    ],
    it: [
      { label: "MMORPG.com", text: "MMORPG dell'anno per redazione e lettori", anchor: "vinti" },
      { label: "Blizzard", text: "studio MMO dell'anno per MMORPG.com", anchor: "vinti" },
      { label: "The Game Awards", text: "nessuna candidatura a Best Ongoing Game", anchor: "mancati" },
      { label: "In arrivo", text: "l'MMORPG dell'anno di MassivelyOP", anchor: "in-arrivo" },
    ],
    es: [
      { label: "MMORPG.com", text: "MMORPG del año para redacción y lectores", anchor: "ganados" },
      { label: "Blizzard", text: "estudio MMO del año para MMORPG.com", anchor: "ganados" },
      { label: "The Game Awards", text: "sin nominación a Best Ongoing Game", anchor: "perdidos" },
      { label: "Por llegar", text: "el MMORPG del año de MassivelyOP", anchor: "por-llegar" },
    ],
  },
  body: n(
    `**Update, 2 January 2027:** the staff of MMORPG.com has [picked WoW Forever as its MMORPG of the Year](${STAFF}), with Final Fantasy XIV as runner-up. It is the site's top award, and it matches the readers' vote.

WoW Forever came out on 4 November, less than two months before the end of the year. That was enough to get it into most of the 2026 round-ups. Here is what it won, what it missed and what is still to be announced.

## The awards it won {#won}

| Award | Given by | Date |
| --- | --- | --- |
| MMORPG of the Year | [MMORPG.com staff](${STAFF}) | 31 December |
| MMORPG of the Year | [MMORPG.com readers](${READERS}) | 18 December |
| MMO Studio of the Year (Blizzard) | [MMORPG.com staff](${STUDIO}) | 30 December |
| MMO Story of the Year ("WoW Forever is a huge hit") | [MassivelyOP staff](${STORY}) | 29 December |
| Best Multiplayer Game | [Grand Game Awards jury](${GRAND}) | 17 December |

MMORPG.com gave its main award twice, once by staff choice and once by public vote, and Final Fantasy XIV came second both times. The staff explains its pick with the excitement the game created in the second half of 2026: its WoW Forever articles drew more readers than those on any other MMO. It also warns that not everything Blizzard has planned may work.

The studio award covers everything Blizzard did in 2026, including the Midnight expansion and Overwatch, not only WoW Forever. In the readers' vote for the same category Blizzard was a runner-up and Pearl Abyss won.

MassivelyOP's prize is not for the best game. It goes to the event that mattered most to the genre: a game announced in September, launched in November and played by record numbers. We covered [Blizzard's own figures](/en/news/forever-by-the-numbers-15-million-characters) when they came out.

## Placings and nominations {#placings}

- **MMORPG.com review:** [9 out of 10](${REVIEW}) on 23 December. The reviewer praises the graphics and how well the new zones fit in, and criticises drop rates and the many changes to the economy.
- **GamesRadar+:** [23rd of the 25 best games of 2026](${RADAR}). First place went to Grand Theft Auto 6.
- **New York Game Awards:** [nominated for best multiplayer game](${NYGA}). The winner has not been announced yet.

## The ones it missed {#missed}

- **The Game Awards, Best Ongoing Game:** not nominated. [GameSpot](${SPOT}) notes that no version of WoW has been nominated since the category began in 2017. Final Fantasy XIV was.
- **The Game Awards, Players' Voice:** WoW Forever was among the 30 games in the public vote, but [did not make the top 10](${KEEN}) on 3 December.
- **MassivelyOP, Classic MMO of the Year:** the award went to [EverQuest Legends](${CLASSIC}).

## What is still to come {#next}

As of the morning of 2 January, MassivelyOP had not yet named its MMORPG of the Year. The site says the pick will come in early January. We will update this page.

Awards say how a game was received, not whether you will like it. If you are still deciding, our guide explains [what WoW Forever is](/en/guides/what-is-wow-forever), and there is a [free trial up to level 10](/en/news/wow-forever-free-trial-level-10-windows-limits).`,
    `**Aggiornamento del 2 gennaio 2027:** la redazione di MMORPG.com ha [scelto WoW Forever come MMORPG dell'anno](${STAFF}), con Final Fantasy XIV al secondo posto. È il premio principale del sito e conferma il voto dei lettori.

WoW Forever è uscito il 4 novembre, meno di due mesi prima della fine dell'anno. È bastato per farlo entrare in quasi tutte le classifiche del 2026. Ecco che cosa ha vinto, che cosa ha mancato e che cosa deve ancora essere annunciato.

## I premi vinti {#vinti}

| Premio | Chi lo assegna | Data |
| --- | --- | --- |
| MMORPG of the Year | [Redazione di MMORPG.com](${STAFF}) | 31 dicembre |
| MMORPG of the Year | [Lettori di MMORPG.com](${READERS}) | 18 dicembre |
| MMO Studio of the Year (Blizzard) | [Redazione di MMORPG.com](${STUDIO}) | 30 dicembre |
| MMO Story of the Year (il grande successo di WoW Forever) | [Redazione di MassivelyOP](${STORY}) | 29 dicembre |
| Best Multiplayer Game | [Giuria dei Grand Game Awards](${GRAND}) | 17 dicembre |

MMORPG.com ha assegnato il suo premio principale due volte, una per scelta della redazione e una con il voto del pubblico, e Final Fantasy XIV è arrivato secondo in entrambe. La redazione spiega la scelta con l'entusiasmo creato dal gioco nella seconda metà del 2026: i suoi articoli su WoW Forever sono stati letti più di quelli su qualsiasi altro MMO. Avverte anche che non tutto quello che Blizzard ha in programma potrebbe funzionare.

Il premio allo studio riguarda tutto quello che Blizzard ha fatto nel 2026, compresi l'espansione Midnight e Overwatch, non solo WoW Forever. Nella stessa categoria votata dai lettori Blizzard è tra i secondi e ha vinto Pearl Abyss.

Quello di MassivelyOP non è un premio al gioco migliore. Va al fatto che ha contato di più per il genere: un gioco annunciato a settembre, uscito a novembre e giocato da numeri record. Delle [cifre date da Blizzard](/it/news/forever-by-the-numbers-15-million-characters) avevamo parlato alla loro uscita.

## Piazzamenti e candidature {#piazzamenti}

- **Recensione di MMORPG.com:** [9 su 10](${REVIEW}) il 23 dicembre. Piacciono la grafica e il modo in cui le zone nuove si inseriscono nel mondo; meno le probabilità di bottino e le tante modifiche all'economia.
- **GamesRadar+:** [23° posto tra i 25 migliori giochi del 2026](${RADAR}). Primo Grand Theft Auto 6.
- **New York Game Awards:** [candidato come miglior gioco multigiocatore](${NYGA}). Il vincitore non è ancora stato annunciato.

## Quelli mancati {#mancati}

- **The Game Awards, Best Ongoing Game:** nessuna candidatura. [GameSpot](${SPOT}) ricorda che nessuna versione di WoW è mai stata candidata da quando esiste la categoria, nel 2017. Final Fantasy XIV invece c'era.
- **The Game Awards, Players' Voice:** WoW Forever era tra i 30 giochi del voto del pubblico, ma il 3 dicembre [non è entrato nei primi 10](${KEEN}).
- **MassivelyOP, Classic MMO of the Year:** il premio è andato a [EverQuest Legends](${CLASSIC}).

## Che cosa manca ancora {#in-arrivo}

La mattina del 2 gennaio MassivelyOP non aveva ancora scelto il suo MMORPG dell'anno. Il sito dice che arriverà a inizio gennaio. Aggiorneremo questa pagina.

I premi raccontano come è stato accolto un gioco, non se piacerà a voi. Se siete indecisi, la nostra guida spiega [che cos'è WoW Forever](/it/guides/what-is-wow-forever), e c'è una [prova gratuita fino al livello 10](/it/news/wow-forever-free-trial-level-10-windows-limits).`,
    `**Actualización del 2 de enero de 2027:** la redacción de MMORPG.com ha [elegido WoW Forever como su MMORPG del año](${STAFF}), con Final Fantasy XIV en segundo lugar. Es el premio principal de la web y coincide con el voto de los lectores.

WoW Forever salió el 4 de noviembre, menos de dos meses antes de acabar el año. Le bastó para entrar en casi todos los repasos de 2026. Esto es lo que ganó, lo que perdió y lo que falta por anunciar.

## Los premios que ganó {#ganados}

| Premio | Quién lo da | Fecha |
| --- | --- | --- |
| MMORPG of the Year | [Redacción de MMORPG.com](${STAFF}) | 31 de diciembre |
| MMORPG of the Year | [Lectores de MMORPG.com](${READERS}) | 18 de diciembre |
| MMO Studio of the Year (Blizzard) | [Redacción de MMORPG.com](${STUDIO}) | 30 de diciembre |
| MMO Story of the Year (el gran éxito de WoW Forever) | [Redacción de MassivelyOP](${STORY}) | 29 de diciembre |
| Best Multiplayer Game | [Jurado de los Grand Game Awards](${GRAND}) | 17 de diciembre |

MMORPG.com dio su premio principal dos veces, una por elección de la redacción y otra por voto del público, y Final Fantasy XIV quedó segundo en ambas. La redacción explica su elección por el entusiasmo que creó el juego en la segunda mitad de 2026: sus artículos sobre WoW Forever se leyeron más que los de cualquier otro MMO. También avisa de que quizá no funcione todo lo que Blizzard tiene previsto.

El premio al estudio abarca todo lo que Blizzard hizo en 2026, incluidas la expansión Midnight y Overwatch, no solo WoW Forever. En la misma categoría votada por los lectores, Blizzard quedó entre los finalistas y ganó Pearl Abyss.

El de MassivelyOP no premia al mejor juego. Se da al hecho que más importó para el género: un juego anunciado en septiembre, lanzado en noviembre y jugado por cifras récord. De los [números de Blizzard](/es/news/forever-by-the-numbers-15-million-characters) hablamos cuando se publicaron.

## Puestos y nominaciones {#puestos}

- **Análisis de MMORPG.com:** [9 sobre 10](${REVIEW}) el 23 de diciembre. Gustan los gráficos y lo bien que encajan las zonas nuevas; menos, las probabilidades de botín y los muchos cambios en la economía.
- **GamesRadar+:** [puesto 23 entre los 25 mejores juegos de 2026](${RADAR}). El primero fue Grand Theft Auto 6.
- **New York Game Awards:** [nominado a mejor juego multijugador](${NYGA}). Aún no se ha anunciado el ganador.

## Los que perdió {#perdidos}

- **The Game Awards, Best Ongoing Game:** sin nominación. [GameSpot](${SPOT}) recuerda que ninguna versión de WoW ha sido nominada desde que existe la categoría, en 2017. Final Fantasy XIV sí estaba.
- **The Game Awards, Players' Voice:** WoW Forever estaba entre los 30 juegos del voto del público, pero el 3 de diciembre [no entró entre los 10 primeros](${KEEN}).
- **MassivelyOP, Classic MMO of the Year:** el premio fue para [EverQuest Legends](${CLASSIC}).

## Lo que falta {#por-llegar}

La mañana del 2 de enero, MassivelyOP aún no había elegido su MMORPG del año. La web dice que llegará a principios de enero. Actualizaremos esta página.

Los premios cuentan cómo se ha recibido un juego, no si os gustará. Si aún dudáis, nuestra guía explica [qué es WoW Forever](/es/guides/what-is-wow-forever), y hay una [prueba gratuita hasta el nivel 10](/es/news/wow-forever-free-trial-level-10-windows-limits).`,
  ),
  faq: {
    en: [
      { q: "Did WoW Forever win MMORPG of the Year 2026?", a: "Yes. MMORPG.com gave it the award twice: in the readers' vote of 18 December 2026 and as the staff's pick on 31 December, with Final Fantasy XIV second both times. MassivelyOP had not announced its choice by the morning of 2 January 2027." },
      { q: "Did WoW Forever win anything at The Game Awards 2026?", a: "No. It was not nominated for Best Ongoing Game, and in the Players' Voice public vote it did not get past the first round." },
      { q: "What score did MMORPG.com give WoW Forever?", a: "9 out of 10, in the review published on 23 December 2026." },
    ],
    it: [
      { q: "WoW Forever ha vinto il premio MMORPG dell'anno 2026?", a: "Sì. MMORPG.com glielo ha assegnato due volte: con il voto dei lettori del 18 dicembre 2026 e con la scelta della redazione del 31 dicembre, sempre con Final Fantasy XIV al secondo posto. La mattina del 2 gennaio 2027 MassivelyOP non aveva ancora annunciato la sua scelta." },
      { q: "WoW Forever ha vinto qualcosa ai The Game Awards 2026?", a: "No. Non era candidato come Best Ongoing Game e nel voto del pubblico Players' Voice non ha superato il primo turno." },
      { q: "Che voto ha dato MMORPG.com a WoW Forever?", a: "9 su 10, nella recensione pubblicata il 23 dicembre 2026." },
    ],
    es: [
      { q: "¿WoW Forever ganó el premio a MMORPG del año 2026?", a: "Sí. MMORPG.com se lo dio dos veces: en el voto de los lectores del 18 de diciembre de 2026 y como elección de la redacción el 31 de diciembre, siempre con Final Fantasy XIV en segundo lugar. La mañana del 2 de enero de 2027 MassivelyOP aún no había anunciado su elección." },
      { q: "¿WoW Forever ganó algo en The Game Awards 2026?", a: "No. No estaba nominado a Best Ongoing Game y en el voto del público Players' Voice no pasó de la primera ronda." },
      { q: "¿Qué nota le puso MMORPG.com a WoW Forever?", a: "Un 9 sobre 10, en el análisis publicado el 23 de diciembre de 2026." },
    ],
  },
};

export default item;
