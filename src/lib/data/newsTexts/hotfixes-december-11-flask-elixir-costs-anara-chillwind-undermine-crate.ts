import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix dell'11/12/2026. Fonti, lette il 12/12 mattina:
 * - "Adjustments to Consumables are Now Live - December 11" (topic US 2447585, Kaivax, 11/12 22:06 UTC): fiaschi, elisir,
 *   pozioni e Damaged Undermine Supply Crate;
 * - voce "December 11, 2026" dell'articolo Blizzard News 24315281 (= post 24 del thread 2403040, 12/12 01:07 UTC):
 *   le stesse cifre più Anara Chillwind, scudi dei gradi bassi, Enchanting e nemici davanti a Barrow Deeps;
 * - Wowhead 384201 (prezzo della cassa, prova su 21 casse) e 384199 (parole di Josh Greenfield su X): attribuiti.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/adjustments-to-consumables-are-now-live-december-11/2447585";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-11-2026";
const WH_CRATE = "https://www.wowhead.com/forever/news/undermine-supply-crates-now-drop-more-valuable-rewards-384201";
const WH_JOSH = "https://www.wowhead.com/forever/news/josh-greenfield-announces-significantly-reduction-to-consumable-cost-coming-in-384199";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const TUNING_SLUG = "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";

const item: NewsItem = {
  slug: "hotfixes-december-11-flask-elixir-costs-anara-chillwind-undermine-crate",
  date: "2026-12-11",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsHotfixesDec11.src,
  imageAlt: media.newsHotfixesDec11.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-hyjal-summit-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever hotfixes of 11 December: cheaper flasks, one-hour elixirs and a weaker Anara Chillwind",
    "Hotfix di WoW Forever dell'11 dicembre: fiaschi più economici, elisir da un'ora e Anara Chillwind più debole",
    "Correcciones de WoW Forever del 11 de diciembre: frascos más baratos, elixires de una hora y Anara más débil",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 11 December: cheaper flasks",
    "Hotfix WoW Forever 11 dicembre: fiaschi ed elisir",
    "Correcciones WoW Forever 11/12: frascos y elixires",
  ),
  summary: n(
    "With the hotfixes of 11 December 2026 Blizzard lowered the cost of raid consumables in WoW Forever: the four big flasks need 20 main herbs instead of 30, and the stat elixirs that lasted 30 minutes now last one hour. The Damaged Undermine Supply Crate gives more materials, Dark Rune and Death Lotus included. In Hyjal Summit Anara Chillwind loses 35% of the damage of three abilities. Everything is already live.",
    "Con gli hotfix dell'11 dicembre 2026 Blizzard ha abbassato il costo dei consumabili da incursione in WoW Forever: i quattro grandi fiaschi richiedono 20 erbe principali invece di 30 e gli elisir alle statistiche che duravano 30 minuti ora durano un'ora. La Damaged Undermine Supply Crate dà più materiali, compresi Dark Rune e Death Lotus. A Hyjal Summit Anara Chillwind perde il 35% dei danni di tre abilità. È tutto già attivo.",
    "Con las correcciones del 11 de diciembre de 2026 Blizzard abarató los consumibles de banda en WoW Forever: los cuatro grandes frascos piden 20 hierbas principales en vez de 30 y los elixires de estadísticas que duraban 30 minutos ahora duran una hora. La Damaged Undermine Supply Crate da más materiales, incluidos Dark Rune y Death Lotus. En Hyjal Summit, Anara Chillwind pierde un 35% del daño de tres habilidades. Todo está ya activo.",
  ),
  description: n(
    "WoW Forever hotfixes of 11 December 2026: new flask and elixir recipes, one-hour elixirs, Undermine Supply Crate, Anara Chillwind nerf and shields.",
    "Hotfix di WoW Forever dell'11/12/2026: nuove ricette di fiaschi ed elisir, durata di un'ora, Undermine Supply Crate, Anara Chillwind e scudi.",
    "Correcciones de WoW Forever del 11/12/2026: recetas de frascos y elixires, duración de una hora, Undermine Supply Crate, Anara Chillwind y escudos.",
  ),
  highlights: {
    en: [
      { label: "Flasks", text: "20 main herbs instead of 30, 6 of the second material instead of 10", anchor: "flasks" },
      { label: "Elixirs", text: "stat elixirs from 30 minutes to 1 hour", anchor: "elixirs" },
      { label: "Undermine crate", text: "more herbs, plus Dark Rune and Death Lotus", anchor: "undermine-crate" },
      { label: "Anara Chillwind", text: "Singularity, Starfall and Lunar Venting at -35%", anchor: "anara-chillwind" },
      { label: "Levelling", text: "stronger low-rank shields for Mages and Priests", anchor: "shields" },
    ],
    it: [
      { label: "Fiaschi", text: "20 erbe principali invece di 30, 6 del secondo materiale invece di 10", anchor: "fiaschi" },
      { label: "Elisir", text: "quelli alle statistiche passano da 30 minuti a 1 ora", anchor: "elisir" },
      { label: "Cassa di Undermine", text: "più erbe, con Dark Rune e Death Lotus", anchor: "cassa-undermine" },
      { label: "Anara Chillwind", text: "Singularity, Starfall e Lunar Venting a -35%", anchor: "anara-chillwind" },
      { label: "Livellamento", text: "scudi di grado basso più forti per Mago e Sacerdote", anchor: "scudi" },
    ],
    es: [
      { label: "Frascos", text: "20 hierbas principales en vez de 30, 6 del segundo material en vez de 10", anchor: "frascos" },
      { label: "Elixires", text: "los de estadísticas pasan de 30 minutos a 1 hora", anchor: "elixires" },
      { label: "Caja de Undermine", text: "más hierbas, con Dark Rune y Death Lotus", anchor: "caja-undermine" },
      { label: "Anara Chillwind", text: "Singularity, Starfall y Lunar Venting con -35%", anchor: "anara-chillwind" },
      { label: "Subir de nivel", text: "escudos de rango bajo más fuertes para Mago y Sacerdote", anchor: "escudos" },
    ],
  },
  body: n(
    `Two days after the raids opened, Blizzard looked at how much players spend to prepare for them and [changed the recipes](${POST}). The other fixes are in the [hotfix list of 11 December](${ARTICLE}). Names of items, spells and bosses stay in English, as in the game.

## Flasks: a third fewer herbs {#flasks}

| Flask | Main herb | Second material |
| --- | --- | --- |
| **Flask of the Titans** | 20 Gromsblood (was 30) | 6 Stonescale Oil (was 10) |
| **Flask of Distilled Wisdom** | 20 Dreamfoil (was 30) | 6 Icecap (was 10) |
| **Flask of Supreme Power** | 20 Dreamfoil (was 30) | 6 Mountain Silversage (was 10) |
| **Flask of Chromatic Resistance** | 20 Icecap (was 30) | 6 Mountain Silversage (was 10) |

The notes list only these two materials for each flask and say nothing about the rest of the recipe.

## Elixirs and potions: longer and cheaper {#elixirs}

All elixirs that raise a stat and lasted 30 minutes now last **1 hour**. Those that already lasted an hour, and the short utility ones, stay the same. **Winterfall Firewater** and **Distilled Firewater** go from 20 to 30 minutes.

| Recipe | Now requires |
| --- | --- |
| Greater Mageblood Elixir | 2 Blindweed (was 3), 1 Arthas' Tears (was 2) |
| Elixir of the Phalanx | 2 Sungrass (was 4) |
| Elixir of Ferocity, Elixir of the Grizzly | 2 Gromsblood (was 3) |
| Elixir of Cunning, Distilled Firewater | 1 Gromsblood (was 2) |
| Elixir of the Whale, Greater Arcane Elixir | 2 Dreamfoil (was 3) |
| Elixir of Sages, Elixir of the Owl | 3 Dreamfoil (was 4) and a Crystal Vial |
| Elixir of Shadow Power | 2 Ghost Mushroom (was 3) |
| Elixir of Nature Power | 3 Golden Sansam (was 4), 1 Sungrass (was 2) |
| Elixir of Wicked Regeneration | 1 Dreamfoil (was 2) |
| Elixir of Greater Spirit, Greater Cleric's Elixir | 2 Arthas' Tears (was 3) |
| Elixir of Greater Fortitude | 3 Sungrass (was 4) |
| Major Mana Potion | 2 Dreamfoil (was 3), 1 Icecap (was 2) |
| Superior Mana Potion | 1 Sungrass (was 2), 1 Blindweed (was 2) |
| Mighty Rage Potion | 2 Gromsblood (was 3) |
| Major Mender's Potion | 2 Dreamfoil (was 3) and a Crystal Vial |
| Major Frenzy Potion | 2 Plaguebloom (was 3) and a Crystal Vial |
| Major Spellblasting Potion | a Crystal Vial |

Where the table says Crystal Vial, the recipe used to need an Imbued Vial.

Do you need all of them? Not on every attempt, according to Josh Greenfield: in a post on X [reported by Wowhead](${WH_JOSH}) he suggests learning a boss with few consumables and using the full set when the kill is close.

## Damaged Undermine Supply Crate: richer rewards {#undermine-crate}

The crate gives **many more materials**, with the herbs most used in raids coming up more often, and a much higher chance of a rare one. **Dark Rune** and **Death Lotus** are new; Raw Winter Squid, Stonescale Eel, Devilsaur Leather and Huge Emerald are gone. [According to Wowhead](${WH_CRATE}) a crate costs 5 Tarnished Undermine Real, the currency earned by defeating a dungeon boss for the first time each day.

## Anara Chillwind: the Hyjal Summit boss is easier again {#anara-chillwind}

The boss had already lost 20% health [on 10 December](/en/news/${NERF_SLUG}). Now:

- **Singularity** and **Starfall**: damage -35%, and both can be resisted;
- **Starfall**: the first one arrives 2 seconds later;
- **Lunar Venting**: damage -35%;
- **Lunar Mark**: on 5 players instead of 6, damage -4%, cooldown 7 seconds longer;
- **Lunar Fire**: the only change upwards, with a cooldown 2 seconds shorter.

Two enemies that appeared right outside the **Barrow Deeps** entrance in Winterspring are gone.

## Stronger shields while levelling {#shields}

Blizzard raised the lower ranks to match the higher health of characters; the highest rank does not change, so nothing moves at level 60.

| Spell | Increase by rank |
| --- | --- |
| **Ice Barrier** (Mage) | ranks 1-2 +20%, rank 3 +10% |
| **Mana Shield** (Mage) | ranks 1-4 +20%, rank 5 +8% |
| **Fire Ward**, **Frost Ward** (Mage) | ranks 1-3 +30%, rank 4 +15% |
| **Power Word: Shield** (Priest) | ranks 1-6 +30%, rank 7 +20%, rank 8 +15%, rank 9 +7% |
| **Drain Life** (Warlock) | ranks 1-4 +20%, rank 5 +9% |

Finally, **disenchanting crafted raid items** no longer gives a Malleable Essence of Nature. The next changes to classes are planned for [15 December](/en/news/${TUNING_SLUG}). For the boss fights, see the [Hyjal Summit guide](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Due giorni dopo l'apertura delle incursioni Blizzard ha guardato quanto si spende per prepararle e ha [cambiato le ricette](${POST}). Le altre correzioni sono nella [lista degli hotfix dell'11 dicembre](${ARTICLE}). I nomi di oggetti, abilità e boss restano in inglese, come nel gioco.

## Fiaschi: un terzo di erbe in meno {#fiaschi}

| Fiasco | Erba principale | Secondo materiale |
| --- | --- | --- |
| **Flask of the Titans** | 20 Gromsblood (erano 30) | 6 Stonescale Oil (erano 10) |
| **Flask of Distilled Wisdom** | 20 Dreamfoil (erano 30) | 6 Icecap (erano 10) |
| **Flask of Supreme Power** | 20 Dreamfoil (erano 30) | 6 Mountain Silversage (erano 10) |
| **Flask of Chromatic Resistance** | 20 Icecap (erano 30) | 6 Mountain Silversage (erano 10) |

Le note citano solo questi due materiali per fiasco e non dicono niente del resto della ricetta.

## Elisir e pozioni: durano di più e costano meno {#elisir}

Tutti gli elisir che aumentano una statistica e duravano 30 minuti ora durano **1 ora**. Restano uguali quelli che duravano già un'ora e quelli brevi di utilità. **Winterfall Firewater** e **Distilled Firewater** passano da 20 a 30 minuti.

| Ricetta | Ora richiede |
| --- | --- |
| Greater Mageblood Elixir | 2 Blindweed (erano 3), 1 Arthas' Tears (erano 2) |
| Elixir of the Phalanx | 2 Sungrass (erano 4) |
| Elixir of Ferocity, Elixir of the Grizzly | 2 Gromsblood (erano 3) |
| Elixir of Cunning, Distilled Firewater | 1 Gromsblood (erano 2) |
| Elixir of the Whale, Greater Arcane Elixir | 2 Dreamfoil (erano 3) |
| Elixir of Sages, Elixir of the Owl | 3 Dreamfoil (erano 4) e una Crystal Vial |
| Elixir of Shadow Power | 2 Ghost Mushroom (erano 3) |
| Elixir of Nature Power | 3 Golden Sansam (erano 4), 1 Sungrass (erano 2) |
| Elixir of Wicked Regeneration | 1 Dreamfoil (erano 2) |
| Elixir of Greater Spirit, Greater Cleric's Elixir | 2 Arthas' Tears (erano 3) |
| Elixir of Greater Fortitude | 3 Sungrass (erano 4) |
| Major Mana Potion | 2 Dreamfoil (erano 3), 1 Icecap (erano 2) |
| Superior Mana Potion | 1 Sungrass (erano 2), 1 Blindweed (erano 2) |
| Mighty Rage Potion | 2 Gromsblood (erano 3) |
| Major Mender's Potion | 2 Dreamfoil (erano 3) e una Crystal Vial |
| Major Frenzy Potion | 2 Plaguebloom (erano 3) e una Crystal Vial |
| Major Spellblasting Potion | una Crystal Vial |

Dove la tabella dice Crystal Vial, prima serviva una Imbued Vial.

Servono tutti? Non a ogni tentativo, secondo Josh Greenfield: in un post su X [riportato da Wowhead](${WH_JOSH}) consiglia di imparare un boss con pochi consumabili e di usare la serie completa quando la vittoria è vicina.

## Damaged Undermine Supply Crate: contenuto più ricco {#cassa-undermine}

La cassa dà **molti più materiali**, con più spesso le erbe richieste dalle incursioni, e una probabilità molto più alta di trovarne uno raro. **Dark Rune** e **Death Lotus** sono nuovi; spariscono Raw Winter Squid, Stonescale Eel, Devilsaur Leather e Huge Emerald. [Secondo Wowhead](${WH_CRATE}) una cassa costa 5 Tarnished Undermine Real, la valuta che si ottiene battendo un boss dei dungeon per la prima volta ogni giorno.

## Anara Chillwind: il boss di Hyjal Summit è ancora più facile {#anara-chillwind}

Aveva già perso il 20% della vita [il 10 dicembre](/it/news/${NERF_SLUG}). Adesso:

- **Singularity** e **Starfall**: danni -35%, e si può resistere a entrambe;
- **Starfall**: la prima arriva 2 secondi più tardi;
- **Lunar Venting**: danni -35%;
- **Lunar Mark**: su 5 giocatori invece di 6, danni -4%, ricarica più lunga di 7 secondi;
- **Lunar Fire**: l'unica modifica a favore del boss, con 2 secondi di ricarica in meno.

Sono spariti i due nemici che comparivano proprio davanti all'ingresso di **Barrow Deeps**, a Winterspring.

## Scudi più forti mentre si sale di livello {#scudi}

Blizzard ha alzato i gradi bassi per adeguarli alla vita più alta dei personaggi; il grado massimo non cambia, quindi al livello 60 resta tutto com'era.

| Abilità | Aumento per grado |
| --- | --- |
| **Ice Barrier** (Mago) | gradi 1-2 +20%, grado 3 +10% |
| **Mana Shield** (Mago) | gradi 1-4 +20%, grado 5 +8% |
| **Fire Ward**, **Frost Ward** (Mago) | gradi 1-3 +30%, grado 4 +15% |
| **Power Word: Shield** (Sacerdote) | gradi 1-6 +30%, grado 7 +20%, grado 8 +15%, grado 9 +7% |
| **Drain Life** (Stregone) | gradi 1-4 +20%, grado 5 +9% |

Infine, **disincantare gli oggetti da incursione creati con le professioni** non dà più una Malleable Essence of Nature. Le prossime modifiche alle classi sono previste per il [15 dicembre](/it/news/${TUNING_SLUG}). Per i combattimenti c'è la [guida a Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Dos días después de abrir las bandas, Blizzard miró cuánto gastan los jugadores para prepararlas y [cambió las recetas](${POST}). Las demás correcciones están en la [lista del 11 de diciembre](${ARTICLE}). Los nombres de objetos, hechizos y jefes se quedan en inglés.

## Frascos: un tercio menos de hierbas {#frascos}

| Frasco | Hierba principal | Segundo material |
| --- | --- | --- |
| **Flask of the Titans** | 20 Gromsblood (antes 30) | 6 Stonescale Oil (antes 10) |
| **Flask of Distilled Wisdom** | 20 Dreamfoil (antes 30) | 6 Icecap (antes 10) |
| **Flask of Supreme Power** | 20 Dreamfoil (antes 30) | 6 Mountain Silversage (antes 10) |
| **Flask of Chromatic Resistance** | 20 Icecap (antes 30) | 6 Mountain Silversage (antes 10) |

Las notas solo citan estos dos materiales por frasco y no dicen nada del resto de la receta.

## Elixires y pociones: duran más y cuestan menos {#elixires}

Todos los elixires que suben una estadística y duraban 30 minutos ahora duran **1 hora**. Siguen igual los que ya duraban una hora y los cortos de utilidad. **Winterfall Firewater** y **Distilled Firewater** pasan de 20 a 30 minutos.

| Receta | Ahora pide |
| --- | --- |
| Greater Mageblood Elixir | 2 Blindweed (antes 3), 1 Arthas' Tears (antes 2) |
| Elixir of the Phalanx | 2 Sungrass (antes 4) |
| Elixir of Ferocity, Elixir of the Grizzly | 2 Gromsblood (antes 3) |
| Elixir of Cunning, Distilled Firewater | 1 Gromsblood (antes 2) |
| Elixir of the Whale, Greater Arcane Elixir | 2 Dreamfoil (antes 3) |
| Elixir of Sages, Elixir of the Owl | 3 Dreamfoil (antes 4) y un Crystal Vial |
| Elixir of Shadow Power | 2 Ghost Mushroom (antes 3) |
| Elixir of Nature Power | 3 Golden Sansam (antes 4), 1 Sungrass (antes 2) |
| Elixir of Wicked Regeneration | 1 Dreamfoil (antes 2) |
| Elixir of Greater Spirit, Greater Cleric's Elixir | 2 Arthas' Tears (antes 3) |
| Elixir of Greater Fortitude | 3 Sungrass (antes 4) |
| Major Mana Potion | 2 Dreamfoil (antes 3), 1 Icecap (antes 2) |
| Superior Mana Potion | 1 Sungrass (antes 2), 1 Blindweed (antes 2) |
| Mighty Rage Potion | 2 Gromsblood (antes 3) |
| Major Mender's Potion | 2 Dreamfoil (antes 3) y un Crystal Vial |
| Major Frenzy Potion | 2 Plaguebloom (antes 3) y un Crystal Vial |
| Major Spellblasting Potion | un Crystal Vial |

Donde la tabla dice Crystal Vial, antes hacía falta un Imbued Vial.

¿Hacen falta todos? No en cada intento, según Josh Greenfield: en un mensaje en X [recogido por Wowhead](${WH_JOSH}) aconseja aprender un jefe con pocos consumibles y usar el conjunto completo cuando la victoria está cerca.

## Damaged Undermine Supply Crate: mejor contenido {#caja-undermine}

La caja da **muchos más materiales**, con más presencia de las hierbas que piden las bandas, y una probabilidad mucho mayor de uno raro. **Dark Rune** y **Death Lotus** son nuevos; desaparecen Raw Winter Squid, Stonescale Eel, Devilsaur Leather y Huge Emerald. [Según Wowhead](${WH_CRATE}), una caja cuesta 5 Tarnished Undermine Real, la moneda que se gana al derrotar a un jefe de mazmorra por primera vez cada día.

## Anara Chillwind: el jefe de Hyjal Summit es aún más fácil {#anara-chillwind}

Ya había perdido un 20% de salud [el 10 de diciembre](/es/news/${NERF_SLUG}). Ahora:

- **Singularity** y **Starfall**: daño -35%, y ambas se pueden resistir;
- **Starfall**: la primera llega 2 segundos más tarde;
- **Lunar Venting**: daño -35%;
- **Lunar Mark**: sobre 5 jugadores en vez de 6, daño -4%, reutilización 7 segundos más larga;
- **Lunar Fire**: el único cambio a favor del jefe, con 2 segundos menos de reutilización.

Han desaparecido los dos enemigos que salían justo delante de la entrada de **Barrow Deeps**, en Winterspring.

## Escudos más fuertes al subir de nivel {#escudos}

Blizzard ha subido los rangos bajos para ajustarlos a la mayor salud de los personajes; el rango máximo no cambia, así que a nivel 60 todo sigue igual.

| Hechizo | Aumento por rango |
| --- | --- |
| **Ice Barrier** (Mago) | rangos 1-2 +20%, rango 3 +10% |
| **Mana Shield** (Mago) | rangos 1-4 +20%, rango 5 +8% |
| **Fire Ward**, **Frost Ward** (Mago) | rangos 1-3 +30%, rango 4 +15% |
| **Power Word: Shield** (Sacerdote) | rangos 1-6 +30%, rango 7 +20%, rango 8 +15%, rango 9 +7% |
| **Drain Life** (Brujo) | rangos 1-4 +20%, rango 5 +9% |

Por último, **desencantar objetos de banda fabricados** ya no da una Malleable Essence of Nature. Los próximos cambios de clases están previstos para el [15 de diciembre](/es/news/${TUNING_SLUG}). Para los combates tienes la [guía de Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "How many herbs does a flask need in WoW Forever now?",
        a: "Since 11 December 2026 Flask of the Titans, Distilled Wisdom, Supreme Power and Chromatic Resistance need 20 of their main herb instead of 30, and 6 of the second material instead of 10.",
      },
      {
        q: "How long do elixirs last in WoW Forever?",
        a: "Elixirs that raise a stat now last one hour: those that lasted 30 minutes were doubled on 11 December 2026. Winterfall Firewater and Distilled Firewater last 30 minutes.",
      },
      {
        q: "What is in the Damaged Undermine Supply Crate?",
        a: "Crafting materials, above all herbs used in raids, with a higher chance of a rare one. Dark Rune and Death Lotus were added on 11 December 2026.",
      },
    ],
    it: [
      {
        q: "Quante erbe servono ora per un fiasco in WoW Forever?",
        a: "Dall'11 dicembre 2026 Flask of the Titans, Distilled Wisdom, Supreme Power e Chromatic Resistance richiedono 20 erbe principali invece di 30 e 6 unità del secondo materiale invece di 10.",
      },
      {
        q: "Quanto durano gli elisir in WoW Forever?",
        a: "Gli elisir che aumentano una statistica durano un'ora: quelli da 30 minuti sono stati raddoppiati l'11 dicembre 2026. Winterfall Firewater e Distilled Firewater durano 30 minuti.",
      },
      {
        q: "Cosa contiene la Damaged Undermine Supply Crate?",
        a: "Materiali per le professioni, soprattutto erbe usate nelle incursioni, con una probabilità più alta di trovarne uno raro. Dall'11 dicembre 2026 ci sono anche Dark Rune e Death Lotus.",
      },
    ],
    es: [
      {
        q: "¿Cuántas hierbas pide ahora un frasco en WoW Forever?",
        a: "Desde el 11 de diciembre de 2026, Flask of the Titans, Distilled Wisdom, Supreme Power y Chromatic Resistance piden 20 hierbas principales en vez de 30 y 6 unidades del segundo material en vez de 10.",
      },
      {
        q: "¿Cuánto duran los elixires en WoW Forever?",
        a: "Los elixires que suben una estadística duran una hora: los de 30 minutos se duplicaron el 11 de diciembre de 2026. Winterfall Firewater y Distilled Firewater duran 30 minutos.",
      },
      {
        q: "¿Qué contiene la Damaged Undermine Supply Crate?",
        a: "Materiales de profesiones, sobre todo hierbas de banda, con más probabilidad de uno raro. Desde el 11 de diciembre de 2026 incluye también Dark Rune y Death Lotus.",
      },
    ],
  },
};

export default item;
