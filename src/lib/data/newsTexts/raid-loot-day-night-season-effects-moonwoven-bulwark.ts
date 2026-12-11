import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Oggetti delle incursioni con effetti legati a giorno, notte, stagione e luogo (9-10/12/2026). Fonti, lette l'11/12:
 * Wowhead 384180 (nei riassunti di ricerca: la pagina rifiuta la lettura automatica), Output Lag (9/12), video di
 * Samiccus (trascrizione letta per intero). Blizzard non ha pubblicato le tabelle del bottino: il testo lo dice.
 */
const WH = "https://www.wowhead.com/forever/news/over-300-new-items-discovered-from-the-wow-forevers-newest-raids-384180";
const LAG =
  "https://outputlag.com/news/wow-forevers-raid-gear-that-doubles-at-night-is-blizzards-answer-to-best-in-slot-and-not-every-raider-is-happy/";
const SAM = "https://www.youtube.com/watch?v=BnRQF0eau8w";
const TAL_SLUG = "taldramir-stats-legendary-healer-staff-visible-in-game";

const item: NewsItem = {
  slug: "raid-loot-day-night-season-effects-moonwoven-bulwark",
  date: "2026-12-11",
  source: "site",
  topic: "news",
  image: media.newsRaidLootEffects.src,
  imageAlt: media.newsRaidLootEffects.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide"],
  title: n(
    "WoW Forever raid loot that changes with day, night and seasons: the strangest items of the first raids",
    "Bottino delle incursioni di WoW Forever: gli oggetti che cambiano con il giorno, la notte e le stagioni",
    "Botín de las bandas de WoW Forever: los objetos que cambian con el día, la noche y las estaciones",
  ),
  metaTitle: n(
    "WoW Forever raid loot: day, night and season items",
    "WoW Forever, bottino incursioni: giorno e notte",
    "WoW Forever, botín de bandas: día y noche",
  ),
  summary: n(
    "The first raids of WoW Forever drop gear whose effect depends on where and when you fight. The Moonwoven Leggings double their bonus at night, the Dawnbloom Bracers by day, the Bulwark of Lost Seasons changes with the season, the Stillwater Striders are stronger in water. Wowhead counts more than 300 new items; Blizzard has not published a loot list.",
    "Le prime incursioni di WoW Forever danno oggetti con un effetto che dipende da dove e quando si combatte. I Moonwoven Leggings raddoppiano il bonus di notte, i Dawnbloom Bracers di giorno, il Bulwark of Lost Seasons cambia con la stagione, gli Stillwater Striders rendono di più in acqua. Wowhead conta oltre 300 oggetti nuovi; Blizzard non ha pubblicato una lista del bottino.",
    "Las primeras bandas de WoW Forever dan objetos cuyo efecto depende de dónde y cuándo se combate. Los Moonwoven Leggings duplican su bonificación de noche, los Dawnbloom Bracers de día, el Bulwark of Lost Seasons cambia con la estación y los Stillwater Striders rinden más en el agua. Wowhead cuenta más de 300 objetos nuevos; Blizzard no ha publicado una lista del botín.",
  ),
  description: n(
    "Raid loot in WoW Forever with special effects: Moonwoven Leggings at night, Bulwark of Lost Seasons, Stillwater Striders and what is not known.",
    "Gli oggetti particolari delle incursioni di WoW Forever: Moonwoven Leggings di notte, Bulwark of Lost Seasons, Stillwater Striders e cosa non si sa.",
    "Objetos especiales de las bandas de WoW Forever: Moonwoven Leggings de noche, Bulwark of Lost Seasons, Stillwater Striders y qué no se sabe.",
  ),
  highlights: {
    en: [
      { label: "Night and day", text: "Moonwoven Leggings and Dawnbloom Bracers double their bonus", anchor: "items" },
      { label: "Seasons", text: "the Bulwark of Lost Seasons changes its block damage", anchor: "items" },
      { label: "Places", text: "bonuses in water and in the snow", anchor: "items" },
      { label: "Not known", text: "the exact hours, and Blizzard's official list", anchor: "unknown" },
    ],
    it: [
      { label: "Notte e giorno", text: "Moonwoven Leggings e Dawnbloom Bracers raddoppiano il bonus", anchor: "oggetti" },
      { label: "Stagioni", text: "il Bulwark of Lost Seasons cambia i danni della parata", anchor: "oggetti" },
      { label: "Luoghi", text: "bonus in acqua e sulla neve", anchor: "oggetti" },
      { label: "Cosa non si sa", text: "gli orari precisi e la lista ufficiale di Blizzard", anchor: "non-si-sa" },
    ],
    es: [
      { label: "Noche y día", text: "Moonwoven Leggings y Dawnbloom Bracers duplican su bonificación", anchor: "objetos" },
      { label: "Estaciones", text: "el Bulwark of Lost Seasons cambia su daño al bloquear", anchor: "objetos" },
      { label: "Lugares", text: "bonificaciones en el agua y en la nieve", anchor: "objetos" },
      { label: "Qué no se sabe", text: "las horas exactas y la lista oficial de Blizzard", anchor: "no-se-sabe" },
    ],
  },
  body: n(
    `In the raids that opened on 9 December 2026 a few items are worth more **at night, by day, in water, in the snow or in one season** than in another. The figures below come from [Wowhead](${WH}), [Output Lag](${LAG}) and [Samiccus](${SAM}), who read them in game.

## The items with a special effect {#items}

| Item | When it is stronger | Effect |
|---|---|---|
| **Moonwoven Leggings** (cloth) | At night | Healing and spell damage bonus doubled (22 and 7 by day) |
| **Dawnbloom Bracers** | By day | Healing and spell damage bonus doubled (18 and 6 at night) |
| **Bulwark of Lost Seasons** (shield) | Changes with the season | 1 to 113 damage to those you block |
| **Stillwater Striders** (leather) | In water | 1% critical strike becomes 2% |
| **Snowrunners, Legguards of Bitter Cold** | In snowy areas | Bonus linked to the snow |
| **War Plate of the Burden** | With full bags | 8 Strength |

## Why Blizzard made them {#why}

The idea, which the team had already spoken about in November, is gear that is **best in one situation** rather than always. Not everyone likes it: Output Lag quotes raiders who would rather not choose trousers by looking at the clock, and Samiccus wonders who raids with full bags.

Our advice: **equal in quality, take the normal item**, unless your guild always raids at the same hour. If it does, Moonwoven and Dawnbloom are really worth twice as much to you.

## What is not known {#unknown}

- **The hours**: nobody has confirmed when day and night begin, nor whether they follow the clock of the realm.
- **The seasons** of the Bulwark: whether real ones, and in which hemisphere.
- **The official list**: Blizzard has not published loot tables. What drops from whom comes from players and may be incomplete.

The most wanted item, the legendary staff, has [an article of its own](/en/news/${TAL_SLUG}). To get to the bosses, see the guides to the [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Nelle incursioni aperte il 9 dicembre 2026 ci sono oggetti che valgono di più **di notte, di giorno, in acqua, sulla neve o in una stagione** piuttosto che in un'altra. Le cifre vengono da [Wowhead](${WH}), [Output Lag](${LAG}) e [Samiccus](${SAM}), che le hanno lette nel gioco.

## Gli oggetti con un effetto particolare {#oggetti}

| Oggetto | Quando rende di più | Effetto |
|---|---|---|
| **Moonwoven Leggings** (stoffa) | Di notte | Bonus a cure e danni magici raddoppiato (22 e 7 di giorno) |
| **Dawnbloom Bracers** | Di giorno | Bonus a cure e danni magici raddoppiato (18 e 6 di notte) |
| **Bulwark of Lost Seasons** (scudo) | Cambia con la stagione | Da 1 a 113 danni a chi colpisce lo scudo |
| **Stillwater Striders** (cuoio) | In acqua | L'1% di colpo critico diventa 2% |
| **Snowrunners, Legguards of Bitter Cold** | Nelle zone innevate | Bonus legato alla neve |
| **War Plate of the Burden** | Con le borse piene | 8 di Forza |

## Perché Blizzard li ha fatti {#perche}

L'idea, di cui il team parlava già a novembre, è avere oggetti **migliori in una situazione** e non sempre. Non piace a tutti: Output Lag riporta giocatori che preferirebbero non scegliere i pantaloni guardando l'orologio, e Samiccus si chiede chi vada in incursione con le borse piene.

Il nostro consiglio: **a parità di qualità prendete l'oggetto normale**, a meno che la vostra gilda non giochi sempre alla stessa ora. In quel caso Moonwoven e Dawnbloom per voi valgono davvero il doppio.

## Cosa non si sa {#non-si-sa}

- **Gli orari**: nessuno ha confermato quando cominciano il giorno e la notte, né se seguono l'orologio del reame.
- **Le stagioni** del Bulwark: se sono quelle vere, e di quale emisfero.
- **La lista ufficiale**: Blizzard non ha pubblicato le tabelle del bottino. Cosa lascia ogni boss lo raccontano i giocatori e può essere incompleto.

L'oggetto più atteso, il bastone leggendario, ha [una news tutta sua](/it/news/${TAL_SLUG}). Per arrivare ai boss ci sono le guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e a [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `En las bandas que abrieron el 9 de diciembre de 2026 hay objetos que valen más **de noche, de día, en el agua, en la nieve o en una estación** que en otra. Las cifras vienen de [Wowhead](${WH}), [Output Lag](${LAG}) y [Samiccus](${SAM}), que las leyeron en el juego.

## Los objetos con un efecto especial {#objetos}

| Objeto | Cuándo rinde más | Efecto |
|---|---|---|
| **Moonwoven Leggings** (tela) | De noche | Bonificación de sanación y daño con hechizos duplicada (22 y 7 de día) |
| **Dawnbloom Bracers** | De día | Bonificación de sanación y daño con hechizos duplicada (18 y 6 de noche) |
| **Bulwark of Lost Seasons** (escudo) | Cambia con la estación | De 1 a 113 de daño a quien bloqueas |
| **Stillwater Striders** (cuero) | En el agua | El 1% de golpe crítico pasa a 2% |
| **Snowrunners, Legguards of Bitter Cold** | En zonas nevadas | Bonificación ligada a la nieve |
| **War Plate of the Burden** | Con las bolsas llenas | 8 de Fuerza |

## Por qué los ha hecho Blizzard {#por-que}

La idea, de la que el equipo ya hablaba en noviembre, es tener objetos **mejores en una situación** y no siempre. No gusta a todos: Output Lag recoge a jugadores que preferirían no elegir pantalones mirando el reloj, y Samiccus se pregunta quién va de banda con las bolsas llenas.

Nuestro consejo: **a igual calidad, quedaos con el objeto normal**, salvo que vuestra hermandad juegue siempre a la misma hora. En ese caso, Moonwoven y Dawnbloom valen de verdad el doble.

## Qué no se sabe {#no-se-sabe}

- **Las horas**: nadie ha confirmado cuándo empiezan el día y la noche, ni si siguen el reloj del reino.
- **Las estaciones** del Bulwark: si son las reales, y de qué hemisferio.
- **La lista oficial**: Blizzard no ha publicado las tablas de botín. Lo que suelta cada jefe lo cuentan los jugadores y puede estar incompleto.

El objeto más esperado, el bastón legendario, tiene [su propia noticia](/es/news/${TAL_SLUG}). Para llegar a los jefes están las guías de las [Cavernas del Túmulo (Barrow Deeps)](/es/guides/wow-forever-barrow-deeps-raid-guide) y la [Cima Hyjal (Hyjal Summit)](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      { q: "What do the Moonwoven Leggings do in WoW Forever?", a: "They are cloth raid leggings whose healing and spell damage bonus doubles at night. The exact hours have not been confirmed." },
      { q: "Is there an official raid loot list for WoW Forever?", a: "No. Blizzard has not published one: the lists online are put together by players and are still incomplete." },
    ],
    it: [
      { q: "Cosa fanno i Moonwoven Leggings in WoW Forever?", a: "Sono gambali di stoffa da incursione con un bonus a cure e danni magici che raddoppia di notte. Gli orari precisi non sono confermati." },
      { q: "Esiste una lista ufficiale del bottino delle incursioni di WoW Forever?", a: "No. Blizzard non l'ha pubblicata: quelle che girano le compilano i giocatori e sono ancora incomplete." },
    ],
    es: [
      { q: "¿Qué hacen los Moonwoven Leggings en WoW Forever?", a: "Son perneras de tela de banda con una bonificación de sanación y daño con hechizos que se duplica de noche. Las horas exactas no están confirmadas." },
      { q: "¿Hay una lista oficial del botín de las bandas de WoW Forever?", a: "No. Blizzard no la ha publicado: las que circulan las hacen los jugadores y aún están incompletas." },
    ],
  },
};

export default item;
