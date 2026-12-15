import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Equipaggiamento PvP Epic in aumento, annunciato il 15/12/2026. Fonti, lette il 15/12 mattina:
 * - risposta di Kaivax (post 2 del topic US 2450860, 15/12 03:21 UTC; sul forum EU risposta nel topic 650468, post 66);
 * - livelli oggetto del bottino delle incursioni dopo il 14/12: elenco di Wowhead 384226, attribuito.
 * Annunciato, non ancora online: quando esce l'hotfix, aggiornare con `updated`. I livelli attuali degli oggetti PvP
 * non sono nel post e i siti dei fan danno cifre diverse: non li scriviamo.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/is-pvp-gear-going-to-be-updated-as-well/2450860/2";
const WH_ITEMS = "https://www.wowhead.com/forever/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226";
const LOOT_SLUG = "raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit";
const RANKS_SLUG = "pvp-ranks-honor-rank-points-seasons-journey-video";
const PODCAST_SLUG = "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";

const item: NewsItem = {
  slug: "pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina",
  date: "2026-12-15",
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
    "On 15 December 2026 Blizzard confirmed that WoW Forever PvP gear will be improved after the raid loot. Epic PvP armor goes to item level 68, with chests and legs at 70; Rank 14 weapons (High Warlord and Grand Marshal) go to item level 68, with more of their stats in Stamina. The changes are not confirmed as live yet: Blizzard expected to finish them probably the next day and will list them in its hotfix notes.",
    "Il 15 dicembre 2026 Blizzard ha confermato che dopo il bottino delle incursioni migliorerà anche l'equipaggiamento PvP di WoW Forever. Le armature PvP Epic passano a livello oggetto 68, con petto e gambe a 70; le armi di grado 14 (High Warlord e Grand Marshal) passano a 68, con più statistiche in Stamina. Le modifiche non risultano ancora attive: Blizzard contava di finirle probabilmente il giorno dopo e le confermerà nelle note degli hotfix.",
    "El 15 de diciembre de 2026 Blizzard confirmó que, tras el botín de las bandas, también mejorará el equipo JcJ de WoW Forever. Las armaduras JcJ épicas suben a nivel de objeto 68, con pecho y piernas a 70; las armas de rango 14 (High Warlord y Grand Marshal) suben a 68, con más estadísticas en Stamina. Los cambios aún no constan como activos: Blizzard esperaba terminarlos probablemente al día siguiente y los confirmará en las notas de correcciones.",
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
      { label: "When", text: "announced, to be confirmed in the next hotfix notes", anchor: "when" },
      { label: "Against raid gear", text: "many raid drops are now at 68 or 70, some at 72", anchor: "raid-gear" },
    ],
    it: [
      { label: "Armature Epic", text: "livello oggetto 68, petto e gambe 70", anchor: "cosa-cambia" },
      { label: "Armi di grado 14", text: "livello oggetto 68, statistiche spostate verso la Stamina", anchor: "cosa-cambia" },
      { label: "Quando", text: "annunciato, da confermare nelle prossime note degli hotfix", anchor: "quando" },
      { label: "Rispetto alle incursioni", text: "molti oggetti ora sono a 68 o 70, alcuni a 72", anchor: "incursioni" },
    ],
    es: [
      { label: "Armaduras épicas", text: "nivel de objeto 68, pecho y piernas 70", anchor: "que-cambia" },
      { label: "Armas de rango 14", text: "nivel de objeto 68, estadísticas hacia Stamina", anchor: "que-cambia" },
      { label: "Cuándo", text: "anunciado, por confirmar en las próximas notas", anchor: "cuando" },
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

The changes were **announced, not yet confirmed as live**, when we checked on the morning of 15 December in Europe. Blizzard expected to finish the work "probably tomorrow" and will confirm it in the next hotfix notes. No time was given.

## How it compares with raid gear {#raid-gear}

The raid items improved on 14 December started from item level 65. [According to Wowhead's list](${WH_ITEMS}), many are now at 68 or 70, and some reach 72. With the new values:

- **PvP armor** lines up with the middle of the raid range;
- **Rank 14 weapons**, at 68, stay just below raid weapons such as Deathbringer from Onyxia's Lair, now at 70.

Our reading: more Stamina makes those weapons better for surviving in PvP than for dealing damage in raids. It also fits what Kris Zierhut said in [podcast 10](/en/news/${PODCAST_SLUG}) about PvP fights ending too fast, although Blizzard does not draw that link in this post.

## What we do not know yet {#unknown}

- the new stats of each item;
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

Le modifiche erano **annunciate ma non ancora confermate come attive** quando abbiamo controllato, la mattina del 15 dicembre. Blizzard contava di finire il lavoro «probabilmente domani» e lo confermerà nelle prossime note degli hotfix. Non c'è un orario.

## Il confronto con le incursioni {#incursioni}

Gli oggetti delle incursioni migliorati il 14 dicembre partivano da livello oggetto 65. [Secondo l'elenco di Wowhead](${WH_ITEMS}), molti ora sono a 68 o 70 e alcuni arrivano a 72. Con i nuovi valori:

- le **armature PvP** si allineano alla fascia centrale delle incursioni;
- le **armi di grado 14**, a 68, restano appena sotto armi da incursione come Deathbringer di Onyxia's Lair, ora a 70.

Lettura nostra: con più Stamina quelle armi servono più a sopravvivere in PvP che a fare danni in incursione. Va nella direzione di quello che Kris Zierhut ha detto nel [podcast 10](/it/news/${PODCAST_SLUG}) sugli scontri PvP che finivano troppo in fretta, anche se in questo post Blizzard non fa il collegamento.

## Cosa non sappiamo ancora {#non-sappiamo}

- le nuove statistiche di ogni oggetto;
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

Los cambios estaban **anunciados, pero aún sin confirmar como activos**, cuando lo comprobamos la mañana del 15 de diciembre en Europa. Blizzard esperaba acabar el trabajo «probablemente mañana» y lo confirmará en las próximas notas de correcciones. No se da una hora.

## La comparación con las bandas {#bandas}

Los objetos de banda mejorados el 14 de diciembre partían de nivel de objeto 65. [Según la lista de Wowhead](${WH_ITEMS}), muchos están ahora a 68 o 70 y algunos llegan a 72. Con los nuevos valores:

- las **armaduras JcJ** se alinean con la franja central de las bandas;
- las **armas de rango 14**, a 68, quedan justo por debajo de armas de banda como Deathbringer de Onyxia's Lair, ahora a 70.

Nuestra lectura: con más Stamina esas armas sirven más para sobrevivir en JcJ que para hacer daño en banda. Encaja con lo que dijo Kris Zierhut en el [pódcast 10](/es/news/${PODCAST_SLUG}) sobre los combates JcJ que acababan demasiado rápido, aunque Blizzard no establece esa relación en este mensaje.

## Lo que aún no sabemos {#no-sabemos}

- las nuevas estadísticas de cada objeto;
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
        a: "It was not confirmed as live on the morning of 15 December 2026 in Europe. Blizzard expected to finish probably the next day and will confirm it in the hotfix notes.",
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
        a: "La mattina del 15 dicembre 2026 non era ancora confermato. Blizzard contava di finire probabilmente il giorno dopo e lo confermerà nelle note degli hotfix.",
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
        a: "La mañana del 15 de diciembre de 2026 aún no estaba confirmada. Blizzard esperaba terminar probablemente al día siguiente y lo confirmará en las notas de correcciones.",
      },
      {
        q: "¿Las armas de rango 14 igualan a las de banda en WoW Forever?",
        a: "Se acercarán: nivel de objeto 68 con más Stamina, mientras que algunas armas de banda como Deathbringer están ahora a 70, según Wowhead.",
      },
    ],
  },
};

export default item;
