import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 15/12/2026. Fonti, lette il 16/12 mattina:
 * - post 26 di Kaivax nel thread 2403040 (15/12 21:50 UTC) = articolo Blizzard News 24315281;
 * - Wowhead 384255: oltre 250 oggetti migliorati, non elencati nelle note di Blizzard. Attribuito.
 * Le note non dicono la regione: per le classi la data europea (16/12) viene dal post EU 650314.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040/26";
const ARTICLE = "https://worldofwarcraft.blizzard.com/en-us/news/24315281/";
const WH_ITEMS = "https://www.wowhead.com/forever/news/over-250-more-items-buffed-in-wow-forever-hotfixes-pvp-gear-tier-gear-and-barrow-384255";
const TUNING_SLUG = "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";
const PVP_SLUG = "pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina";
const NERF_SLUG = "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";

const item: NewsItem = {
  slug: "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health",
  date: "2026-12-15",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsHotfixesDec15.src,
  imageAlt: media.newsHotfixesDec15.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-races-classes"],
  title: n(
    "WoW Forever hotfixes of 15 December: healer and Warrior buffs live, weaker enemies in both new raids",
    "Hotfix di WoW Forever del 15 dicembre: attive le modifiche a guaritori e Guerriero, incursioni più facili",
    "Correcciones de WoW Forever del 15 de diciembre: mejoras a sanadores y Guerrero activas, bandas más fáciles",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 15 December: healers, raids",
    "Hotfix WoW Forever 15 dicembre: classi e incursioni",
    "Correcciones WoW Forever 15/12: clases y bandas",
  ),
  summary: n(
    "The WoW Forever hotfixes of 15 December 2026 confirm the class changes: stronger healing for Paladin, Priest and Shaman, and a better Warrior, whose Spearing Strike also drops to a 15-second cooldown. In Barrow Deeps and Hyjal Summit normal enemies lose 15% of their health and many boss abilities hit less hard. The quest \"The Wild King Must Die\" finally gives its reward, also to those who had already finished it.",
    "Gli hotfix di WoW Forever del 15 dicembre 2026 confermano le modifiche alle classi: cure più forti per Paladino, Sacerdote e Sciamano e un Guerriero migliore, con Spearing Strike che scende anche a 15 secondi di ricarica. A Barrow Deeps e Hyjal Summit i nemici normali perdono il 15% della vita e molte abilità dei boss fanno meno danni. La missione \"The Wild King Must Die\" dà finalmente la ricompensa, anche a chi l'aveva già finita.",
    "Las correcciones de WoW Forever del 15 de diciembre de 2026 confirman los cambios de clases: más sanación para Paladín, Sacerdote y Chamán y un Guerrero mejor, con Spearing Strike que baja además a 15 segundos de reutilización. En Barrow Deeps y Hyjal Summit los enemigos normales pierden un 15% de salud y muchas habilidades de jefe hacen menos daño. La misión \"The Wild King Must Die\" por fin da su recompensa, también a quien ya la había terminado.",
  ),
  description: n(
    "WoW Forever hotfixes of 15 December 2026: class tuning live, 15% less health for raid trash, boss changes one by one and the Wild King quest reward.",
    "Hotfix di WoW Forever del 15/12/2026: modifiche alle classi attive, 15% di vita in meno ai nemici delle incursioni, i boss uno per uno e le missioni.",
    "Correcciones de WoW Forever del 15/12/2026: cambios de clases activos, 15% menos de salud en los enemigos de banda, los jefes uno a uno y misiones.",
  ),
  highlights: {
    en: [
      { label: "Classes", text: "announced changes live, Spearing Strike every 15 seconds", anchor: "classes" },
      { label: "Barrow Deeps", text: "normal enemies at -15% health, four bosses weaker", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "normal enemies at -15% health, six bosses weaker", anchor: "hyjal-summit" },
      { label: "Quest reward", text: "\"The Wild King Must Die\" is fixed", anchor: "wild-king" },
      { label: "Items", text: "over 250 improved, according to Wowhead", anchor: "items" },
    ],
    it: [
      { label: "Classi", text: "modifiche annunciate attive, Spearing Strike ogni 15 secondi", anchor: "classi" },
      { label: "Barrow Deeps", text: "nemici normali a -15% di vita, quattro boss più deboli", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "nemici normali a -15% di vita, sei boss più deboli", anchor: "hyjal-summit" },
      { label: "Ricompensa", text: "corretta «The Wild King Must Die»", anchor: "wild-king" },
      { label: "Oggetti", text: "oltre 250 migliorati, secondo Wowhead", anchor: "oggetti" },
    ],
    es: [
      { label: "Clases", text: "cambios anunciados activos, Spearing Strike cada 15 segundos", anchor: "clases" },
      { label: "Barrow Deeps", text: "enemigos normales con -15% de salud, cuatro jefes más débiles", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "enemigos normales con -15% de salud, seis jefes más débiles", anchor: "hyjal-summit" },
      { label: "Recompensa", text: "corregida «The Wild King Must Die»", anchor: "wild-king" },
      { label: "Objetos", text: "más de 250 mejorados, según Wowhead", anchor: "objetos" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, posted the list [on the official forums](${POST}) on 15 December at 21:50 UTC (22:50 CET); it is also in the [hotfix article](${ARTICLE}) on the World of Warcraft site. A few hours later Blizzard announced [more raid nerfs for 16 December](/en/news/${NERF_SLUG}).

## Classes: the announced changes are live {#classes}

The changes for **Paladin, Priest, Shaman and Warrior** match the announcement of 12 December: every figure is in our article on the [class tuning](/en/news/${TUNING_SLUG}). In short:

- **Paladin**: Holy Shock base healing +100%;
- **Priest**: Penance base healing +100%;
- **Shaman**: Riptide every 8 seconds instead of 12;
- **Warrior**: Mortal Strike at 150% weapon damage.

There is one addition that was not in the preview: the Warrior's **Spearing Strike** now has a **15-second cooldown instead of 20**.

In Europe Blizzard had planned the class changes for the maintenance of 16 December.

## Barrow Deeps {#barrow-deeps}

All **normal enemies have 15% less health**. The bosses:

| Boss | What changes |
| --- | --- |
| **Chillhowl** | Stalagmite Upheaval damage -10%, single target and area |
| **Khalith the Dreadspinner** | Ruinous Blight: initial damage -10%, damage over time -15% |
| **Elder Tangleclaw** | Flame Nova damage -9%; he no longer resets by mistake |
| **Well of Sorrow** | Power Overwhelming damage over time -10% |
| **Del'lynar Songwood** | fixed a bug that kept the encounter from ending properly |

The Deathvenom Crawler now uses Poison Charge only from at least 8 yards away.

## Hyjal Summit {#hyjal-summit}

Here too, **normal enemies have 15% less health**. The bosses:

| Boss | What changes |
| --- | --- |
| **Bandalar** | Thorns Aura damage -15% |
| **Kathris the Haunted** | Fragmented Soul health -20% |
| **Ancient of Decay** | Mycosis damage over time -33% |
| **Gharalis** | Boiling Scream damage over time -20% |
| **Anara Chillwind** | Lunar Mark on 4 targets instead of 5 and damage -10%; Lunar Bombardment damage -15% |
| **The Wild King** | Wild Spirits health -25%; Dreamfall damage over time -15% |

Jereman no longer disappears after the last boss of a wing.

## "The Wild King Must Die" now gives its reward {#wild-king}

The quest for completing Hyjal Summit had been handing out nothing since the opening. Now it works. **If you have already completed it**, talk to **Rix Xizzix**, the Lost and Found vendor in **Booty Bay**, to collect the reward.

## Items, dungeons and the open world {#items}

- **Shaper's Terrace**: Snowtalon, Cinder, Bolt and Vitrix now drop Tarnished Undermine Reals.
- **Item sets**: the 4-piece bonuses of Rock Sentinel Slicer, Matron's Call and Spirit of Eskhandar work again.
- **Silverpine Forest**: enemies in Beren's Peril respawn more slowly.
- **Over 250 items improved**: [Wowhead found them](${WH_ITEMS}) by comparing the data, but Blizzard's list does not mention them. They include [PvP gear](/en/news/${PVP_SLUG}), class set helms and robes, and the Watchers reputation rings, now at item level 70.`,
    `Kaivax, Community Manager di Blizzard, ha pubblicato la lista [sul forum ufficiale](${POST}) il 15 dicembre alle 22:50 italiane; è anche nell'[articolo degli hotfix](${ARTICLE}) sul sito di World of Warcraft. Poche ore dopo Blizzard ha annunciato [altre riduzioni alle incursioni per il 16 dicembre](/it/news/${NERF_SLUG}).

## Classi: le modifiche annunciate sono attive {#classi}

Le modifiche a **Paladino, Sacerdote, Sciamano e Guerriero** corrispondono all'annuncio del 12 dicembre: tutte le cifre sono nella news sulle [modifiche alle classi](/it/news/${TUNING_SLUG}). In breve:

- **Paladino**: cure di base di Holy Shock +100%;
- **Sacerdote**: cure di base di Penance +100%;
- **Sciamano**: Riptide ogni 8 secondi invece di 12;
- **Guerriero**: Mortal Strike al 150% dei danni dell'arma.

C'è un'aggiunta che nell'anteprima mancava: lo **Spearing Strike** del Guerriero ora ha **15 secondi di ricarica invece di 20**.

In Europa Blizzard aveva previsto le modifiche alle classi con la manutenzione del 16 dicembre.

## Barrow Deeps {#barrow-deeps}

Tutti i **nemici normali hanno il 15% di vita in meno**. I boss:

| Boss | Cosa cambia |
| --- | --- |
| **Chillhowl** | danni di Stalagmite Upheaval -10%, sul singolo e ad area |
| **Khalith the Dreadspinner** | Ruinous Blight: danni iniziali -10%, danni nel tempo -15% |
| **Elder Tangleclaw** | danni di Flame Nova -9%; non si azzera più per errore |
| **Well of Sorrow** | danni nel tempo di Power Overwhelming -10% |
| **Del'lynar Songwood** | corretto un bug che impediva allo scontro di finire come previsto |

Il Deathvenom Crawler ora usa Poison Charge solo da almeno 8 iarde di distanza.

## Hyjal Summit {#hyjal-summit}

Anche qui i **nemici normali hanno il 15% di vita in meno**. I boss:

| Boss | Cosa cambia |
| --- | --- |
| **Bandalar** | danni di Thorns Aura -15% |
| **Kathris the Haunted** | vita dei Fragmented Soul -20% |
| **Ancient of Decay** | danni nel tempo di Mycosis -33% |
| **Gharalis** | danni nel tempo di Boiling Scream -20% |
| **Anara Chillwind** | Lunar Mark su 4 bersagli invece di 5 e danni -10%; danni di Lunar Bombardment -15% |
| **The Wild King** | vita dei Wild Spirits -25%; danni nel tempo di Dreamfall -15% |

Jereman non sparisce più dopo il boss finale di un'ala.

## «The Wild King Must Die» ora dà la ricompensa {#wild-king}

La missione per chi completa Hyjal Summit non dava niente dall'apertura. Adesso funziona. **Se l'hai già completata**, parla con **Rix Xizzix**, il venditore Lost and Found di **Booty Bay**, per ritirare la ricompensa.

## Oggetti, dungeon e mondo aperto {#oggetti}

- **Shaper's Terrace**: Snowtalon, Cinder, Bolt e Vitrix ora lasciano Tarnished Undermine Reals.
- **Set**: funzionano di nuovo i bonus da 4 pezzi di Rock Sentinel Slicer, Matron's Call e Spirit of Eskhandar.
- **Silverpine Forest**: i nemici di Beren's Peril ricompaiono più lentamente.
- **Oltre 250 oggetti migliorati**: [li ha trovati Wowhead](${WH_ITEMS}) confrontando i dati, ma la lista di Blizzard non ne parla. Ci sono l'[equipaggiamento PvP](/it/news/${PVP_SLUG}), elmi e vesti dei set di classe e gli anelli della reputazione con i Watchers, ora a livello oggetto 70.`,
    `Kaivax, Community Manager de Blizzard, publicó la lista [en el foro oficial](${POST}) el 15 de diciembre a las 21:50 UTC (22:50 CET); también está en el [artículo de correcciones](${ARTICLE}) de la web de World of Warcraft. Unas horas después Blizzard anunció [más nerfs a las bandas para el 16 de diciembre](/es/news/${NERF_SLUG}).

## Clases: los cambios anunciados están activos {#clases}

Los cambios de **Paladín, Sacerdote, Chamán y Guerrero** coinciden con el anuncio del 12 de diciembre: todas las cifras están en la noticia sobre los [cambios de clases](/es/news/${TUNING_SLUG}). En resumen:

- **Paladín**: sanación base de Holy Shock +100%;
- **Sacerdote**: sanación base de Penance +100%;
- **Chamán**: Riptide cada 8 segundos en vez de 12;
- **Guerrero**: Mortal Strike al 150% del daño del arma.

Hay un añadido que no estaba en el avance: el **Spearing Strike** del Guerrero tiene ahora **15 segundos de reutilización en vez de 20**.

En Europa Blizzard había previsto los cambios de clases para el mantenimiento del 16 de diciembre.

## Barrow Deeps {#barrow-deeps}

Todos los **enemigos normales tienen un 15% menos de salud**. Los jefes:

| Jefe | Qué cambia |
| --- | --- |
| **Chillhowl** | daño de Stalagmite Upheaval -10%, a un objetivo y en área |
| **Khalith the Dreadspinner** | Ruinous Blight: daño inicial -10%, daño en el tiempo -15% |
| **Elder Tangleclaw** | daño de Flame Nova -9%; ya no se reinicia por error |
| **Well of Sorrow** | daño en el tiempo de Power Overwhelming -10% |
| **Del'lynar Songwood** | corregido un error que impedía terminar bien el combate |

El Deathvenom Crawler solo usa ahora Poison Charge a partir de 8 yardas de distancia.

## Hyjal Summit {#hyjal-summit}

También aquí los **enemigos normales tienen un 15% menos de salud**. Los jefes:

| Jefe | Qué cambia |
| --- | --- |
| **Bandalar** | daño de Thorns Aura -15% |
| **Kathris the Haunted** | salud de los Fragmented Soul -20% |
| **Ancient of Decay** | daño en el tiempo de Mycosis -33% |
| **Gharalis** | daño en el tiempo de Boiling Scream -20% |
| **Anara Chillwind** | Lunar Mark en 4 objetivos en vez de 5 y daño -10%; daño de Lunar Bombardment -15% |
| **The Wild King** | salud de los Wild Spirits -25%; daño en el tiempo de Dreamfall -15% |

Jereman ya no desaparece tras el jefe final de un ala.

## «The Wild King Must Die» ya da su recompensa {#wild-king}

La misión por completar Hyjal Summit no daba nada desde la apertura. Ahora funciona. **Si ya la habías completado**, habla con **Rix Xizzix**, el vendedor Lost and Found de **Booty Bay**, para recoger la recompensa.

## Objetos, mazmorras y mundo abierto {#objetos}

- **Shaper's Terrace**: Snowtalon, Cinder, Bolt y Vitrix dejan ahora Tarnished Undermine Reals.
- **Conjuntos**: vuelven a funcionar las bonificaciones de 4 piezas de Rock Sentinel Slicer, Matron's Call y Spirit of Eskhandar.
- **Silverpine Forest**: los enemigos de Beren's Peril reaparecen más despacio.
- **Más de 250 objetos mejorados**: [los encontró Wowhead](${WH_ITEMS}) comparando los datos, pero la lista de Blizzard no los menciona. Incluyen el [equipo JcJ](/es/news/${PVP_SLUG}), cascos y togas de los conjuntos de clase y los anillos de reputación con The Watchers, ahora a nivel de objeto 70.`,
  ),
  faq: {
    en: [
      {
        q: "Are the WoW Forever healer buffs live?",
        a: "Yes, Blizzard confirmed them in the hotfix notes of 15 December 2026. Paladin, Priest and Shaman heal more; in Europe the changes were planned for the maintenance of 16 December.",
      },
      {
        q: "How do I get the reward for The Wild King Must Die?",
        a: "The quest now gives its reward normally. If you completed it before 15 December 2026, talk to Rix Xizzix, the Lost and Found vendor in Booty Bay.",
      },
      {
        q: "How much weaker are raid enemies in WoW Forever?",
        a: "Since 15 December 2026 normal enemies in Barrow Deeps and Hyjal Summit have 15% less health, and many boss abilities deal 9% to 33% less damage.",
      },
    ],
    it: [
      {
        q: "Le modifiche ai guaritori di WoW Forever sono attive?",
        a: "Sì, Blizzard le ha confermate nelle note degli hotfix del 15 dicembre 2026. Paladino, Sacerdote e Sciamano curano di più; in Europa erano previste con la manutenzione del 16 dicembre.",
      },
      {
        q: "Come si ottiene la ricompensa di The Wild King Must Die?",
        a: "Ora la missione la dà normalmente. Chi l'aveva completata prima del 15 dicembre 2026 parla con Rix Xizzix, il venditore Lost and Found di Booty Bay.",
      },
      {
        q: "Quanto sono più deboli i nemici delle incursioni di WoW Forever?",
        a: "Dal 15 dicembre 2026 i nemici normali di Barrow Deeps e Hyjal Summit hanno il 15% di vita in meno, e molte abilità dei boss fanno dal 9% al 33% di danni in meno.",
      },
    ],
    es: [
      {
        q: "¿Están activas las mejoras a los sanadores de WoW Forever?",
        a: "Sí, Blizzard las confirmó en las notas de correcciones del 15 de diciembre de 2026. Paladín, Sacerdote y Chamán sanan más; en Europa estaban previstas para el mantenimiento del 16 de diciembre.",
      },
      {
        q: "¿Cómo se consigue la recompensa de The Wild King Must Die?",
        a: "La misión ya la da con normalidad. Quien la completó antes del 15 de diciembre de 2026 debe hablar con Rix Xizzix, el vendedor Lost and Found de Booty Bay.",
      },
      {
        q: "¿Cuánto más débiles son los enemigos de las bandas de WoW Forever?",
        a: "Desde el 15 de diciembre de 2026 los enemigos normales de Barrow Deeps y Hyjal Summit tienen un 15% menos de salud, y muchas habilidades de jefe hacen entre un 9% y un 33% menos de daño.",
      },
    ],
  },
};

export default item;
