import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Buff ai Maghi con la manutenzione settimanale del 22/12 (America) e del 23/12 (Europa). Fonti, lette il 22/12/2026 mattina:
 * - "Mage Tuning Incoming - December 22", Kaivax, topic US 2457893, 21/12 18:54 UTC (modificato alle 18:59);
 * - stesso annuncio sul forum europeo, topic EU 653109 "Mage Tuning Incoming - 23 December" (solo il titolo, per la data).
 * Attribuiti a Wowhead, non in una nota ufficiale (il thread degli hotfix è fermo al 18/12):
 * Shadow Sphere di Sonya Darkhallow -25% (384318, 21/12) e farm dei Maghi a Shaper's Terrace chiusa (384321, 22/12).
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/mage-tuning-incoming-december-22/2457893";
const POST_EU = "https://eu.forums.blizzard.com/en/wow/t/mage-tuning-incoming-23-december/653109";
const WH_SONYA = "https://www.wowhead.com/forever/news/eighth-boss-of-barrow-deeps-nerfed-in-wow-forever-384318";
const WH_FARM = "https://www.wowhead.com/forever/news/another-mage-gold-farm-removed-shapers-terrace-hotfixed-in-wow-forever-384321";
const DEC15_SLUG = "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";
const DEC4_SLUG = "class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs";
const LETTER_SLUG = "hotfixes-december-18-camping-buffs-iron-will-riding-letter-fewer-changes";

const item: NewsItem = {
  slug: "mage-tuning-december-22-fireball-pyroblast-arcane-damage-buffs",
  date: "2026-12-21",
  updated: "2026-12-23",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsMageTuningDec22.src,
  imageAlt: media.newsMageTuningDec22.alt,
  guides: ["wow-forever-races-classes", "wow-forever-barrow-deeps-raid-guide"],
  title: n(
    "WoW Forever Mage buffs on 22 December: Fireball +13%, Pyroblast +11%, Arcane spells up to +19%",
    "Buff ai Maghi di WoW Forever dal 22 dicembre: Fireball +13%, Pyroblast +11%, Arcano fino al +19%",
    "Mejoras al Mago en WoW Forever desde el 22/12: Fireball +13%, Pyroblast +11%, Arcano hasta +19%",
  ),
  metaTitle: n(
    "WoW Forever Mage buffs 22 December: all the numbers",
    "WoW Forever, buff ai Maghi dal 22/12: tutte le cifre",
    "WoW Forever, mejoras al Mago del 22/12: las cifras",
  ),
  summary: n(
    "Blizzard is raising Mage damage in WoW Forever with the weekly maintenance of 22 December 2026 in the Americas and 23 December in Europe: Fireball +13%, Pyroblast +11%, Scorch +12%, Fire Blast +9%, Arcane Missiles +13%, Arcane Blast +14% and Arcane Wrath +19%. Only these seven Fire and Arcane spells change; the announcement says more class changes are expected in January. Wowhead also reports a 25% nerf to Sonya Darkhallow's Shadow Sphere in Barrow Deeps and the end of the Mage gold farm in Shaper's Terrace.",
    "Blizzard alza i danni dei Maghi in WoW Forever con la manutenzione settimanale del 22 dicembre 2026 in America e del 23 dicembre in Europa: Fireball +13%, Pyroblast +11%, Scorch +12%, Fire Blast +9%, Arcane Missiles +13%, Arcane Blast +14% e Arcane Wrath +19%. Cambiano solo questi sette incantesimi di Fuoco e Arcano; l'annuncio dice che altre modifiche alle classi sono attese a gennaio. Wowhead segnala anche Shadow Sphere di Sonya Darkhallow ridotta del 25% in Barrow Deeps e la fine della farm d'oro dei Maghi a Shaper's Terrace.",
    "Blizzard sube el daño del Mago en WoW Forever con el mantenimiento semanal del 22 de diciembre de 2026 en América y del 23 de diciembre en Europa: Fireball +13%, Pyroblast +11%, Scorch +12%, Fire Blast +9%, Arcane Missiles +13%, Arcane Blast +14% y Arcane Wrath +19%. Solo cambian estos siete hechizos de Fuego y Arcano; el anuncio dice que se esperan más cambios de clase en enero. Wowhead informa además de una reducción del 25% a Shadow Sphere de Sonya Darkhallow en Barrow Deeps y del fin de la granja de oro de Magos en Shaper's Terrace.",
  ),
  description: n(
    "WoW Forever Mage buffs from 22 December 2026: Fireball +13%, Pyroblast +11%, Arcane Blast +14%, Arcane Wrath +19%. Full table, EU date and what comes next.",
    "Buff ai Maghi di WoW Forever dal 22/12/2026: Fireball +13%, Pyroblast +11%, Arcane Blast +14%, Arcane Wrath +19%. Tabella, data europea e cosa arriva dopo.",
    "Mejoras al Mago en WoW Forever desde el 22/12/2026: Fireball +13%, Pyroblast +11%, Arcane Blast +14%, Arcane Wrath +19%. Tabla, fecha en Europa y qué viene.",
  ),
  highlights: {
    en: [
      { label: "When", text: "22 December in the Americas, 23 December in Europe, with weekly maintenance", anchor: "when" },
      { label: "Fire", text: "Fireball +13%, Scorch +12%, Pyroblast +11%, Fire Blast +9%", anchor: "numbers" },
      { label: "Arcane", text: "Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%", anchor: "numbers" },
      { label: "Next", text: "more class changes expected in January", anchor: "next" },
      { label: "Wowhead", text: "Sonya's Shadow Sphere -25%, Shaper's Terrace Mage farm closed", anchor: "wowhead" },
    ],
    it: [
      { label: "Quando", text: "22 dicembre in America, 23 dicembre in Europa, con la manutenzione settimanale", anchor: "quando" },
      { label: "Fuoco", text: "Fireball +13%, Scorch +12%, Pyroblast +11%, Fire Blast +9%", anchor: "cifre" },
      { label: "Arcano", text: "Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%", anchor: "cifre" },
      { label: "Dopo", text: "altre modifiche alle classi attese a gennaio", anchor: "dopo" },
      { label: "Wowhead", text: "Shadow Sphere di Sonya -25%, chiusa la farm dei Maghi a Shaper's Terrace", anchor: "wowhead" },
    ],
    es: [
      { label: "Cuándo", text: "22 de diciembre en América, 23 de diciembre en Europa, con el mantenimiento semanal", anchor: "cuando" },
      { label: "Fuego", text: "Fireball +13%, Scorch +12%, Pyroblast +11%, Fire Blast +9%", anchor: "cifras" },
      { label: "Arcano", text: "Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%", anchor: "cifras" },
      { label: "Después", text: "más cambios de clase previstos en enero", anchor: "despues" },
      { label: "Wowhead", text: "Shadow Sphere de Sonya -25%, cerrada la granja de Magos en Shaper's Terrace", anchor: "wowhead" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, announced the change on the [WoW Forever forum](${POST}) on 21 December at 18:54 UTC (19:54 CET). Blizzard says it is based on "preliminary data" and only touches the damage of several **Fire and Arcane** spells. Spell names stay in English, as in the game.

## When the buffs go live {#when}

The changes arrive **with the weekly maintenance of each region**: Tuesday **22 December** on the American realms and Wednesday **23 December** on the European ones, as the title of the [European post](${POST_EU}) says. Until the maintenance is over, Mages still deal the old damage.

**Update of 23 December 2026.** The new values are in the game data of 22 December, as read by [ForeverChanges](https://foreverchanges.pro/patch-notes): at the highest rank Fireball hits for 480 to 612 (was 425 to 541). The same day also brought [unannounced changes to consumables and enchants](/en/news/dragonbreath-chili-oils-nerf-arcanum-of-rapidity-dire-maul-sap-december-22).

## All the numbers {#numbers}

| Spell | School | Change |
|---|---|---|
| Arcane Wrath | Arcane | +19% base damage |
| Arcane Blast | Arcane | +14% base damage |
| Arcane Missiles | Arcane | +13% base damage |
| Fireball | Fire | +13% impact damage (not the damage over time) |
| Scorch | Fire | +12% base damage |
| Pyroblast | Fire | +11% impact damage (not the damage over time) |
| Fire Blast | Fire | +9% base damage |

For Fireball and Pyroblast only the hit on impact goes up: the burn they leave on the target stays as it is. Frost spells are not in the list.

## What comes next {#next}

Blizzard writes that it will keep watching class performance and **expects to make more class changes in January**, depending on what it sees after this one. It gives no date and does not say which classes. It is in line with the [team letter of 18 December](/en/news/${LETTER_SLUG}), which promised fewer big changes from now on. The previous class changes were those for healers and Warriors of [15 December](/en/news/${DEC15_SLUG}); Hunters, who asked for buffs again in the replies, were last touched by the [nerf of early December](/en/news/${DEC4_SLUG}).

## Also changed, according to Wowhead {#wowhead}

These two changes are not in an official note: the hotfix thread has not been updated since 18 December. We report them as Wowhead does.

- **Barrow Deeps, Sonya Darkhallow**: on 21 December the damage of **Shadow Sphere**, the spell cast by the clones that appear in the phase below 25% health, was reduced by **25%** ([Wowhead](${WH_SONYA})). Our [Barrow Deeps guide](/en/guides/wow-forever-barrow-deeps-raid-guide) covers the encounter.
- **Shaper's Terrace**: the solo Mage gold farm in the dungeon no longer works, because the Lashers now have a Poison Bolt and, according to players, other enemies have ranged attacks too ([Wowhead](${WH_FARM})). It is the same fix Blizzard made the week before in Krol'dok Stronghold.`,
    `Kaivax, Community Manager di Blizzard, ha annunciato la modifica sul [forum di WoW Forever](${POST}) il 21 dicembre alle 19:54 italiane. Blizzard dice che nasce da «dati preliminari» e tocca solo i danni di diversi incantesimi di **Fuoco e Arcano**. I nomi degli incantesimi restano in inglese, come nel gioco.

## Quando arrivano i buff {#quando}

Le modifiche arrivano **con la manutenzione settimanale di ogni regione**: martedì **22 dicembre** sui reami americani e mercoledì **23 dicembre** su quelli europei, come dice il titolo del [post europeo](${POST_EU}). Fino alla fine della manutenzione i Maghi fanno ancora i danni di prima.

**Aggiornamento del 23 dicembre 2026.** I nuovi valori sono nei dati di gioco del 22 dicembre, letti da [ForeverChanges](https://foreverchanges.pro/patch-notes): al rango più alto Fireball colpisce per 480-612 (prima 425-541). Lo stesso giorno sono arrivate anche [modifiche non annunciate a consumabili e incantamenti](/it/news/dragonbreath-chili-oils-nerf-arcanum-of-rapidity-dire-maul-sap-december-22).

## Tutte le cifre {#cifre}

| Incantesimo | Scuola | Modifica |
|---|---|---|
| Arcane Wrath | Arcano | +19% ai danni base |
| Arcane Blast | Arcano | +14% ai danni base |
| Arcane Missiles | Arcano | +13% ai danni base |
| Fireball | Fuoco | +13% ai danni all'impatto (non ai danni nel tempo) |
| Scorch | Fuoco | +12% ai danni base |
| Pyroblast | Fuoco | +11% ai danni all'impatto (non ai danni nel tempo) |
| Fire Blast | Fuoco | +9% ai danni base |

Per Fireball e Pyroblast sale solo il colpo all'impatto: la bruciatura che lasciano sul bersaglio resta com'è. Gli incantesimi di Gelo non sono nella lista.

## Cosa arriva dopo {#dopo}

Blizzard scrive che continuerà a seguire il rendimento delle classi e che **si aspetta altre modifiche alle classi a gennaio**, a seconda di quello che vedrà dopo questa. Non dà una data e non dice quali classi. È in linea con la [lettera del team del 18 dicembre](/it/news/${LETTER_SLUG}), che prometteva meno modifiche grandi d'ora in poi. Le modifiche precedenti erano quelle per guaritori e Guerrieri del [15 dicembre](/it/news/${DEC15_SLUG}); i Cacciatori, che nelle risposte hanno chiesto di nuovo dei buff, erano stati toccati l'ultima volta dal [nerf di inizio dicembre](/it/news/${DEC4_SLUG}).

## Cambiati anche, secondo Wowhead {#wowhead}

Queste due modifiche non sono in una nota ufficiale: il thread degli hotfix non è stato aggiornato dopo il 18 dicembre. Le riportiamo come le racconta Wowhead.

- **Barrow Deeps, Sonya Darkhallow**: il 21 dicembre i danni di **Shadow Sphere**, l'incantesimo dei cloni che compaiono nella fase sotto il 25% di vita, sono scesi del **25%** ([Wowhead](${WH_SONYA})). Lo scontro è nella nostra [guida a Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide).
- **Shaper's Terrace**: la farm d'oro in solitaria dei Maghi nel dungeon non funziona più, perché i Lasher ora hanno un Poison Bolt e, secondo i giocatori, anche altri nemici attaccano a distanza ([Wowhead](${WH_FARM})). È la stessa correzione fatta da Blizzard la settimana prima a Krol'dok Stronghold.`,
    `Kaivax, Community Manager de Blizzard, anunció el cambio en el [foro de WoW Forever](${POST}) el 21 de diciembre a las 18:54 UTC (19:54 CET). Blizzard dice que se basa en «datos preliminares» y solo toca el daño de varios hechizos de **Fuego y Arcano**. Los nombres de los hechizos se quedan en inglés, como en el juego.

## Cuándo llegan las mejoras {#cuando}

Los cambios llegan **con el mantenimiento semanal de cada región**: el martes **22 de diciembre** en los reinos americanos y el miércoles **23 de diciembre** en los europeos, como dice el título del [mensaje europeo](${POST_EU}). Hasta que termine el mantenimiento, los Magos siguen haciendo el daño de antes.

**Actualización del 23 de diciembre de 2026.** Los nuevos valores están en los datos del juego del 22 de diciembre, leídos por [ForeverChanges](https://foreverchanges.pro/patch-notes): en el rango más alto Fireball golpea por 480-612 (antes 425-541). El mismo día llegaron también [cambios sin anunciar en consumibles y encantamientos](/es/news/dragonbreath-chili-oils-nerf-arcanum-of-rapidity-dire-maul-sap-december-22).

## Todas las cifras {#cifras}

| Hechizo | Escuela | Cambio |
|---|---|---|
| Arcane Wrath | Arcano | +19% al daño base |
| Arcane Blast | Arcano | +14% al daño base |
| Arcane Missiles | Arcano | +13% al daño base |
| Fireball | Fuego | +13% al daño de impacto (no al daño en el tiempo) |
| Scorch | Fuego | +12% al daño base |
| Pyroblast | Fuego | +11% al daño de impacto (no al daño en el tiempo) |
| Fire Blast | Fuego | +9% al daño base |

En Fireball y Pyroblast solo sube el golpe de impacto: la quemadura que dejan en el objetivo se queda como está. Los hechizos de Escarcha no están en la lista.

## Lo que viene después {#despues}

Blizzard escribe que seguirá vigilando el rendimiento de las clases y que **espera hacer más cambios de clase en enero**, según lo que vea tras este. No da fecha ni dice qué clases. Va en la línea de la [carta del equipo del 18 de diciembre](/es/news/${LETTER_SLUG}), que prometía menos cambios grandes a partir de ahora. Los cambios anteriores fueron los de sanadores y Guerreros del [15 de diciembre](/es/news/${DEC15_SLUG}); los Cazadores, que en las respuestas volvieron a pedir mejoras, se tocaron por última vez con la [reducción de principios de diciembre](/es/news/${DEC4_SLUG}).

## También cambiado, según Wowhead {#wowhead}

Estos dos cambios no están en una nota oficial: el hilo de correcciones no se ha actualizado desde el 18 de diciembre. Los contamos como los cuenta Wowhead.

- **Barrow Deeps, Sonya Darkhallow**: el 21 de diciembre el daño de **Shadow Sphere**, el hechizo de los clones que aparecen en la fase por debajo del 25% de salud, bajó un **25%** ([Wowhead](${WH_SONYA})). El combate está en nuestra [guía de Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide).
- **Shaper's Terrace**: la granja de oro en solitario de los Magos en la mazmorra ya no funciona, porque los Lasher tienen ahora un Poison Bolt y, según los jugadores, otros enemigos también atacan a distancia ([Wowhead](${WH_FARM})). Es el mismo arreglo que Blizzard hizo la semana anterior en Krol'dok Stronghold.`,
  ),
  faq: {
    en: [
      {
        q: "When do the Mage buffs go live in WoW Forever?",
        a: "With the weekly maintenance: on 22 December 2026 on the American realms and on 23 December 2026 on the European realms.",
      },
      {
        q: "How much stronger are Mages in WoW Forever after 22 December?",
        a: "Seven spells deal more damage: Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%, Fireball +13% on impact, Scorch +12%, Pyroblast +11% on impact and Fire Blast +9%. Frost spells do not change.",
      },
      {
        q: "Will there be more class changes in WoW Forever?",
        a: "Yes, according to Blizzard: in the post of 21 December 2026 it says it expects more class changes in January, depending on the data after the Mage buffs. It has not said which classes.",
      },
    ],
    it: [
      {
        q: "Quando arrivano i buff ai Maghi in WoW Forever?",
        a: "Con la manutenzione settimanale: il 22 dicembre 2026 sui reami americani e il 23 dicembre 2026 su quelli europei.",
      },
      {
        q: "Di quanto sono più forti i Maghi in WoW Forever dopo il 22 dicembre?",
        a: "Sette incantesimi fanno più danni: Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%, Fireball +13% all'impatto, Scorch +12%, Pyroblast +11% all'impatto e Fire Blast +9%. Gli incantesimi di Gelo non cambiano.",
      },
      {
        q: "Ci saranno altre modifiche alle classi in WoW Forever?",
        a: "Sì, secondo Blizzard: nel post del 21 dicembre 2026 dice di aspettarsi altre modifiche alle classi a gennaio, a seconda dei dati dopo i buff ai Maghi. Non ha detto quali classi.",
      },
    ],
    es: [
      {
        q: "¿Cuándo llegan las mejoras al Mago en WoW Forever?",
        a: "Con el mantenimiento semanal: el 22 de diciembre de 2026 en los reinos americanos y el 23 de diciembre de 2026 en los europeos.",
      },
      {
        q: "¿Cuánto más fuertes son los Magos en WoW Forever desde el 22 de diciembre?",
        a: "Siete hechizos hacen más daño: Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles +13%, Fireball +13% de impacto, Scorch +12%, Pyroblast +11% de impacto y Fire Blast +9%. Los hechizos de Escarcha no cambian.",
      },
      {
        q: "¿Habrá más cambios de clase en WoW Forever?",
        a: "Sí, según Blizzard: en el mensaje del 21 de diciembre de 2026 dice que espera más cambios de clase en enero, según los datos tras las mejoras al Mago. No ha dicho qué clases.",
      },
    ],
  },
};

export default item;
