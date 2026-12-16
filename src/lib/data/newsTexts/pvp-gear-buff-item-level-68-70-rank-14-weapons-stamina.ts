import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Equipaggiamento PvP Epic in aumento, annunciato il 15/12/2026. Fonti, lette il 15/12 mattina:
 * - risposta di Kaivax (post 2 del topic US 2450860, 15/12 03:21 UTC; sul forum EU risposta nel topic 650468, post 66);
 * - livelli oggetto del bottino delle incursioni dopo il 14/12: elenco di Wowhead 384226, attribuito.
 * Aggiornata il 16/12: Wowhead 384255 elenca gli oggetti PvP già cambiati (livello 65 -> 68 o 70) e le armi di grado 14.
 * Le note di Blizzard del 15/12 (post 26 del thread 2403040) non li citano: la conferma è attribuita a Wowhead.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/is-pvp-gear-going-to-be-updated-as-well/2450860/2";
const WH_ITEMS = "https://www.wowhead.com/forever/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226";
const WH_LIVE = "https://www.wowhead.com/forever/news/over-250-more-items-buffed-in-wow-forever-hotfixes-pvp-gear-tier-gear-and-barrow-384255";
const HOTFIX_SLUG = "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
const LOOT_SLUG = "raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit";
const RANKS_SLUG = "pvp-ranks-honor-rank-points-seasons-journey-video";
const PODCAST_SLUG = "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";

const item: NewsItem = {
  slug: "pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina",
  date: "2026-12-15",
  updated: "2026-12-16",
  source: "blizzard",
  topic: "pvp",
  url: POST,
  image: media.newsPvpGearBuff.src,
  imageAlt: media.newsPvpGearBuff.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-rulesets"],
  title: n(
    "WoW Forever PvP gear is getting better: Epic armor to item level 68-70, Rank 14 weapons to 68",
    "L'equipaggiamento PvP di WoW Forever migliora: armature Epic a livello oggetto 68-70, armi di grado 14 a 68",
    "El equipo JcJ de WoW Forever mejora: armaduras épicas a nivel de objeto 68-70 y armas de rango 14 a 68",
  ),
  metaTitle: n(
    "WoW Forever PvP gear buff: item level 68 and 70",
    "WoW Forever, equipaggiamento PvP: livello 68 e 70",
    "WoW Forever: el equipo JcJ sube a nivel 68 y 70",
  ),
  summary: n(
    "WoW Forever PvP gear has been improved, as Blizzard announced on 15 December 2026: Wowhead already sees the new values in the game. Epic PvP armor goes from item level 65 to item level 68, with chests and legs at 70; Rank 14 weapons (High Warlord and Grand Marshal) go to item level 68, with more of their stats in Stamina. Blizzard's own hotfix notes of 15 December do not list these items.",
    "L'equipaggiamento PvP di WoW Forever è migliorato, come Blizzard aveva annunciato il 15 dicembre 2026: Wowhead vede già i nuovi valori nel gioco. Le armature PvP Epic passano da livello oggetto 65 a 68, con petto e gambe a 70; le armi di grado 14 (High Warlord e Grand Marshal) passano a 68, con più statistiche in Stamina. Le note degli hotfix di Blizzard del 15 dicembre non citano questi oggetti.",
    "El equipo JcJ de WoW Forever ha mejorado, como Blizzard anunció el 15 de diciembre de 2026: Wowhead ya ve los nuevos valores en el juego. Las armaduras JcJ épicas suben de nivel de objeto 65 a 68, con pecho y piernas a 70; las armas de rango 14 (High Warlord y Grand Marshal) suben a 68, con más estadísticas en Stamina. Las notas de correcciones de Blizzard del 15 de diciembre no mencionan estos objetos.",
  ),
  description: n(
    "WoW Forever PvP gear changes: Epic armor at item level 68, chest and legs at 70, Rank 14 weapons at 68 with more Stamina, and when they arrive.",
    "Come cambia l'equipaggiamento PvP di WoW Forever: armature Epic a 68, petto e gambe a 70, armi di grado 14 a 68 con più Stamina, e quando.",
    "Así cambia el equipo JcJ de WoW Forever: armaduras épicas a 68, pecho y piernas a 70, armas de rango 14 a 68 con más Stamina, y cuándo llega.",
  ),
  highlights: {
    en: [
      { label: "Epic armor", text: "item level 68, chest and legs 70", anchor: "what-changes" },
      { label: "Rank 14 weapons", text: "item level 68, stats moved toward Stamina", anchor: "what-changes" },
      { label: "When", text: "already in the game, according to Wowhead", anchor: "when" },
      { label: "Against raid gear", text: "many raid drops are now at 68 or 70, some at 72", anchor: "raid-gear" },
    ],
    it: [
      { label: "Armature Epic", text: "livello oggetto 68, petto e gambe 70", anchor: "cosa-cambia" },
      { label: "Armi di grado 14", text: "livello oggetto 68, statistiche spostate verso la Stamina", anchor: "cosa-cambia" },
      { label: "Quando", text: "già nel gioco, secondo Wowhead", anchor: "quando" },
      { label: "Rispetto alle incursioni", text: "molti oggetti ora sono a 68 o 70, alcuni a 72", anchor: "incursioni" },
    ],
    es: [
      { label: "Armaduras épicas", text: "nivel de objeto 68, pecho y piernas 70", anchor: "que-cambia" },
      { label: "Armas de rango 14", text: "nivel de objeto 68, estadísticas hacia Stamina", anchor: "que-cambia" },
      { label: "Cuándo", text: "ya en el juego, según Wowhead", anchor: "cuando" },
      { label: "Frente a las bandas", text: "muchos objetos están ahora a 68 o 70, algunos a 72", anchor: "bandas" },
    ],
  },
  body: n(
    `A few hours after the [raid loot update](/en/news/${LOOT_SLUG}) a player asked on the official forums whether PvP gear would follow. Kaivax, Community Manager at Blizzard, [answered yes](${POST}) on 15 December at 03:21 UTC (04:21 CET). Names of items and stats stay in English, as in the game.

## What changes {#what-changes}

| PvP item | New item level | Other changes |
| --- | --- | --- |
| **Epic armor** | 68 | none listed |
| **Epic chest and legs** | 70 | none listed |
| **Rank 14 weapons** (High Warlord, Grand Marshal) | 68 | stats redistributed toward Stamina |

In WoW Forever Epic PvP gear starts from **rank 8**, and the Epic weapons arrive at **rank 14**: how to get there is in our article on [PvP ranks, Honor and Rank Points](/en/news/${RANKS_SLUG}).

## When it arrives {#when}

**Update of 16 December 2026.** [Wowhead has listed](${WH_LIVE}) the PvP items that already have the new values, all starting from item level 65. Blizzard had promised a confirmation in its notes, but the [hotfixes of 15 December](/en/news/${HOTFIX_SLUG}) do not mention them. Some examples from Wowhead's list:

| Item | Item level | Main changes |
| --- | --- | --- |
| **Premier High Warlord's Blade** (one hand) | 65 → 68 | Stamina 2 → 14, attack power 24 → 21, critical strike 14 → 7 |
| **Premier High Warlord's Battle Axe** (two hands) | 65 → 68 | Stamina 35 → 36, Strength 23 → 19 |
| **Premier High Warlord's Recurve** (bow) | 65 → 68 | Stamina 6 → 10, attack power 32 → 20 |
| **Premier Warlord's Dragonhide Hauberk** (chest) | 65 → 70 | Stamina 37 → 39, Strength 12 → 13 |

One-handed weapons gain the most Stamina; on armor the increases are small.

## How it compares with raid gear {#raid-gear}

The raid items improved on 14 December started from item level 65. [According to Wowhead's list](${WH_ITEMS}), many are now at 68 or 70, and some reach 72. With the new values:

- **PvP armor** lines up with the middle of the raid range;
- **Rank 14 weapons**, at 68, stay just below raid weapons such as Deathbringer from Onyxia's Lair, now at 70.

Our reading: more Stamina makes those weapons better for surviving in PvP than for dealing damage in raids. It also fits what Kris Zierhut said in [podcast 10](/en/news/${PODCAST_SLUG}) about PvP fights ending too fast, although Blizzard does not draw that link in this post.

## What we do not know yet {#unknown}

- whether Rare PvP gear, from the lower ranks, will change: the post only mentions Epic armor and Rank 14 weapons;
- whether prices in Honor stay the same: the post does not mention them.`,
    `Poche ore dopo l'[aggiornamento del bottino delle incursioni](/it/news/${LOOT_SLUG}) un giocatore ha chiesto sul forum ufficiale se sarebbe toccato anche all'equipaggiamento PvP. Kaivax, Community Manager di Blizzard, [ha risposto di sì](${POST}) il 15 dicembre alle 4:21 italiane. I nomi di oggetti e statistiche restano in inglese, come nel gioco.

## Cosa cambia {#cosa-cambia}

| Oggetto PvP | Nuovo livello oggetto | Altre modifiche |
| --- | --- | --- |
| **Armature Epic** | 68 | nessuna indicata |
| **Petto e gambe Epic** | 70 | nessuna indicata |
| **Armi di grado 14** (High Warlord, Grand Marshal) | 68 | statistiche ridistribuite verso la Stamina |

In WoW Forever l'equipaggiamento PvP Epic parte dal **grado 8** e le armi Epic arrivano al **grado 14**: come ci si arriva è nella news su [gradi PvP, Honor e Rank Points](/it/news/${RANKS_SLUG}).

## Quando arriva {#quando}

**Aggiornamento del 16 dicembre 2026.** [Wowhead ha elencato](${WH_LIVE}) gli oggetti PvP che hanno già i nuovi valori, tutti a partire da livello oggetto 65. Blizzard aveva promesso una conferma nelle sue note, ma gli [hotfix del 15 dicembre](/it/news/${HOTFIX_SLUG}) non ne parlano. Alcuni esempi dall'elenco di Wowhead:

| Oggetto | Livello oggetto | Modifiche principali |
| --- | --- | --- |
| **Premier High Warlord's Blade** (una mano) | 65 → 68 | Stamina 2 → 14, attack power 24 → 21, critico 14 → 7 |
| **Premier High Warlord's Battle Axe** (due mani) | 65 → 68 | Stamina 35 → 36, Strength 23 → 19 |
| **Premier High Warlord's Recurve** (arco) | 65 → 68 | Stamina 6 → 10, attack power 32 → 20 |
| **Premier Warlord's Dragonhide Hauberk** (petto) | 65 → 70 | Stamina 37 → 39, Strength 12 → 13 |

Le armi a una mano guadagnano più Stamina di tutte; sulle armature gli aumenti sono piccoli.

## Il confronto con le incursioni {#incursioni}

Gli oggetti delle incursioni migliorati il 14 dicembre partivano da livello oggetto 65. [Secondo l'elenco di Wowhead](${WH_ITEMS}), molti ora sono a 68 o 70 e alcuni arrivano a 72. Con i nuovi valori:

- le **armature PvP** si allineano alla fascia centrale delle incursioni;
- le **armi di grado 14**, a 68, restano appena sotto armi da incursione come Deathbringer di Onyxia's Lair, ora a 70.

Lettura nostra: con più Stamina quelle armi servono più a sopravvivere in PvP che a fare danni in incursione. Va nella direzione di quello che Kris Zierhut ha detto nel [podcast 10](/it/news/${PODCAST_SLUG}) sugli scontri PvP che finivano troppo in fretta, anche se in questo post Blizzard non fa il collegamento.

## Cosa non sappiamo ancora {#non-sappiamo}

- se cambierà l'equipaggiamento PvP Rare dei gradi più bassi: il post parla solo di armature Epic e armi di grado 14;
- se i prezzi in Honor restano uguali: il post non ne parla.`,
    `Pocas horas después de la [actualización del botín de las bandas](/es/news/${LOOT_SLUG}) un jugador preguntó en el foro oficial si también le tocaría al equipo JcJ. Kaivax, Community Manager de Blizzard, [respondió que sí](${POST}) el 15 de diciembre a las 03:21 UTC (04:21 CET). Los nombres de objetos y estadísticas se quedan en inglés.

## Qué cambia {#que-cambia}

| Objeto JcJ | Nuevo nivel de objeto | Otros cambios |
| --- | --- | --- |
| **Armaduras épicas** | 68 | ninguno indicado |
| **Pecho y piernas épicos** | 70 | ninguno indicado |
| **Armas de rango 14** (High Warlord, Grand Marshal) | 68 | estadísticas redistribuidas hacia Stamina |

En WoW Forever el equipo JcJ épico empieza en el **rango 8** y las armas épicas llegan en el **rango 14**: cómo se consigue está en nuestra noticia sobre los [rangos JcJ, Honor y Rank Points](/es/news/${RANKS_SLUG}).

## Cuándo llega {#cuando}

**Actualización del 16 de diciembre de 2026.** [Wowhead ha enumerado](${WH_LIVE}) los objetos JcJ que ya tienen los nuevos valores, todos desde nivel de objeto 65. Blizzard había prometido una confirmación en sus notas, pero las [correcciones del 15 de diciembre](/es/news/${HOTFIX_SLUG}) no los mencionan. Algunos ejemplos de la lista de Wowhead:

| Objeto | Nivel de objeto | Cambios principales |
| --- | --- | --- |
| **Premier High Warlord's Blade** (una mano) | 65 → 68 | Stamina 2 → 14, attack power 24 → 21, crítico 14 → 7 |
| **Premier High Warlord's Battle Axe** (dos manos) | 65 → 68 | Stamina 35 → 36, Strength 23 → 19 |
| **Premier High Warlord's Recurve** (arco) | 65 → 68 | Stamina 6 → 10, attack power 32 → 20 |
| **Premier Warlord's Dragonhide Hauberk** (pecho) | 65 → 70 | Stamina 37 → 39, Strength 12 → 13 |

Las armas de una mano son las que más Stamina ganan; en las armaduras los aumentos son pequeños.

## La comparación con las bandas {#bandas}

Los objetos de banda mejorados el 14 de diciembre partían de nivel de objeto 65. [Según la lista de Wowhead](${WH_ITEMS}), muchos están ahora a 68 o 70 y algunos llegan a 72. Con los nuevos valores:

- las **armaduras JcJ** se alinean con la franja central de las bandas;
- las **armas de rango 14**, a 68, quedan justo por debajo de armas de banda como Deathbringer de Onyxia's Lair, ahora a 70.

Nuestra lectura: con más Stamina esas armas sirven más para sobrevivir en JcJ que para hacer daño en banda. Encaja con lo que dijo Kris Zierhut en el [pódcast 10](/es/news/${PODCAST_SLUG}) sobre los combates JcJ que acababan demasiado rápido, aunque Blizzard no establece esa relación en este mensaje.

## Lo que aún no sabemos {#no-sabemos}

- si cambiará el equipo JcJ raro de los rangos bajos: el mensaje solo habla de armaduras épicas y armas de rango 14;
- si los precios en Honor siguen igual: el mensaje no los menciona.`,
  ),
  faq: {
    en: [
      {
        q: "What item level will PvP gear have in WoW Forever?",
        a: "Epic PvP armor goes to item level 68, with chests and legs at 70. Rank 14 weapons go to 68. Blizzard announced it on 15 December 2026.",
      },
      {
        q: "Is the WoW Forever PvP gear buff live?",
        a: "Yes, according to Wowhead, which lists the items with their new values. Blizzard announced the change on 15 December 2026 but did not include it in that day's hotfix notes.",
      },
      {
        q: "Are Rank 14 weapons as good as raid weapons in WoW Forever?",
        a: "They will be close: item level 68 with more Stamina, while some raid weapons such as Deathbringer are now at 70, according to Wowhead.",
      },
    ],
    it: [
      {
        q: "Che livello oggetto avrà l'equipaggiamento PvP di WoW Forever?",
        a: "Le armature PvP Epic passano a livello oggetto 68, con petto e gambe a 70. Le armi di grado 14 passano a 68. Blizzard l'ha annunciato il 15 dicembre 2026.",
      },
      {
        q: "Il potenziamento dell'equipaggiamento PvP di WoW Forever è già attivo?",
        a: "Sì, secondo Wowhead, che elenca gli oggetti con i nuovi valori. Blizzard l'ha annunciato il 15 dicembre 2026 ma non l'ha inserito nelle note degli hotfix di quel giorno.",
      },
      {
        q: "Le armi di grado 14 valgono quelle delle incursioni in WoW Forever?",
        a: "Ci andranno vicino: livello oggetto 68 con più Stamina, mentre alcune armi da incursione come Deathbringer ora sono a 70, secondo Wowhead.",
      },
    ],
    es: [
      {
        q: "¿Qué nivel de objeto tendrá el equipo JcJ de WoW Forever?",
        a: "Las armaduras JcJ épicas suben a nivel de objeto 68, con pecho y piernas a 70. Las armas de rango 14 suben a 68. Blizzard lo anunció el 15 de diciembre de 2026.",
      },
      {
        q: "¿Está ya activa la mejora del equipo JcJ de WoW Forever?",
        a: "Sí, según Wowhead, que enumera los objetos con sus nuevos valores. Blizzard la anunció el 15 de diciembre de 2026, pero no la incluyó en las notas de correcciones de ese día.",
      },
      {
        q: "¿Las armas de rango 14 igualan a las de banda en WoW Forever?",
        a: "Se acercarán: nivel de objeto 68 con más Stamina, mientras que algunas armas de banda como Deathbringer están ahora a 70, según Wowhead.",
      },
    ],
  },
};

export default item;
