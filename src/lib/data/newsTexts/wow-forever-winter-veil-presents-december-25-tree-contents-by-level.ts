import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Feast of Winter Veil in WoW: Forever e regali del 25/12/2026. Fonti, lette il 24/12/2026 mattina:
 * - Blizzard News 24315750 (15/12/2026), sezione "WoW: Forever Revels in the Wonders of Winter Veil": date, luoghi, missioni,
 *   venditori, regali sotto l'albero dal 25/12 (senza orario e senza contenuto);
 * - Wowhead, guida alla festa per Forever: contenuto dei pacchi, livelli e boss dei cappelli. È stata scritta il 13/12, prima
 *   dell'inizio dell'evento: attribuito a lei e segnalato come da confermare;
 * - wowhandbook.com: un sesto pacco ("A Winter Veil Gift") che Wowhead non elenca, quindi attribuito;
 * - hotfix del 17/12 (topic 2403040): cappelli diventati Cosmetic, già nella news di quel giorno.
 */
const BLIZZ = "https://worldofwarcraft.blizzard.com/en-us/news/24315750/the-festive-feast-of-winter-veil-fun-has-begun";
const WH = "https://www.wowhead.com/forever/guide/holidays/feast-of-winter-veil";
const HANDBOOK = "https://wowhandbook.com/holidays/winter-veil/";
const DEC17_SLUG = "hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40";

const item: NewsItem = {
  slug: "wow-forever-winter-veil-presents-december-25-tree-contents-by-level",
  date: "2026-12-24",
  source: "blizzard",
  topic: "news",
  url: BLIZZ,
  image: media.newsWinterVeil.src,
  imageAlt: media.newsWinterVeil.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever Winter Veil: presents open on 25 December, what is inside and the level you need",
    "WoW Forever, Winter Veil: i regali si aprono il 25 dicembre, cosa contengono e che livello serve",
    "WoW Forever, Winter Veil: los regalos se abren el 25 de diciembre, qué contienen y qué nivel piden",
  ),
  metaTitle: n(
    "WoW Forever Winter Veil: 25 December presents",
    "WoW Forever Winter Veil: i regali del 25/12",
    "WoW Forever Winter Veil: regalos del 25/12",
  ),
  summary: n(
    "In WoW Forever the Winter Veil presents can be opened from 25 December 2026, under the tree in Ironforge (Alliance) or Orgrimmar (Horde). The event ends on 2 January 2027. Wowhead lists five presents: two for everyone from level 1, one at level 10 with the Wand of Holiday Cheer, one at level 20 with a random companion pet and one at level 40 with the Mechanical Greench and a chance at a rare recipe.",
    "In WoW Forever i regali di Winter Veil si aprono dal 25 dicembre 2026, sotto l'albero di Ironforge (Alleanza) o di Orgrimmar (Orda). L'evento finisce il 2 gennaio 2027. Wowhead elenca cinque pacchi: due per tutti dal livello 1, uno al livello 10 con la Wand of Holiday Cheer, uno al livello 20 con una mascotte a caso e uno al livello 40 con il Mechanical Greench e la possibilità di una ricetta rara.",
    "En WoW Forever los regalos de Winter Veil se abren desde el 25 de diciembre de 2026, bajo el árbol de Ironforge (Alianza) o de Orgrimmar (Horda). El evento termina el 2 de enero de 2027. Wowhead enumera cinco paquetes: dos para todos desde el nivel 1, uno al nivel 10 con la Wand of Holiday Cheer, uno al nivel 20 con una mascota al azar y uno al nivel 40 con el Mechanical Greench y la posibilidad de una receta rara.",
  ),
  description: n(
    "Winter Veil in WoW Forever: presents open on 25 December 2026 in Ironforge and Orgrimmar. Contents and levels, pets, recipes, quests and winter hats.",
    "Winter Veil in WoW Forever: dal 25 dicembre 2026 i regali a Ironforge e Orgrimmar. Contenuto e livelli, mascotte, ricette, missioni e cappelli.",
    "Winter Veil en WoW Forever: desde el 25 de diciembre de 2026, regalos en Ironforge y Orgrimmar. Contenido y niveles, mascotas, recetas y gorros.",
  ),
  highlights: {
    en: [
      { label: "When", text: "presents from 25 December, event until 2 January", anchor: "when" },
      { label: "Where", text: "under the tree in Ironforge or Orgrimmar", anchor: "when" },
      { label: "Level 20", text: "one of four companion pets", anchor: "presents" },
      { label: "Level 40", text: "Mechanical Greench, Preserved Holly and a chance at a recipe", anchor: "presents" },
      { label: "Quests", text: "from level 10, with a random recipe from the Greench at 30", anchor: "quests" },
      { label: "Hats", text: "red and green, wearable by every class", anchor: "hats" },
    ],
    it: [
      { label: "Quando", text: "regali dal 25 dicembre, evento fino al 2 gennaio", anchor: "quando" },
      { label: "Dove", text: "sotto l'albero di Ironforge o di Orgrimmar", anchor: "quando" },
      { label: "Livello 20", text: "una mascotte su quattro", anchor: "regali" },
      { label: "Livello 40", text: "Mechanical Greench, Preserved Holly e forse una ricetta", anchor: "regali" },
      { label: "Missioni", text: "dal livello 10, con una ricetta a caso dal Greench al 30", anchor: "missioni" },
      { label: "Cappelli", text: "rosso e verde, per tutte le classi", anchor: "cappelli" },
    ],
    es: [
      { label: "Cuándo", text: "regalos desde el 25 de diciembre, evento hasta el 2 de enero", anchor: "cuando" },
      { label: "Dónde", text: "bajo el árbol de Ironforge o de Orgrimmar", anchor: "cuando" },
      { label: "Nivel 20", text: "una de cuatro mascotas", anchor: "regalos" },
      { label: "Nivel 40", text: "Mechanical Greench, Preserved Holly y quizá una receta", anchor: "regalos" },
      { label: "Misiones", text: "desde el nivel 10, con una receta al azar del Greench al 30", anchor: "misiones" },
      { label: "Gorros", text: "rojo y verde, para todas las clases", anchor: "gorros" },
    ],
  },
  body: n(
    `It is the first Feast of Winter Veil in World of Warcraft: Forever. The names of items, quests and characters stay in English, as in the game.

## When and where the presents open {#when}

[Blizzard](${BLIZZ}) dates the event in Forever from **15 December to 2 January** and puts the presents under the tree on **25 December**. It does not give a time of day.

- **Alliance**: Ironforge, in the Commons, next to Greatfather Winter.
- **Horde**: Orgrimmar, in the Valley of Strength, next to Great-father Winter.

There is no need to rush on the 25th: according to [Wowhead](${WH}) the presents stay there until the event ends. The last day is short, though, because it closes in the early hours of 2 January.

## What is inside, level by level {#presents}

Blizzard does not reveal the contents. This is the list in the [Wowhead guide](${WH}):

| Present | Level | Contents |
|---|---|---|
| Carefully Wrapped Present | 1 | Winter Veil Cookie |
| Gently Shaken Gift | 1 | Winter Veil Roast or Winter Veil Eggnog |
| Festive Gift | 10 | Wand of Holiday Cheer |
| Gaily Wrapped Present | 20 | one of four companion pets |
| Ticking Present | 40 | Mechanical Greench, 5 Preserved Holly and a chance at one of six recipes |

The four pets come from the Green Helper Box, Red Helper Box, Snowman Kit and Jingling Bell. They can be used all year, but summoning them takes a **Snowball**: buy a few from the Smokywood Pastures vendors before the event ends. Preserved Holly turns your mount into a reindeer.

The guide was written before the event began, so something may differ in the game. The fan site [WoW Handbook](${HANDBOOK}) also lists a sixth package, A Winter Veil Gift, new in Forever and available from level 1, without saying what it holds. We will update this article once the presents are open.

**Have a character at level 18 or 38?** You have until 1 January to reach 20 or 40 and open one more present.

## Quests to finish before 2 January {#quests}

[Blizzard's list](${BLIZZ}) starts in the two capitals. Each character can do each quest once per holiday.

| Level | Quest | Reward |
|---|---|---|
| 10 | Treats for Greatfather Winter | Smokywood Pastures Gift Pack |
| 10 | The Reason for the Season, then The Feast of Winter Veil | reputation and experience |
| 30 | Stolen Winter Veil Treats, You're a Mean One..., A Smokywood Pastures' Thank You! | Smokywood Pastures Special Gift |
| 40 | Metzen the Reindeer, then The Hero of the Day | Preserved Holly |

The level 30 chain is the one to do first. It sends you to the Alterac Mountains after the Abominable Greench, and per [Wowhead](${WH}) the Special Gift holds **one of six recipes at random**: Elixir of Frost Power, Edge of Winter, Winter's Might, Snowmaster 9000, Gloves of the Greatfather or Green Holiday Shirt. The kill counts for the whole party. The Hero of the Day also asks for 300 Cooking.

## Red and green hats for every class {#hats}

Since the [17 December hotfixes](/en/news/${DEC17_SLUG}) the Red Winter Hat and Green Winter Hat are Cosmetic instead of Cloth, so every class can wear them. According to [Wowhead](${WH}) they drop from these bosses:

- **Red Winter Hat**: Emperor Dagran Thaurissan (Blackrock Depths), War Master Voone (Lower Blackrock Spire), Cannon Master Willey (Stratholme).
- **Green Winter Hat**: Prince Tortheldrin (Dire Maul West), Darkmaster Gandling (Scholomance), Goraluk Anvilcrack (Upper Blackrock Spire).

This week the gold quest already takes you to Stratholme and Scholomance, so two of these bosses are close at hand.`,
    `È la prima Feast of Winter Veil di World of Warcraft: Forever. I nomi di oggetti, missioni e personaggi restano in inglese, come nel gioco.

## Quando e dove si aprono i regali {#quando}

[Blizzard](${BLIZZ}) indica per Forever le date **15 dicembre - 2 gennaio** e mette i regali sotto l'albero il **25 dicembre**. Non dà un orario.

- **Alleanza**: Ironforge, nei Commons, accanto a Greatfather Winter.
- **Orda**: Orgrimmar, nella Valley of Strength, accanto a Great-father Winter.

Non serve correre il 25: secondo [Wowhead](${WH}) i pacchi restano lì fino alla fine dell'evento. L'ultimo giorno però è corto, perché si chiude nelle prime ore del 2 gennaio.

## Cosa c'è dentro, livello per livello {#regali}

Blizzard non svela il contenuto. Questo è l'elenco della [guida di Wowhead](${WH}):

| Pacco | Livello | Contenuto |
|---|---|---|
| Carefully Wrapped Present | 1 | Winter Veil Cookie |
| Gently Shaken Gift | 1 | Winter Veil Roast o Winter Veil Eggnog |
| Festive Gift | 10 | Wand of Holiday Cheer |
| Gaily Wrapped Present | 20 | una mascotte su quattro |
| Ticking Present | 40 | Mechanical Greench, 5 Preserved Holly e la possibilità di una ricetta su sei |

Le quattro mascotte vengono da Green Helper Box, Red Helper Box, Snowman Kit e Jingling Bell. Si usano tutto l'anno, ma per evocarle serve una **Snowball**: compratene qualcuna dai venditori di Smokywood Pastures prima che l'evento finisca. La Preserved Holly trasforma la cavalcatura in una renna.

La guida è stata scritta prima dell'inizio dell'evento, quindi in gioco qualcosa può essere diverso. Il sito fan [WoW Handbook](${HANDBOOK}) elenca anche un sesto pacco, A Winter Veil Gift, nuovo in Forever e disponibile dal livello 1, senza dire cosa contiene. Aggiorneremo l'articolo quando i regali saranno aperti.

**Avete un personaggio al 18 o al 38?** C'è tempo fino al 1° gennaio per arrivare al 20 o al 40 e aprire un pacco in più.

## Le missioni da finire entro il 2 gennaio {#missioni}

L'[elenco di Blizzard](${BLIZZ}) parte dalle due capitali. Ogni personaggio può fare ogni missione una volta per festa.

| Livello | Missione | Ricompensa |
|---|---|---|
| 10 | Treats for Greatfather Winter | Smokywood Pastures Gift Pack |
| 10 | The Reason for the Season, poi The Feast of Winter Veil | reputazione ed esperienza |
| 30 | Stolen Winter Veil Treats, You're a Mean One..., A Smokywood Pastures' Thank You! | Smokywood Pastures Special Gift |
| 40 | Metzen the Reindeer, poi The Hero of the Day | Preserved Holly |

La serie da fare per prima è quella del livello 30. Porta nelle Alterac Mountains a caccia dell'Abominable Greench, e secondo [Wowhead](${WH}) lo Special Gift contiene **una ricetta a caso su sei**: Elixir of Frost Power, Edge of Winter, Winter's Might, Snowmaster 9000, Gloves of the Greatfather o Green Holiday Shirt. L'uccisione vale per tutto il gruppo. The Hero of the Day chiede anche Cooking a 300.

## Cappelli rosso e verde per tutte le classi {#cappelli}

Dagli [hotfix del 17 dicembre](/it/news/${DEC17_SLUG}) Red Winter Hat e Green Winter Hat sono Cosmetic e non più di stoffa, quindi li può indossare qualsiasi classe. Secondo [Wowhead](${WH}) li lasciano questi boss:

- **Red Winter Hat**: Emperor Dagran Thaurissan (Blackrock Depths), War Master Voone (Lower Blackrock Spire), Cannon Master Willey (Stratholme).
- **Green Winter Hat**: Prince Tortheldrin (Dire Maul West), Darkmaster Gandling (Scholomance), Goraluk Anvilcrack (Upper Blackrock Spire).

Questa settimana la missione per l'oro porta già a Stratholme e Scholomance: due di questi boss sono a portata di mano.`,
    `Es la primera Feast of Winter Veil de World of Warcraft: Forever. Los nombres de objetos, misiones y personajes se quedan en inglés, como en el juego.

## Cuándo y dónde se abren los regalos {#cuando}

[Blizzard](${BLIZZ}) fija para Forever las fechas **15 de diciembre - 2 de enero** y pone los regalos bajo el árbol el **25 de diciembre**. No da una hora.

- **Alianza**: Ironforge, en los Commons, junto a Greatfather Winter.
- **Horda**: Orgrimmar, en el Valley of Strength, junto a Great-father Winter.

No hace falta correr el día 25: según [Wowhead](${WH}) los paquetes siguen ahí hasta el final del evento. Eso sí, el último día es corto, porque se cierra en las primeras horas del 2 de enero.

## Qué hay dentro, nivel a nivel {#regalos}

Blizzard no desvela el contenido. Esta es la lista de la [guía de Wowhead](${WH}):

| Paquete | Nivel | Contenido |
|---|---|---|
| Carefully Wrapped Present | 1 | Winter Veil Cookie |
| Gently Shaken Gift | 1 | Winter Veil Roast o Winter Veil Eggnog |
| Festive Gift | 10 | Wand of Holiday Cheer |
| Gaily Wrapped Present | 20 | una de cuatro mascotas |
| Ticking Present | 40 | Mechanical Greench, 5 Preserved Holly y la posibilidad de una de seis recetas |

Las cuatro mascotas salen de Green Helper Box, Red Helper Box, Snowman Kit y Jingling Bell. Se usan todo el año, pero para invocarlas hace falta una **Snowball**: comprad algunas a los vendedores de Smokywood Pastures antes de que termine el evento. La Preserved Holly convierte la montura en un reno.

La guía se escribió antes de que empezara el evento, así que en el juego algo puede ser distinto. El sitio fan [WoW Handbook](${HANDBOOK}) enumera además un sexto paquete, A Winter Veil Gift, nuevo en Forever y disponible desde el nivel 1, sin decir qué contiene. Actualizaremos el artículo cuando los regalos estén abiertos.

**¿Tenéis un personaje al 18 o al 38?** Hay tiempo hasta el 1 de enero para llegar al 20 o al 40 y abrir un paquete más.

## Misiones que terminar antes del 2 de enero {#misiones}

La [lista de Blizzard](${BLIZZ}) empieza en las dos capitales. Cada personaje puede hacer cada misión una vez por fiesta.

| Nivel | Misión | Recompensa |
|---|---|---|
| 10 | Treats for Greatfather Winter | Smokywood Pastures Gift Pack |
| 10 | The Reason for the Season y luego The Feast of Winter Veil | reputación y experiencia |
| 30 | Stolen Winter Veil Treats, You're a Mean One..., A Smokywood Pastures' Thank You! | Smokywood Pastures Special Gift |
| 40 | Metzen the Reindeer y luego The Hero of the Day | Preserved Holly |

La cadena que conviene hacer primero es la del nivel 30. Lleva a las Alterac Mountains en busca del Abominable Greench y, según [Wowhead](${WH}), el Special Gift contiene **una de seis recetas al azar**: Elixir of Frost Power, Edge of Winter, Winter's Might, Snowmaster 9000, Gloves of the Greatfather o Green Holiday Shirt. La muerte cuenta para todo el grupo. The Hero of the Day pide además Cooking a 300.

## Gorros rojo y verde para todas las clases {#gorros}

Desde las [correcciones del 17 de diciembre](/es/news/${DEC17_SLUG}) Red Winter Hat y Green Winter Hat son Cosmetic y ya no de tela, así que los puede llevar cualquier clase. Según [Wowhead](${WH}) los sueltan estos jefes:

- **Red Winter Hat**: Emperor Dagran Thaurissan (Blackrock Depths), War Master Voone (Lower Blackrock Spire), Cannon Master Willey (Stratholme).
- **Green Winter Hat**: Prince Tortheldrin (Dire Maul West), Darkmaster Gandling (Scholomance), Goraluk Anvilcrack (Upper Blackrock Spire).

Esta semana la misión de oro ya lleva a Stratholme y Scholomance: dos de estos jefes quedan muy a mano.`,
  ),
  faq: {
    en: [
      {
        q: "When can you open Winter Veil presents in WoW Forever?",
        a: "From 25 December 2026, under the tree in Ironforge for the Alliance and in Orgrimmar for the Horde. Blizzard has not given a time of day. The event ends on 2 January 2027.",
      },
      {
        q: "What is in the Winter Veil presents in WoW Forever?",
        a: "According to Wowhead: food and drink from level 1, the Wand of Holiday Cheer at level 10, one of four companion pets at level 20, and the Mechanical Greench with 5 Preserved Holly and a chance at a recipe at level 40.",
      },
      {
        q: "What level do you need for the Winter Veil pet in WoW Forever?",
        a: "Level 20: the pet is in the Gaily Wrapped Present, which holds one of four at random. You need a Snowball to summon it.",
      },
      {
        q: "Where do the winter hats drop in WoW Forever?",
        a: "According to Wowhead, the Red Winter Hat drops in Blackrock Depths, Lower Blackrock Spire and Stratholme, the Green Winter Hat in Dire Maul West, Scholomance and Upper Blackrock Spire. Since 17 December 2026 every class can wear them.",
      },
    ],
    it: [
      {
        q: "Quando si aprono i regali di Winter Veil in WoW Forever?",
        a: "Dal 25 dicembre 2026, sotto l'albero di Ironforge per l'Alleanza e di Orgrimmar per l'Orda. Blizzard non ha indicato un orario. L'evento finisce il 2 gennaio 2027.",
      },
      {
        q: "Cosa contengono i regali di Winter Veil in WoW Forever?",
        a: "Secondo Wowhead: cibo e bevande dal livello 1, la Wand of Holiday Cheer al livello 10, una mascotte su quattro al livello 20 e, al livello 40, il Mechanical Greench con 5 Preserved Holly e la possibilità di una ricetta.",
      },
      {
        q: "Che livello serve per la mascotte di Winter Veil in WoW Forever?",
        a: "Il livello 20: la mascotte è nel Gaily Wrapped Present, che ne contiene una su quattro a caso. Per evocarla serve una Snowball.",
      },
      {
        q: "Dove si trovano i cappelli invernali in WoW Forever?",
        a: "Secondo Wowhead il Red Winter Hat cade a Blackrock Depths, Lower Blackrock Spire e Stratholme, il Green Winter Hat a Dire Maul West, Scholomance e Upper Blackrock Spire. Dal 17 dicembre 2026 li possono indossare tutte le classi.",
      },
    ],
    es: [
      {
        q: "¿Cuándo se abren los regalos de Winter Veil en WoW Forever?",
        a: "Desde el 25 de diciembre de 2026, bajo el árbol de Ironforge para la Alianza y de Orgrimmar para la Horda. Blizzard no ha dado una hora. El evento termina el 2 de enero de 2027.",
      },
      {
        q: "¿Qué contienen los regalos de Winter Veil en WoW Forever?",
        a: "Según Wowhead: comida y bebida desde el nivel 1, la Wand of Holiday Cheer al nivel 10, una de cuatro mascotas al nivel 20 y, al nivel 40, el Mechanical Greench con 5 Preserved Holly y la posibilidad de una receta.",
      },
      {
        q: "¿Qué nivel hace falta para la mascota de Winter Veil en WoW Forever?",
        a: "El nivel 20: la mascota está en el Gaily Wrapped Present, que contiene una de cuatro al azar. Para invocarla hace falta una Snowball.",
      },
      {
        q: "¿Dónde se consiguen los gorros de invierno en WoW Forever?",
        a: "Según Wowhead, el Red Winter Hat cae en Blackrock Depths, Lower Blackrock Spire y Stratholme, y el Green Winter Hat en Dire Maul West, Scholomance y Upper Blackrock Spire. Desde el 17 de diciembre de 2026 los puede llevar cualquier clase.",
      },
    ],
  },
};

export default item;
