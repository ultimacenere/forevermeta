import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Incursioni più facili e hotfix del 10/12/2026. Fonti, lette l'11/12 mattina:
 * - post di Kaivax "WoW Forever Raid Adjustments – December 10" (topic US 2446356, 10/12 23:20 UTC, modificato alle 23:29):
 *   cifre, obiettivo e problema noto della missione "The Wild King Must Die";
 * - voce "December 10, 2026" dell'articolo Blizzard News 24315281: cifre complete e gli altri hotfix;
 * - Wowhead (Squishei, 10/12) 384181: parole di Josh "Aggrend" Greenfield sui social, prima delle modifiche. Il post
 *   originale non è stato aperto da noi: attribuito a Wowhead. 384192: il trucco del reset di Drakkisath.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-december-10/2446356";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-10-2026";
const WH_AGGREND = "https://www.wowhead.com/forever/news/josh-aggrend-greenfield-responds-to-wow-forevers-raid-difficulty-384181";
const WH_DRAKK = "https://www.wowhead.com/forever/news/reset-cheese-fixed-on-drakkisath-in-ubrs-wow-forever-hotfixes-for-december-10th-384192";
const RAIDS_LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";
const DEC15_SLUG = "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
const DEC16_SLUG = "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";
const DEC9_SLUG = "hotfixes-december-9-world-buffs-all-capital-cities-darkmoon-decks";

const item: NewsItem = {
  slug: "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10",
  date: "2026-12-10",
  updated: "2026-12-16",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsRaidNerfs.src,
  imageAlt: media.newsRaidNerfs.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raid nerfs: 25% less melee damage in Barrow Deeps and Hyjal Summit, bosses with less health",
    "Incursioni di WoW Forever più facili: 25% di danni in meno a Barrow Deeps e Hyjal Summit, boss con meno vita",
    "Bandas de WoW Forever más fáciles: 25% menos de daño en Barrow Deeps y Hyjal Summit, jefes con menos salud",
  ),
  metaTitle: n(
    "WoW Forever raid nerfs: Barrow Deeps and Hyjal Summit",
    "Nerf incursioni WoW Forever: Barrow Deeps e Hyjal",
    "Nerf de bandas WoW Forever: Barrow Deeps y Hyjal",
  ),
  summary: n(
    "One day after opening the first WoW Forever raids, on 10 December 2026 Blizzard made Barrow Deeps and Hyjal Summit easier: all enemies deal 25% less melee damage, and several bosses, including Chillhowl, Elder Tangleclaw, Bandalar and Anara Chillwind, lose 20% of their health. Blizzard says many early bosses hit too hard or had too much health. The changes are live; Onyxia's Lair is not on the list.",
    "Un giorno dopo l'apertura delle prime incursioni di WoW Forever, il 10 dicembre 2026 Blizzard ha reso più facili Barrow Deeps e Hyjal Summit: tutti i nemici fanno il 25% di danni in mischia in meno e vari boss, tra cui Chillhowl, Elder Tangleclaw, Bandalar e Anara Chillwind, perdono il 20% della vita. Secondo Blizzard molti dei primi boss facevano troppi danni o avevano troppa vita. Le modifiche sono già attive; Onyxia's Lair non è nella lista.",
    "Un día después de abrir las primeras bandas de WoW Forever, el 10 de diciembre de 2026 Blizzard hizo más fáciles Barrow Deeps y Hyjal Summit: todos los enemigos hacen un 25% menos de daño cuerpo a cuerpo y varios jefes, como Chillhowl, Elder Tangleclaw, Bandalar y Anara Chillwind, pierden un 20% de salud. Según Blizzard, muchos de los primeros jefes pegaban demasiado o tenían demasiada salud. Los cambios ya están activos; Onyxia's Lair no está en la lista.",
  ),
  description: n(
    "WoW Forever raid nerfs of 10 December 2026: 25% less melee damage in Barrow Deeps and Hyjal Summit, boss changes one by one and the other hotfixes.",
    "Nerf alle incursioni di WoW Forever del 10/12/2026: 25% di danni in meno a Barrow Deeps e Hyjal Summit, i boss uno per uno e gli altri hotfix.",
    "Nerf de las bandas de WoW Forever del 10/12/2026: 25% menos de daño en Barrow Deeps y Hyjal Summit, los jefes uno a uno y otras correcciones.",
  ),
  highlights: {
    en: [
      { label: "All enemies", text: "25% less melee damage in both raids", anchor: "why" },
      { label: "Barrow Deeps", text: "Chillhowl, Elder Tangleclaw and Well of Sorrow at -20% health", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Bandalar, Ancient of Decay and Anara Chillwind at -20% health", anchor: "hyjal-summit" },
      { label: "Known issue", text: "\"The Wild King Must Die\" gave no reward, fixed on 15 December", anchor: "known-issue" },
      { label: "Other hotfixes", text: "Hunter traps, Drakkisath, 180 honor per flag in Warsong Gulch", anchor: "other-hotfixes" },
    ],
    it: [
      { label: "Tutti i nemici", text: "25% di danni in mischia in meno in entrambe", anchor: "perche" },
      { label: "Barrow Deeps", text: "Chillhowl, Elder Tangleclaw e Well of Sorrow a -20% di vita", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Bandalar, Ancient of Decay e Anara Chillwind a -20% di vita", anchor: "hyjal-summit" },
      { label: "Problema noto", text: "«The Wild King Must Die» senza ricompense, corretto il 15 dicembre", anchor: "problema-noto" },
      { label: "Altri hotfix", text: "trappole del Cacciatore, Drakkisath, 180 onore a bandiera a Warsong Gulch", anchor: "altri-hotfix" },
    ],
    es: [
      { label: "Todos los enemigos", text: "25% menos de daño cuerpo a cuerpo en ambas", anchor: "por-que" },
      { label: "Barrow Deeps", text: "Chillhowl, Elder Tangleclaw y Well of Sorrow con -20% de salud", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Bandalar, Ancient of Decay y Anara Chillwind con -20% de salud", anchor: "hyjal-summit" },
      { label: "Problema conocido", text: "«The Wild King Must Die» sin recompensas, corregido el 15 de diciembre", anchor: "problema-conocido" },
      { label: "Otras correcciones", text: "trampas de Cazador, Drakkisath, 180 de honor por bandera en Warsong Gulch", anchor: "otras-correcciones" },
    ],
  },
  body: n(
    `The raids [opened on 9 December](/en/news/${RAIDS_LIVE_SLUG}); about 24 hours later Blizzard announced [a round of raid adjustments](${POST}), already live. The figures below come from that post and from the [hotfix list of 10 December](${ARTICLE}). Boss, spell and quest names stay in English, as in the game.

## Why Blizzard made the raids easier {#why}

In both raids **all enemies deal 25% less melee damage**. Blizzard wants any group that does well in level 60 dungeons such as Upper Blackrock Spire, Stratholme, Scholomance and Shaper's Terrace to make real progress on its first visit. Its conclusion: many early bosses did too much damage or had too much health, and healing needs were too high. The last bosses should stay a goal to work for.

Before the changes, Josh "Aggrend" Greenfield had written on social media, as [reported by Wowhead](${WH_AGGREND}), that the raids were harder than the team expected. He explained that at launch Blizzard prefers to err on the hard side, because it is safer to ease a boss later, and that the raids were kept off the test realm for the sake of surprise.

## Barrow Deeps: what changes {#barrow-deeps}

| Boss | Change |
| --- | --- |
| **Chillhowl** | health -20%, Blizzard damage -10%; Stalagmite Upheaval no longer hits twice |
| **Khalith the Dreadspinner** | Khalith and Broodweaver Arrax health -10%; first hit of Ruinous Blight -10% |
| **Amethrax** | Geode Pulse damage -10% |
| **Elder Tangleclaw** | health of the boss, the four totems and Crushing Waters -20% |
| **Well of Sorrow** | health -20%, Corrupted Tears health -20%, Power Overwhelming -20% per stack |

Among the normal enemies, the **Deepscar Brute** loses the most: War Stomp -30%, Cleave -40% on 3 targets instead of 5, Execute -30%. Deepfrost Webspinner (Poison Spray -12%), Deepscar Wendigo (Frost Breath -10%) and Deepscar Hunter (Rend Flesh -10%) are weaker, and the Deepfrost Matriarch's poison ticks less often.

## Hyjal Summit: what changes {#hyjal-summit}

| Boss | Change |
| --- | --- |
| **Bandalar** | health -20%, treants' health -20%, Thorns damage -15% |
| **Time-Lost Battalion** | Chaotic Attack and Phasic Rend -10% |
| **Old Gloomlurker** | Mist-Forgotten Horrors health -25%, Gruesome Wail -10% |
| **Elder Minderel** | Minderel and Ala'ro health -10%, Moonfire -10% |
| **Ancient of Decay** | health -20%, Mycosis -20% |
| **Gharalis** | Boiling Scream -10% on impact, -20% over time |
| **Anara Chillwind** | health -20%, Lunar Cascade -20%, Singularity -20% over time; Starfall lands 0.5 seconds later and shows where |
| **The Wild King** | Dreamfall -10%; fixed a bug that stopped Dreamfall or Convoke the Spirits |

**Snow Giants**: Frostbolt Volley hits 10 players instead of 15 and is cast less often, but does 20% more damage; Frost Nova does half the damage. **Onyxia's Lair** is not mentioned.

## Known issue: "The Wild King Must Die" {#known-issue}

**Update of 16 December 2026.** The quest for completing Hyjal Summit, **"The Wild King Must Die"**, gave no rewards at first. It has worked since the [hotfixes of 15 December](/en/news/${DEC15_SLUG}): anyone who completed it earlier can collect the reward from Rix Xizzix, the Lost and Found vendor in Booty Bay. [More raid nerfs](/en/news/${DEC16_SLUG}) start on 16 December.

## The other hotfixes of 10 December {#other-hotfixes}

- **Hunter**: Explosive Trap hits consistently and triggers Entrapment; Explosive Trap and Frost Trap from several Hunters can affect the same target.
- **Blackrock Spire**: the Chromatic Elite Guards now respawn with General Drakkisath, which [according to Wowhead](${WH_DRAKK}) ends a reset trick; Rend Blackhand, Pyroguard Emberseer and Lord Valthalak count as Elite.
- **Ruins of Lordaeron**: Ghoul Plague is weaker.
- **Warsong Gulch**: capturing the flag gives **180 honor** instead of 80.
- **Enemies**: the Ashen Acolyte of Felblood Scar no longer casts Shadow Bolt non-stop from range; in the Riverglades the Murloc Tideskimmer's potion heals less and takes 1.5 seconds to drink.
- **Items and quests**: the Draconic Infused Emblem is unique-equipped; fixes to "Suntara Stones" in Searing Gorge.

The previous changes are in our article on the [hotfixes of 9 December](/en/news/${DEC9_SLUG}); for the road to the raids, see the [level 60 guide](/en/guides/wow-forever-level-60-endgame). Boss tactics: [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide), [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide) and [Onyxia's Lair](/en/guides/wow-forever-onyxia-lair-guide).`,
    `Le incursioni [hanno aperto il 9 dicembre](/it/news/${RAIDS_LIVE_SLUG}); circa 24 ore dopo Blizzard ha annunciato [una serie di ritocchi](${POST}), già attivi. Le cifre qui sotto vengono da quel post e dalla [lista degli hotfix del 10 dicembre](${ARTICLE}). I nomi di boss, abilità e missioni restano in inglese, come nel gioco.

## Perché Blizzard ha reso più facili le incursioni {#perche}

In entrambe le incursioni **tutti i nemici fanno il 25% di danni in mischia in meno**. Blizzard vuole che un gruppo a suo agio nei dungeon di livello 60, come Upper Blackrock Spire, Stratholme, Scholomance e Shaper's Terrace, faccia progressi veri già alla prima visita. La conclusione: molti dei primi boss facevano troppi danni o avevano troppa vita, e servivano troppe cure. Gli ultimi boss devono restare un traguardo da conquistare.

Prima delle modifiche Josh "Aggrend" Greenfield aveva scritto sui social, come [riporta Wowhead](${WH_AGGREND}), che le incursioni erano più difficili di quanto il team si aspettasse. Al lancio, spiega, Blizzard preferisce sbagliare per eccesso, perché è più sicuro indebolire un boss dopo, e ha tenuto le incursioni fuori dal reame di prova per non rovinare la sorpresa.

## Barrow Deeps: cosa cambia {#barrow-deeps}

| Boss | Modifica |
| --- | --- |
| **Chillhowl** | vita -20%, danni di Blizzard -10%; Stalagmite Upheaval non colpisce più due volte |
| **Khalith the Dreadspinner** | vita di Khalith e di Broodweaver Arrax -10%; primo colpo di Ruinous Blight -10% |
| **Amethrax** | danni di Geode Pulse -10% |
| **Elder Tangleclaw** | vita del boss, dei quattro totem e di Crushing Waters -20% |
| **Well of Sorrow** | vita -20%, vita dei Corrupted Tears -20%, Power Overwhelming -20% per accumulo |

Tra i nemici normali il **Deepscar Brute** perde più di tutti: War Stomp -30%, Cleave -40% e su 3 bersagli invece di 5, Execute -30%. Sono più deboli anche Deepfrost Webspinner (Poison Spray -12%), Deepscar Wendigo (Frost Breath -10%) e Deepscar Hunter (Rend Flesh -10%), e il veleno della Deepfrost Matriarch fa danni meno spesso.

## Hyjal Summit: cosa cambia {#hyjal-summit}

| Boss | Modifica |
| --- | --- |
| **Bandalar** | vita -20%, vita dei treant -20%, danni di Thorns -15% |
| **Time-Lost Battalion** | Chaotic Attack e Phasic Rend -10% |
| **Old Gloomlurker** | vita dei Mist-Forgotten Horrors -25%, Gruesome Wail -10% |
| **Elder Minderel** | vita di Minderel e di Ala'ro -10%, Moonfire -10% |
| **Ancient of Decay** | vita -20%, Mycosis -20% |
| **Gharalis** | Boiling Scream -10% all'impatto e -20% nel tempo |
| **Anara Chillwind** | vita -20%, Lunar Cascade -20%, Singularity -20% nel tempo; Starfall arriva 0,5 secondi dopo e mostra dove cade |
| **The Wild King** | Dreamfall -10%; corretto il bug che bloccava Dreamfall o Convoke the Spirits |

**Snow Giant**: Frostbolt Volley colpisce 10 giocatori invece di 15 ed è lanciata meno spesso, ma fa il 20% di danni in più; Frost Nova fa metà dei danni. **Onyxia's Lair** non è citata.

## Problema noto: «The Wild King Must Die» {#problema-noto}

**Aggiornamento del 16 dicembre 2026.** La missione per chi completa Hyjal Summit, **"The Wild King Must Die"**, all'inizio non dava ricompense. Funziona dagli [hotfix del 15 dicembre](/it/news/${DEC15_SLUG}): chi l'aveva completata prima ritira la ricompensa da Rix Xizzix, il venditore Lost and Found di Booty Bay. Dal 16 dicembre arrivano [altre riduzioni alle incursioni](/it/news/${DEC16_SLUG}).

## Gli altri hotfix del 10 dicembre {#altri-hotfix}

- **Cacciatore**: Explosive Trap colpisce sempre e attiva Entrapment; Explosive Trap e Frost Trap di più Cacciatori possono agire sullo stesso bersaglio.
- **Blackrock Spire**: le Chromatic Elite Guard ora ricompaiono con General Drakkisath, cosa che [secondo Wowhead](${WH_DRAKK}) chiude un trucco con il reset; Rend Blackhand, Pyroguard Emberseer e Lord Valthalak contano come Elite.
- **Ruins of Lordaeron**: Ghoul Plague è più debole.
- **Warsong Gulch**: la cattura della bandiera dà **180 punti onore** invece di 80.
- **Nemici**: l'Ashen Acolyte di Felblood Scar non lancia più Shadow Bolt all'infinito da lontano; nelle Riverglades la pozione del Murloc Tideskimmer cura meno e richiede 1,5 secondi.
- **Oggetti e missioni**: la Draconic Infused Emblem si può indossare una volta sola; correzioni a "Suntara Stones" a Searing Gorge.

Le modifiche precedenti sono nella news sugli [hotfix del 9 dicembre](/it/news/${DEC9_SLUG}); per arrivare pronti alle incursioni c'è la [guida al livello 60](/it/guides/wow-forever-level-60-endgame). Le tattiche dei boss: [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide), [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide) e [Onyxia's Lair](/it/guides/wow-forever-onyxia-lair-guide).`,
    `Las bandas [abrieron el 9 de diciembre](/es/news/${RAIDS_LIVE_SLUG}); unas 24 horas después Blizzard anunció [una serie de ajustes](${POST}), ya activos. Las cifras vienen de ese mensaje y de la [lista de correcciones del 10 de diciembre](${ARTICLE}). Los nombres de jefes, hechizos y misiones se quedan en inglés.

## Por qué Blizzard hizo más fáciles las bandas {#por-que}

En ambas bandas **todos los enemigos hacen un 25% menos de daño cuerpo a cuerpo**. Blizzard quiere que un grupo que se maneja bien en mazmorras de nivel 60, como Upper Blackrock Spire, Stratholme, Scholomance y Shaper's Terrace, avance de verdad en su primera visita. Su conclusión: muchos de los primeros jefes hacían demasiado daño o tenían demasiada salud, y hacía falta demasiada sanación. Los últimos jefes deben seguir siendo una meta.

Antes de los cambios, Josh "Aggrend" Greenfield había escrito en redes sociales, como [recoge Wowhead](${WH_AGGREND}), que las bandas eran más difíciles de lo que esperaba el equipo. En un lanzamiento, explica, Blizzard prefiere pasarse de difícil, porque es más seguro debilitar a un jefe después, y dejó las bandas fuera del reino de pruebas para mantener la sorpresa.

## Barrow Deeps: qué cambia {#barrow-deeps}

| Jefe | Cambio |
| --- | --- |
| **Chillhowl** | salud -20%, daño de Blizzard -10%; Stalagmite Upheaval ya no golpea dos veces |
| **Khalith the Dreadspinner** | salud de Khalith y de Broodweaver Arrax -10%; primer golpe de Ruinous Blight -10% |
| **Amethrax** | daño de Geode Pulse -10% |
| **Elder Tangleclaw** | salud del jefe, de los cuatro tótems y de Crushing Waters -20% |
| **Well of Sorrow** | salud -20%, salud de los Corrupted Tears -20%, Power Overwhelming -20% por acumulación |

Entre los enemigos normales, el **Deepscar Brute** es el que más pierde: War Stomp -30%, Cleave -40% y sobre 3 objetivos en vez de 5, Execute -30%. También son más débiles Deepfrost Webspinner (Poison Spray -12%), Deepscar Wendigo (Frost Breath -10%) y Deepscar Hunter (Rend Flesh -10%), y el veneno de la Deepfrost Matriarch hace daño con menos frecuencia.

## Hyjal Summit: qué cambia {#hyjal-summit}

| Jefe | Cambio |
| --- | --- |
| **Bandalar** | salud -20%, salud de los antárboles -20%, daño de Thorns -15% |
| **Time-Lost Battalion** | Chaotic Attack y Phasic Rend -10% |
| **Old Gloomlurker** | salud de los Mist-Forgotten Horrors -25%, Gruesome Wail -10% |
| **Elder Minderel** | salud de Minderel y de Ala'ro -10%, Moonfire -10% |
| **Ancient of Decay** | salud -20%, Mycosis -20% |
| **Gharalis** | Boiling Scream -10% al impactar y -20% en el tiempo |
| **Anara Chillwind** | salud -20%, Lunar Cascade -20%, Singularity -20% en el tiempo; Starfall cae 0,5 segundos más tarde y muestra dónde |
| **The Wild King** | Dreamfall -10%; corregido el error que impedía Dreamfall o Convoke the Spirits |

**Snow Giants**: Frostbolt Volley alcanza a 10 jugadores en vez de 15 y se lanza menos, pero hace un 20% más de daño; Frost Nova hace la mitad. **Onyxia's Lair** no se menciona.

## Problema conocido: «The Wild King Must Die» {#problema-conocido}

**Actualización del 16 de diciembre de 2026.** La misión por completar Hyjal Summit, **"The Wild King Must Die"**, al principio no daba recompensas. Funciona desde las [correcciones del 15 de diciembre](/es/news/${DEC15_SLUG}): quien la completó antes recoge la recompensa con Rix Xizzix, el vendedor Lost and Found de Booty Bay. Desde el 16 de diciembre llegan [más nerfs a las bandas](/es/news/${DEC16_SLUG}).

## Las demás correcciones del 10 de diciembre {#otras-correcciones}

- **Cazador**: Explosive Trap golpea siempre y activa Entrapment; Explosive Trap y Frost Trap de varios Cazadores pueden afectar al mismo objetivo.
- **Blackrock Spire**: las Chromatic Elite Guards reaparecen ahora con General Drakkisath, lo que [según Wowhead](${WH_DRAKK}) acaba con un truco de reinicio; Rend Blackhand, Pyroguard Emberseer y Lord Valthalak cuentan como Elite.
- **Ruins of Lordaeron**: Ghoul Plague es más débil.
- **Warsong Gulch**: capturar la bandera da **180 de honor** en vez de 80.
- **Enemigos**: el Ashen Acolyte de Felblood Scar ya no lanza Shadow Bolt sin parar desde lejos; en las Riverglades la poción del Murloc Tideskimmer cura menos y tarda 1,5 segundos.
- **Objetos y misiones**: el Draconic Infused Emblem es único al equiparlo; arreglos en "Suntara Stones", en Searing Gorge.

Los cambios anteriores están en la noticia sobre las [correcciones del 9 de diciembre](/es/news/${DEC9_SLUG}); para llegar listo a las bandas tienes la [guía del nivel 60](/es/guides/wow-forever-level-60-endgame). Las tácticas de los jefes: [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide), [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide) y [Onyxia's Lair](/es/guides/wow-forever-onyxia-lair-guide).`,
  ),
  faq: {
    en: [
      {
        q: "Did Blizzard nerf the WoW Forever raids?",
        a: "Yes. On 10 December 2026, one day after they opened, Blizzard cut the melee damage of all enemies in Barrow Deeps and Hyjal Summit by 25% and lowered the health or the abilities of many bosses. Onyxia's Lair is not on the list.",
      },
      {
        q: "Which bosses lost 20% health?",
        a: "In Barrow Deeps Chillhowl, Elder Tangleclaw and Well of Sorrow; in Hyjal Summit Bandalar, Ancient of Decay and Anara Chillwind.",
      },
      {
        q: "Does \"The Wild King Must Die\" give a reward now?",
        a: "Yes, since the hotfixes of 15 December 2026. Players who completed the quest earlier can collect the reward from Rix Xizzix in Booty Bay.",
      },
    ],
    it: [
      {
        q: "Blizzard ha reso più facili le incursioni di WoW Forever?",
        a: "Sì. Il 10 dicembre 2026, un giorno dopo l'apertura, ha ridotto del 25% i danni in mischia di tutti i nemici di Barrow Deeps e Hyjal Summit e ha abbassato la vita o le abilità di molti boss. Onyxia's Lair non è nella lista.",
      },
      {
        q: "Quali boss hanno perso il 20% della vita?",
        a: "A Barrow Deeps Chillhowl, Elder Tangleclaw e Well of Sorrow; a Hyjal Summit Bandalar, Ancient of Decay e Anara Chillwind.",
      },
      {
        q: "\"The Wild King Must Die\" ora dà la ricompensa?",
        a: "Sì, dagli hotfix del 15 dicembre 2026. Chi aveva completato la missione prima ritira la ricompensa da Rix Xizzix a Booty Bay.",
      },
    ],
    es: [
      {
        q: "¿Blizzard hizo más fáciles las bandas de WoW Forever?",
        a: "Sí. El 10 de diciembre de 2026, un día después de abrirlas, redujo un 25% el daño cuerpo a cuerpo de todos los enemigos de Barrow Deeps y Hyjal Summit y bajó la salud o las habilidades de muchos jefes. Onyxia's Lair no está en la lista.",
      },
      {
        q: "¿Qué jefes perdieron un 20% de salud?",
        a: "En Barrow Deeps, Chillhowl, Elder Tangleclaw y Well of Sorrow; en Hyjal Summit, Bandalar, Ancient of Decay y Anara Chillwind.",
      },
      {
        q: "¿\"The Wild King Must Die\" ya da su recompensa?",
        a: "Sí, desde las correcciones del 15 de diciembre de 2026. Quien completó la misión antes recoge la recompensa con Rix Xizzix en Booty Bay.",
      },
    ],
  },
};

export default item;
