import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Johnny Cash associate game director di WoW Forever e Classic. Fonti, lette il 29/12/2026 mattina:
 * - post su X di @QuestTheLine del 23/12/2026 17:41 UTC (fonte primaria, con il ruolo anche nel profilo);
 * - MassivelyOP, 28/12: ha dato la notizia; dice "intern nel 2012" (da LinkedIn);
 * - Wowhead 381672, 19/5/2026: ritorno in Blizzard come Principal Designer II, carriera, uscita il 7/1/2022, Epic Games;
 *   riporta i post del 2019 ("circa 7 anni più 3 stage") e del 2022 ("stagista 12 anni fa"): per questo niente anno secco;
 * - GamesRadar+, 2/10/2026: la missione "Kyle's Gone Missing!".
 * Nessun annuncio di Blizzard (Blizzard News e forum controllati il 29/12): scritto nella news. Il post non dice chi c'è
 * sopra o accanto nel ruolo, né quali sono i progetti in corso.
 */
const POST = "https://x.com/QuestTheLine/status/2135792820053065885";
const MOP =
  "https://massivelyop.com/2026/12/28/world-of-warcraft-forever-gets-a-new-associate-game-director-my-literal-dream-job/";
const WOWHEAD = "https://www.wowhead.com/news/johnny-cash-returns-to-blizzard-entertainment-381672";
const GAMESRADAR =
  "https://www.gamesradar.com/games/world-of-warcraft/a-tear-was-shed-during-this-one-wow-forever-dev-says-it-was-an-honor-and-privilege-to-bring-an-old-make-a-wish-quest-back-in-blizzards-new-mmo/";
const TOKEN_SLUG = "no-wow-token-or-boost-in-wow-forever-blizzard-confirms";
const ION_SLUG = "ion-hazzikostas-executive-producer-wow-holly-longdale-new-role";
const LETTER_SLUG = "hotfixes-december-18-camping-buffs-iron-will-riding-letter-fewer-changes";
const HARDCORE_SLUG = "wow-forever-hardcore-ruleset-release-date-february-4-self-found-ptr";
const UPDATE_SLUG = "major-update-preview-2027-ion-hazzikostas-after-eclipse";

const item: NewsItem = {
  slug: "johnny-cash-associate-game-director-wow-forever-classic",
  date: "2026-12-29",
  source: "site",
  topic: "news",
  image: media.newsAssociateGameDirector.src,
  imageAlt: media.newsAssociateGameDirector.alt,
  guides: ["what-is-wow-forever"],
  title: n(
    "WoW Forever has a new associate game director: Johnny Cash, former lead quest designer",
    "WoW Forever ha un nuovo associate game director: Johnny Cash, ex responsabile delle missioni",
    "WoW Forever tiene nuevo associate game director: Johnny Cash, antiguo responsable de misiones",
  ),
  metaTitle: n(
    "WoW Forever: new associate game director",
    "WoW Forever: nuovo associate game director",
    "WoW Forever: nuevo associate game director",
  ),
  summary: n(
    "Johnny Cash is the new associate game director of WoW Forever and WoW Classic. The developer, who is not the singer, announced it on X on 23 December 2026. Cash once led World of Warcraft's quest design team, left Blizzard in January 2022 to work on Fortnite and came back in May 2026. The post announces no new content and no dates, and Blizzard has not published anything about the appointment so far.",
    "Johnny Cash è il nuovo associate game director di WoW Forever e WoW Classic. Lo ha annunciato su X il 23 dicembre 2026; è uno sviluppatore, non il cantante. In passato ha guidato la squadra delle missioni di World of Warcraft, ha lasciato Blizzard a gennaio 2022 per lavorare a Fortnite ed è tornato a maggio 2026. Il post non annuncia contenuti né date, e per ora Blizzard non ha pubblicato nulla sulla nomina.",
    "Johnny Cash es el nuevo associate game director de WoW Forever y WoW Classic. Lo anunció en X el 23 de diciembre de 2026; trabaja en desarrollo de juegos y no es el cantante. En el pasado dirigió el equipo de misiones de World of Warcraft, dejó Blizzard en enero de 2022 para trabajar en Fortnite y volvió en mayo de 2026. El mensaje no anuncia contenido ni fechas, y por ahora Blizzard no ha publicado nada sobre el nombramiento.",
  ),
  description: n(
    "Johnny Cash is associate game director of WoW Forever and Classic since December 2026: who the developer is, what the post says and what changes in game.",
    "Johnny Cash è associate game director di WoW Forever e Classic da dicembre 2026: chi è, che cosa ha scritto su X e che cosa cambia nel gioco.",
    "Johnny Cash es associate game director de WoW Forever y Classic desde diciembre de 2026: quién es, qué escribió en X y qué cambia en el juego.",
  ),
  highlights: {
    en: [
      { label: "Who", text: "Johnny Cash, former lead of WoW's quest design team", anchor: "who" },
      { label: "Role", text: "associate game director of WoW Forever and Classic", anchor: "announcement" },
      { label: "When", text: "announced on X on 23 December 2026", anchor: "announcement" },
      { label: "In game", text: "no new content, dates or patches announced", anchor: "what-changes" },
    ],
    it: [
      { label: "Chi", text: "Johnny Cash, ex responsabile della squadra delle missioni di WoW", anchor: "chi-e" },
      { label: "Ruolo", text: "associate game director di WoW Forever e Classic", anchor: "annuncio" },
      { label: "Quando", text: "annuncio su X del 23 dicembre 2026", anchor: "annuncio" },
      { label: "Nel gioco", text: "nessun contenuto, data o patch annunciati", anchor: "cosa-cambia" },
    ],
    es: [
      { label: "Quién", text: "Johnny Cash, antiguo responsable del equipo de misiones de WoW", anchor: "quien-es" },
      { label: "Puesto", text: "associate game director de WoW Forever y Classic", anchor: "anuncio" },
      { label: "Cuándo", text: "anuncio en X del 23 de diciembre de 2026", anchor: "anuncio" },
      { label: "En el juego", text: "sin contenido, fechas ni parches anunciados", anchor: "que-cambia" },
    ],
  },
  body: n(
    `The news comes from the person concerned: [Johnny Cash's post on X](${POST}) of 23 December, picked up by [MassivelyOP](${MOP}) on the 28th. We found no announcement from Blizzard on its news site or forums as of 29 December.

## What the post says {#announcement}

Cash has already started as **associate game director of both WoW Forever and WoW Classic**, and calls it "my literal dream job". Three other points stand out:

- **The team stays.** Cash will work with the leadership and developers behind Classic, Season of Discovery, Hardcore and Forever. Nobody is said to be leaving.
- **The wish list is long.** The team is already working on new things, but the post does not name any of them.
- **The starting point is the original world.** Cash became a designer because of the first three Warcraft games and the original WoW, and still sees plenty of room to build on that world.

The post does not explain how responsibilities are split. Above every version of World of Warcraft there is the executive producer, [Ion Hazzikostas since 30 November](/en/news/${ION_SLUG}).

## Who Johnny Cash is {#who}

Quests are the thread running through this career, which [Wowhead summed up in May](${WOWHEAD}):

| Period | Role |
|---|---|
| Until January 2022 | Blizzard, from intern to head of the WoW quest design team |
| 2022 to 2026 | Epic Games, on Fortnite |
| May 2026 | back at Blizzard as Principal Designer II |
| December 2026 | associate game director of WoW Forever and Classic |

At Blizzard, Cash worked on the first design of Pet Battles, on Class Halls and Artifact quest lines, and on zones such as Talador, Argus and Stormsong Valley. All of these belong to modern WoW and are not in WoW Forever.

In Forever, Cash is the developer who [brought back "Kyle's Gone Missing!"](${GAMESRADAR}), the Mulgore quest created with Ezra Chatterton, a young player who died in 2008. On 21 December it was also Cash who confirmed that [no WoW Token or boost is planned](/en/news/${TOKEN_SLUG}).

## What changes in the game {#what-changes}

Nothing for now. What Blizzard had already announced still stands:

- **4 February 2027:** the [Hardcore ruleset](/en/news/${HARDCORE_SLUG}) opens.
- **New year:** the team has promised to [talk about its future plans](/en/news/${LETTER_SLUG}).
- **After Eclipse:** a close look at a [major WoW Forever update](/en/news/${UPDATE_SLUG}), with no release date yet.

It is tempting to expect more quests from a former quest lead, but that would be a guess: the post makes no such promise.`,
    `La notizia viene dalla persona interessata: è il [post di Johnny Cash su X](${POST}) del 23 dicembre, ripreso il 28 da [MassivelyOP](${MOP}). Al 29 dicembre non abbiamo trovato annunci di Blizzard, né sul sito delle notizie né sui forum.

## Che cosa dice il post {#annuncio}

Cash ha già cominciato come **associate game director sia di WoW Forever sia di WoW Classic**, un ruolo che definisce il lavoro dei propri sogni. Gli altri punti sono tre:

- **La squadra resta.** Cash lavorerà con i responsabili e gli sviluppatori di Classic, Season of Discovery, Hardcore e Forever. Non si parla di nessuna uscita.
- **La lista dei desideri è lunga.** La squadra sta già lavorando a cose nuove, ma il post non ne nomina nessuna.
- **Si parte dal mondo originale.** Cash ha scelto questo mestiere grazie ai primi tre Warcraft e al primo WoW, e pensa che quel mondo abbia ancora molto da dare.

Il post non spiega come sono divise le responsabilità. Sopra tutte le versioni di World of Warcraft c'è l'executive producer, che [dal 30 novembre è Ion Hazzikostas](/it/news/${ION_SLUG}).

## Chi è Johnny Cash {#chi-e}

Il filo di questa carriera sono le missioni. L'ha riassunta [Wowhead a maggio](${WOWHEAD}):

| Periodo | Ruolo |
|---|---|
| Fino a gennaio 2022 | Blizzard, dallo stage alla guida della squadra delle missioni di WoW |
| 2022-2026 | Epic Games, su Fortnite |
| Maggio 2026 | ritorno in Blizzard come Principal Designer II |
| Dicembre 2026 | associate game director di WoW Forever e Classic |

In Blizzard Cash ha lavorato al primo progetto delle Pet Battles, alle Class Halls, alle missioni degli Artifact e a zone come Talador, Argus e Stormsong Valley. Sono tutte parti del WoW moderno, che in WoW Forever non ci sono.

In Forever è di Cash il [ritorno di "Kyle's Gone Missing!"](${GAMESRADAR}), la missione di Mulgore creata con Ezra Chatterton, un giovane giocatore morto nel 2008. Il 21 dicembre è stato sempre Cash a confermare che [non sono previsti né il WoW Token né il boost](/it/news/${TOKEN_SLUG}).

## Che cosa cambia nel gioco {#cosa-cambia}

Per ora niente. Resta valido quello che Blizzard aveva già annunciato:

- **4 febbraio 2027** (mezzanotte fra il 4 e il 5 in Italia): apre il [set di regole Hardcore](/it/news/${HARDCORE_SLUG}).
- **Nuovo anno:** la squadra ha promesso di [parlare dei piani futuri](/it/news/${LETTER_SLUG}).
- **Dopo Eclipse:** uno sguardo da vicino a un [grande aggiornamento di WoW Forever](/it/news/${UPDATE_SLUG}), ancora senza data di uscita.

Viene da aspettarsi più missioni da chi le ha dirette per anni, ma sarebbe un'ipotesi: il post non promette niente del genere.`,
    `La noticia viene de la persona interesada: es el [mensaje de Johnny Cash en X](${POST}) del 23 de diciembre, recogido el 28 por [MassivelyOP](${MOP}). A 29 de diciembre no hemos encontrado ningún anuncio de Blizzard, ni en su web de noticias ni en los foros.

## Qué dice el mensaje {#anuncio}

Cash ya ha empezado como **associate game director tanto de WoW Forever como de WoW Classic**, un puesto que describe como el trabajo de sus sueños. Hay otros tres puntos:

- **El equipo sigue.** Cash trabajará con los responsables y desarrolladores de Classic, Season of Discovery, Hardcore y Forever. No se habla de ninguna salida.
- **La lista de deseos es larga.** El equipo ya trabaja en cosas nuevas, pero el mensaje no nombra ninguna.
- **El punto de partida es el mundo original.** Cash eligió este oficio por los tres primeros Warcraft y el primer WoW, y cree que ese mundo aún tiene mucho que dar.

El mensaje no explica cómo se reparten las responsabilidades. Por encima de todas las versiones de World of Warcraft está el productor ejecutivo, que [desde el 30 de noviembre es Ion Hazzikostas](/es/news/${ION_SLUG}).

## Quién es Johnny Cash {#quien-es}

El hilo de esta carrera son las misiones. La resumió [Wowhead en mayo](${WOWHEAD}):

| Periodo | Puesto |
|---|---|
| Hasta enero de 2022 | Blizzard, de las prácticas a dirigir el equipo de misiones de WoW |
| 2022-2026 | Epic Games, en Fortnite |
| Mayo de 2026 | vuelta a Blizzard como Principal Designer II |
| Diciembre de 2026 | associate game director de WoW Forever y Classic |

En Blizzard, Cash trabajó en el primer diseño de las Pet Battles, en las Class Halls, en las misiones de los Artifacts y en zonas como Talador, Argus y Stormsong Valley. Todo ello es del WoW moderno y no está en WoW Forever.

En Forever, a Cash se debe el [regreso de "Kyle's Gone Missing!"](${GAMESRADAR}), la misión de Mulgore creada con Ezra Chatterton, un joven jugador que murió en 2008. El 21 de diciembre también fue Cash quien confirmó que [no hay planes de WoW Token ni de subida de nivel](/es/news/${TOKEN_SLUG}).

## Qué cambia en el juego {#que-cambia}

Por ahora, nada. Sigue en pie lo que Blizzard ya había anunciado:

- **4 de febrero de 2027** (medianoche del 4 al 5 en la España peninsular): abre el [conjunto de reglas Hardcore](/es/news/${HARDCORE_SLUG}).
- **Año nuevo:** el equipo ha prometido [hablar de sus planes](/es/news/${LETTER_SLUG}).
- **Después de Eclipse:** un vistazo de cerca a una [gran actualización de WoW Forever](/es/news/${UPDATE_SLUG}), todavía sin fecha de salida.

Es tentador esperar más misiones de alguien que las dirigió durante años, pero sería una suposición: el mensaje no promete nada parecido.`,
  ),
  faq: {
    en: [
      {
        q: "Who is the associate game director of WoW Forever?",
        a: "Johnny Cash, a Blizzard developer who once led World of Warcraft's quest design team. Cash announced the role, which also covers WoW Classic, on X on 23 December 2026.",
      },
      {
        q: "Is WoW Forever's Johnny Cash the singer?",
        a: "No, they only share a name. This Johnny Cash is a game developer who worked on World of Warcraft until January 2022, then on Fortnite at Epic Games, and returned to Blizzard in May 2026.",
      },
      {
        q: "Does the new associate game director change anything in WoW Forever?",
        a: "Not for now. The post of 23 December 2026 announces no content, dates or patches. The next confirmed date is still the Hardcore ruleset on 4 February 2027.",
      },
      {
        q: "Has Blizzard confirmed Johnny Cash's new role?",
        a: "We found no Blizzard announcement as of 29 December 2026. The source is Johnny Cash's own X account, where the profile also lists the role.",
      },
    ],
    it: [
      {
        q: "Chi è l'associate game director di WoW Forever?",
        a: "Johnny Cash, che lavora in Blizzard e in passato ha guidato la squadra delle missioni di World of Warcraft. Ha annunciato il ruolo, che comprende anche WoW Classic, su X il 23 dicembre 2026.",
      },
      {
        q: "Il Johnny Cash di WoW Forever è il cantante?",
        a: "No, è solo un caso di omonimia. Questo Johnny Cash sviluppa videogiochi: ha lavorato a World of Warcraft fino a gennaio 2022, poi a Fortnite in Epic Games, ed è tornato in Blizzard a maggio 2026.",
      },
      {
        q: "Il nuovo associate game director cambia qualcosa in WoW Forever?",
        a: "Per ora no. Il post del 23 dicembre 2026 non annuncia contenuti, date o patch. La prossima data confermata resta quella del set di regole Hardcore, il 4 febbraio 2027 (mezzanotte fra il 4 e il 5 in Italia).",
      },
      {
        q: "Blizzard ha confermato il nuovo ruolo di Johnny Cash?",
        a: "Al 29 dicembre 2026 non abbiamo trovato un annuncio di Blizzard. La fonte è l'account X di Johnny Cash, che riporta il ruolo anche nel profilo.",
      },
    ],
    es: [
      {
        q: "¿Quién es el associate game director de WoW Forever?",
        a: "Johnny Cash, que trabaja en Blizzard y en el pasado dirigió el equipo de misiones de World of Warcraft. Anunció el puesto, que también abarca WoW Classic, en X el 23 de diciembre de 2026.",
      },
      {
        q: "¿El Johnny Cash de WoW Forever es el cantante?",
        a: "No, solo comparten nombre. Este Johnny Cash desarrolla videojuegos: trabajó en World of Warcraft hasta enero de 2022, después en Fortnite en Epic Games, y volvió a Blizzard en mayo de 2026.",
      },
      {
        q: "¿Cambia algo en WoW Forever con el nuevo associate game director?",
        a: "Por ahora no. El mensaje del 23 de diciembre de 2026 no anuncia contenido, fechas ni parches. La próxima fecha confirmada sigue siendo la del conjunto de reglas Hardcore, el 4 de febrero de 2027 (medianoche del 4 al 5 en la España peninsular).",
      },
      {
        q: "¿Ha confirmado Blizzard el nuevo puesto de Johnny Cash?",
        a: "A 29 de diciembre de 2026 no hemos encontrado ningún anuncio de Blizzard. La fuente es la cuenta de X de Johnny Cash, que también indica el puesto en el perfil.",
      },
    ],
  },
};

export default item;
