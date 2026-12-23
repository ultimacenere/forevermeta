import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 22/12/2026 senza note di Blizzard. Fonti, lette il 23/12/2026 mattina:
 * - Wowhead 384329 (Dragonbreath Chili, oli e altri effetti senza spell power), 384328 (Arcanum of Rapidity),
 *   384327 (Cho'Rush immune a Sap, segnalazione di giocatori), 384325 (missione settimanale), 384296 (cavalcatura rinominata);
 * - foreverchanges.pro/patch-notes: danni base invariati, bevande, pozioni, Felblood Soul Bag, Sniper Shot, famigli.
 * NON è ufficiale: il thread degli hotfix (topic 2403040) la mattina del 23/12 era fermo al 18/12 e il tracker di Blizzard
 * aveva solo l'annuncio dei Maghi. foreverchanges attribuisce all'annuncio dei Maghi anche la linea di vista di Volley e
 * Blizzard, ma nel post non c'è: lasciata fuori.
 */
const WH_CHILI = "https://www.wowhead.com/forever/news/nerfs-to-dragonbreath-chili-and-oil-consumables-in-wow-forever-384329";
const WH_ARCANUM = "https://www.wowhead.com/forever/news/arcanum-of-rapidity-enchant-buffed-for-casters-in-wow-forever-hotfix-384328";
const WH_DMT = "https://www.wowhead.com/forever/news/another-solo-farm-bites-the-dust-rogue-dmt-nerfed-384327";
const WH_WEEKLY = "https://www.wowhead.com/forever/news/complete-stratholme-and-scholomance-for-this-weeks-gold-quest-in-wow-forever-384325";
const WH_MOUNT = "https://www.wowhead.com/forever/news/rare-mount-drop-from-hyjal-summit-renamed-in-wow-forever-384296";
const FC = "https://foreverchanges.pro/patch-notes";
const THREAD = "https://us.forums.blizzard.com/en/wow/t/2403040/29";
const MAGE_SLUG = "mage-tuning-december-22-fireball-pyroblast-arcane-damage-buffs";
const DMT_SLUG = "dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush";
const DEC1_SLUG = "hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions";

const item: NewsItem = {
  slug: "dragonbreath-chili-oils-nerf-arcanum-of-rapidity-dire-maul-sap-december-22",
  date: "2026-12-22",
  source: "site",
  topic: "news",
  image: media.newsHotfixesDec22.src,
  imageAlt: media.newsHotfixesDec22.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-races-classes"],
  title: n(
    "WoW Forever nerfs Dragonbreath Chili and weapon oils, Arcanum of Rapidity now gives casters haste",
    "WoW Forever: nerf a Dragonbreath Chili e oli, Arcanum of Rapidity ora dà celerità anche ai caster",
    "WoW Forever: nerf a Dragonbreath Chili y aceites; Arcanum of Rapidity ya da celeridad a los lanzadores",
  ),
  metaTitle: n(
    "WoW Forever 22 December: Chili and oils nerfed",
    "WoW Forever 22/12: nerf a Dragonbreath Chili e oli",
    "WoW Forever 22/12: nerf a Dragonbreath Chili",
  ),
  summary: n(
    "On 22 December 2026 WoW Forever changed several items without official notes, according to Wowhead. Dragonbreath Chili, Shadow Oil, Frost Oil and Arcane Infused Gem no longer gain damage from spell power, which mostly hits Enhancement Shamans and Protection and Retribution Paladins. The Arcanum of Rapidity enchant now gives 1% spell haste as well as 1% attack speed. In Dire Maul, players report that Cho'Rush the Observer is immune to Sap, which hurts the Rogue solo Tribute run.",
    "Il 22 dicembre 2026 in WoW Forever sono cambiati diversi oggetti senza note ufficiali, secondo Wowhead. Dragonbreath Chili, Shadow Oil, Frost Oil e Arcane Infused Gem non guadagnano più danni dallo spell power: ci perdono soprattutto gli Sciamani Enhancement e i Paladini Protection e Retribution. L'incantamento Arcanum of Rapidity ora dà l'1% di velocità di lancio oltre all'1% di velocità d'attacco. A Dire Maul i giocatori segnalano che Cho'Rush the Observer è immune a Sap, e il Tribute in solitaria dei Ladri diventa molto più difficile.",
    "El 22 de diciembre de 2026 cambiaron varios objetos de WoW Forever sin notas oficiales, según Wowhead. Dragonbreath Chili, Shadow Oil, Frost Oil y Arcane Infused Gem ya no ganan daño con el spell power, lo que afecta sobre todo a los Chamanes Enhancement y a los Paladines Protection y Retribution. El encantamiento Arcanum of Rapidity da ahora un 1% de velocidad de lanzamiento además del 1% de velocidad de ataque. En Dire Maul, los jugadores informan de que Cho'Rush the Observer es inmune a Sap, lo que complica mucho el Tribute en solitario de los Pícaros.",
  ),
  description: n(
    "WoW Forever, 22 December 2026: Dragonbreath Chili and oils lose spell power scaling, Arcanum of Rapidity gives spell haste, Dire Maul boss immune to Sap.",
    "WoW Forever, 22 dicembre 2026: Dragonbreath Chili e oli senza spell power, Arcanum of Rapidity utile ai caster, un boss di Dire Maul immune a Sap.",
    "WoW Forever, 22 de diciembre de 2026: Dragonbreath Chili y aceites sin spell power, Arcanum of Rapidity con celeridad y un jefe de Dire Maul inmune a Sap.",
  ),
  highlights: {
    en: [
      { label: "Nerf", text: "Dragonbreath Chili, Shadow Oil, Frost Oil and Arcane Infused Gem no longer scale with spell power", anchor: "consumables" },
      { label: "Buff", text: "Arcanum of Rapidity gives 1% spell haste too, on head and legs", anchor: "arcanum" },
      { label: "Dire Maul", text: "Cho'Rush reported immune to Sap, a blow to Rogue solo Tribute runs", anchor: "dire-maul" },
      { label: "Drinks", text: "Blessed Sunfruit Juice and others restore 25% more mana, per ForeverChanges", anchor: "other" },
      { label: "Weekly quest", text: "Stratholme (both sides) and Scholomance", anchor: "weekly" },
      { label: "Blizzard", text: "no notes for these changes as of 23 December", anchor: "official" },
    ],
    it: [
      { label: "Nerf", text: "Dragonbreath Chili, Shadow Oil, Frost Oil e Arcane Infused Gem non scalano più con lo spell power", anchor: "consumabili" },
      { label: "Buff", text: "Arcanum of Rapidity dà anche l'1% di velocità di lancio, su testa e gambe", anchor: "arcanum" },
      { label: "Dire Maul", text: "Cho'Rush segnalato immune a Sap: colpito il Tribute in solitaria dei Ladri", anchor: "dire-maul" },
      { label: "Bevande", text: "Blessed Sunfruit Juice e altre danno il 25% di mana in più, secondo ForeverChanges", anchor: "altro" },
      { label: "Missione settimanale", text: "Stratholme (i due lati) e Scholomance", anchor: "settimanale" },
      { label: "Blizzard", text: "nessuna nota su queste modifiche al 23 dicembre", anchor: "ufficiale" },
    ],
    es: [
      { label: "Nerf", text: "Dragonbreath Chili, Shadow Oil, Frost Oil y Arcane Infused Gem ya no escalan con el spell power", anchor: "consumibles" },
      { label: "Mejora", text: "Arcanum of Rapidity da también un 1% de velocidad de lanzamiento, en cabeza y piernas", anchor: "arcanum" },
      { label: "Dire Maul", text: "Cho'Rush sería inmune a Sap: golpe al Tribute en solitario de los Pícaros", anchor: "dire-maul" },
      { label: "Bebidas", text: "Blessed Sunfruit Juice y otras dan un 25% más de maná, según ForeverChanges", anchor: "otros" },
      { label: "Misión semanal", text: "Stratholme (los dos lados) y Scholomance", anchor: "semanal" },
      { label: "Blizzard", text: "sin notas sobre estos cambios a 23 de diciembre", anchor: "oficial" },
    ],
  },
  body: n(
    `These changes were found in the game by Wowhead, by players and by the fan site ForeverChanges. They were first seen on the American realms around the weekly reset of 22 December; European maintenance is on 23 December. Item, boss and spell names stay in English, as in the game.

## Dragonbreath Chili and oils: no more spell power {#consumables}

These effects go off on melee hits (or on a Hunter's shots), yet their damage grew with **spell power**. A spec that swings a weapon and also stacks spell power got far more out of them than the others. [Wowhead](${WH_CHILI}) lists the bonuses that were removed:

| Item | Effect | Spell power bonus before | Now |
|---|---|---|---|
| Dragonbreath Chili | Dragonbreath Chili | 100% | 0 |
| Arcane Infused Gem | Arcane Detonation | 100% | 0 |
| Shadow Oil | Shadow Bolt | 56% | 0 |
| Frost Oil | Frostbolt | 26.9% | 0 |
| Venomhide Poison | Venomhide Poison | 25% | 0 |

In Wowhead's reading the targets are **Enhancement Shamans, Protection Paladins and Retribution Paladins**. According to [ForeverChanges](${FC}) the base damage has not moved, so the consumables still work: they simply hit the same for everyone. The bonus is also gone from several weapon and set effects, including Zulian Slice, Serpent's Hiss, Bloodfang and Blessing of Shahram. Player spells with the same name, such as the Mage's Fireball, are not involved.

## Arcanum of Rapidity now works for casters {#arcanum}

Arcanum of Rapidity is the **head and leg enchant** from the Libram of Rapidity quest. Its text promised 1% haste, but it only raised melee and ranged attack speed. After the hotfix it also gives **1% spell haste**, and the enchant now reads "Haste +1%" instead of "Attack Speed +1%" ([Wowhead](${WH_ARCANUM})). With one on the head and one on the legs, a caster gets it twice.

Already had it? One player writes in the comments on Wowhead that the bonus only started working after taking the enchanted pieces off and putting them back on. It is a single report, but checking costs nothing.

## Dire Maul: Cho'Rush immune to Sap {#dire-maul}

Players report that **Cho'Rush the Observer** can no longer be hit by Sap. Rogues used it to keep him out of the fight and kill King Gordok alone, a run worth about 100 to 150 gold an hour according to [Wowhead](${WH_DMT}), which now calls it much harder, if not impossible with current gear. Druids and Hunters do not rely on Sap, so in theory nothing changes for them. Warder Stilgiss, in Blackrock Depths, has also been reported as immune.

It is one more solo gold farm closed, after the [Mage one in Shaper's Terrace](/en/news/${MAGE_SLUG}). The chest at the end of the run had already changed in November: see [how the Tribute loot works](/en/news/${DMT_SLUG}).

## Other changes found in the game {#other}

These come only from [ForeverChanges](${FC}), which reads the game data:

- **Drinks**: Blessed Sunfruit Juice and Bottled Alterac Spring Water restore 919 mana (was 735). They had been left out of the [25% increase of 1 December](/en/news/${DEC1_SLUG}). Foods that restore both health and mana get the same increase to mana.
- **Potions** (since 21 December): Dreamless Sleep Potion heals 1,500 (was 1,200) and Greater Dreamless Sleep Potion 2,624 (was 2,100).
- **Hunter**: the three ranks of Sniper Shot share one 15-second cooldown.
- **Warlock**: Felblood Soul Bag holds 36 Soul Shards (was 30).
- **Pets** (23 December): Hunter and Warlock pets also get their master's attack power against a type of creature, for example Argent Avenger's against Undead.

## This week's gold quest and a renamed mount {#weekly}

The weekly quest is **In Demand - Plague Records**: defeat Balnazzar and Baron Rivendare in Stratholme and Darkmaster Gandling in Scholomance ([Wowhead](${WH_WEEKLY})). It is the first time it asks for these dungeons.

The rare mount dropped by The Wild King in Hyjal Summit is now called **Mossmane Groverunner**; before, it was "Gray Druid Moose Mount". Wowhead's data put its drop rate at about 0.6% ([Wowhead](${WH_MOUNT})).

## What Blizzard says {#official}

As of the morning of 23 December, nothing about these changes: the [official hotfix thread](${THREAD}) stops at 18 December. The only announced change of the week is the [Mage buffs](/en/news/${MAGE_SLUG}). If notes arrive, we will update this article.`,
    `Queste modifiche le hanno trovate in gioco Wowhead, i giocatori e il sito fan ForeverChanges. Sono comparse prima sui reami americani, intorno al reset settimanale del 22 dicembre; la manutenzione europea è il 23 dicembre. I nomi di oggetti, boss e incantesimi restano in inglese, come nel gioco.

## Dragonbreath Chili e oli: via lo spell power {#consumabili}

Questi effetti scattano sui colpi in mischia (o sui tiri dei Cacciatori), ma i loro danni crescevano con lo **spell power**. Chi combatte con l'arma e accumula anche spell power ne ricavava molto più degli altri. [Wowhead](${WH_CHILI}) elenca i bonus tolti:

| Oggetto | Effetto | Bonus da spell power prima | Ora |
|---|---|---|---|
| Dragonbreath Chili | Dragonbreath Chili | 100% | 0 |
| Arcane Infused Gem | Arcane Detonation | 100% | 0 |
| Shadow Oil | Shadow Bolt | 56% | 0 |
| Frost Oil | Frostbolt | 26,9% | 0 |
| Venomhide Poison | Venomhide Poison | 25% | 0 |

Secondo Wowhead i bersagli sono gli **Sciamani Enhancement e i Paladini Protection e Retribution**. Per [ForeverChanges](${FC}) i danni base sono rimasti uguali: i consumabili funzionano ancora, solo che colpiscono allo stesso modo per tutti. Il bonus è sparito anche da diversi effetti di armi e set, tra cui Zulian Slice, Serpent's Hiss, Bloodfang e Blessing of Shahram. Gli incantesimi dei giocatori con lo stesso nome, come Fireball del Mago, non c'entrano.

## Arcanum of Rapidity ora serve anche ai caster {#arcanum}

Arcanum of Rapidity è l'**incantamento per testa e gambe** della missione Libram of Rapidity. Il testo prometteva l'1% di celerità, ma aumentava solo la velocità d'attacco in mischia e a distanza. Dopo l'hotfix dà anche l'**1% di velocità di lancio**, e sull'oggetto si legge «Haste +1%» al posto di «Attack Speed +1%» ([Wowhead](${WH_ARCANUM})). Con uno sulla testa e uno sulle gambe, un caster lo prende due volte.

Ce l'avevate già? Un giocatore scrive nei commenti di Wowhead che il bonus ha iniziato a funzionare solo dopo aver tolto e rimesso i pezzi incantati. È una sola segnalazione, ma controllare non costa niente.

## Dire Maul: Cho'Rush immune a Sap {#dire-maul}

I giocatori segnalano che **Cho'Rush the Observer** non si può più bloccare con Sap. I Ladri lo usavano per tenerlo fuori dallo scontro e uccidere King Gordok da soli, un giro da circa 100-150 monete d'oro all'ora secondo [Wowhead](${WH_DMT}), che ora lo considera molto più difficile, se non impossibile con l'equipaggiamento attuale. Druidi e Cacciatori non usano Sap, quindi in teoria per loro non cambia niente. Anche Warder Stilgiss, a Blackrock Depths, è segnalato come immune.

È un'altra farm d'oro in solitaria che si chiude, dopo [quella dei Maghi a Shaper's Terrace](/it/news/${MAGE_SLUG}). La cassa alla fine del giro era già cambiata a novembre: ecco [come funziona il bottino del Tribute](/it/news/${DMT_SLUG}).

## Le altre modifiche trovate in gioco {#altro}

Queste vengono solo da [ForeverChanges](${FC}), che legge i dati del gioco:

- **Bevande**: Blessed Sunfruit Juice e Bottled Alterac Spring Water danno 919 mana (prima 735). Erano rimaste fuori dall'[aumento del 25% del 1° dicembre](/it/news/${DEC1_SLUG}). I cibi che ridanno sia vita sia mana hanno lo stesso aumento sul mana.
- **Pozioni** (dal 21 dicembre): Dreamless Sleep Potion cura 1.500 (prima 1.200) e Greater Dreamless Sleep Potion 2.624 (prima 2.100).
- **Cacciatore**: i tre ranghi di Sniper Shot condividono un solo tempo di recupero di 15 secondi.
- **Stregone**: Felblood Soul Bag contiene 36 Soul Shard (prima 30).
- **Famigli** (23 dicembre): quelli di Cacciatori e Stregoni prendono anche il Potere d'attacco del padrone contro un tipo di creatura, per esempio quello di Argent Avenger contro i Non Morti.

## La missione settimanale e una cavalcatura rinominata {#settimanale}

La missione settimanale per l'oro è **In Demand - Plague Records**: bisogna sconfiggere Balnazzar e Baron Rivendare a Stratholme e Darkmaster Gandling a Scholomance ([Wowhead](${WH_WEEKLY})). È la prima volta che chiede questi dungeon.

La cavalcatura rara di The Wild King, a Hyjal Summit, ora si chiama **Mossmane Groverunner**; prima era «Gray Druid Moose Mount». Nei dati di Wowhead cade circa lo 0,6% delle volte ([Wowhead](${WH_MOUNT})).

## Cosa dice Blizzard {#ufficiale}

La mattina del 23 dicembre, niente su queste modifiche: il [thread ufficiale degli hotfix](${THREAD}) si ferma al 18 dicembre. L'unica modifica annunciata della settimana sono i [buff ai Maghi](/it/news/${MAGE_SLUG}). Se arrivano le note, aggiorneremo questo articolo.`,
    `Estos cambios los encontraron en el juego Wowhead, los jugadores y el sitio fan ForeverChanges. Aparecieron primero en los reinos americanos, en torno al reinicio semanal del 22 de diciembre; el mantenimiento europeo es el 23 de diciembre. Los nombres de objetos, jefes y hechizos se quedan en inglés, como en el juego.

## Dragonbreath Chili y aceites: adiós al spell power {#consumibles}

Estos efectos saltan con los golpes cuerpo a cuerpo (o con los disparos del Cazador), pero su daño crecía con el **spell power**. Quien pelea con el arma y además acumula spell power les sacaba mucho más que el resto. [Wowhead](${WH_CHILI}) enumera las bonificaciones retiradas:

| Objeto | Efecto | Bonificación por spell power antes | Ahora |
|---|---|---|---|
| Dragonbreath Chili | Dragonbreath Chili | 100% | 0 |
| Arcane Infused Gem | Arcane Detonation | 100% | 0 |
| Shadow Oil | Shadow Bolt | 56% | 0 |
| Frost Oil | Frostbolt | 26,9% | 0 |
| Venomhide Poison | Venomhide Poison | 25% | 0 |

Según Wowhead, los afectados son los **Chamanes Enhancement y los Paladines Protection y Retribution**. Para [ForeverChanges](${FC}) el daño base sigue igual: los consumibles todavía funcionan, solo que pegan lo mismo para todos. La bonificación desaparece también de varios efectos de armas y conjuntos, entre ellos Zulian Slice, Serpent's Hiss, Bloodfang y Blessing of Shahram. Los hechizos de los jugadores con el mismo nombre, como Fireball del Mago, no tienen nada que ver.

## Arcanum of Rapidity ya sirve a los lanzadores {#arcanum}

Arcanum of Rapidity es el **encantamiento de cabeza y piernas** de la misión Libram of Rapidity. Su texto prometía un 1% de celeridad, pero solo subía la velocidad de ataque cuerpo a cuerpo y a distancia. Tras la corrección da también un **1% de velocidad de lanzamiento**, y en el objeto se lee «Haste +1%» en lugar de «Attack Speed +1%» ([Wowhead](${WH_ARCANUM})). Con uno en la cabeza y otro en las piernas, un lanzador lo obtiene dos veces.

¿Ya lo teníais? Un jugador escribe en los comentarios de Wowhead que la bonificación solo empezó a funcionar tras quitarse y volver a ponerse las piezas encantadas. Es un único testimonio, pero comprobarlo no cuesta nada.

## Dire Maul: Cho'Rush, inmune a Sap {#dire-maul}

Los jugadores informan de que a **Cho'Rush the Observer** ya no se le puede aplicar Sap. Los Pícaros lo usaban para dejarlo fuera del combate y matar solos a King Gordok, un recorrido de unas 100-150 monedas de oro por hora según [Wowhead](${WH_DMT}), que ahora lo ve mucho más difícil, si no imposible con el equipo actual. Druidas y Cazadores no usan Sap, así que en teoría para ellos no cambia nada. Warder Stilgiss, en Blackrock Depths, también aparece como inmune en los informes.

Es otra granja de oro en solitario que se cierra, después de [la de los Magos en Shaper's Terrace](/es/news/${MAGE_SLUG}). El cofre del final ya había cambiado en noviembre: así [funciona el botín del Tribute](/es/news/${DMT_SLUG}).

## Otros cambios encontrados en el juego {#otros}

Estos vienen solo de [ForeverChanges](${FC}), que lee los datos del juego:

- **Bebidas**: Blessed Sunfruit Juice y Bottled Alterac Spring Water dan 919 de maná (antes 735). Se habían quedado fuera del [aumento del 25% del 1 de diciembre](/es/news/${DEC1_SLUG}). Las comidas que dan salud y maná reciben el mismo aumento en el maná.
- **Pociones** (desde el 21 de diciembre): Dreamless Sleep Potion cura 1.500 (antes 1.200) y Greater Dreamless Sleep Potion 2.624 (antes 2.100).
- **Cazador**: los tres rangos de Sniper Shot comparten un solo tiempo de reutilización de 15 segundos.
- **Brujo**: Felblood Soul Bag guarda 36 Soul Shards (antes 30).
- **Mascotas** (23 de diciembre): las de Cazadores y Brujos reciben también el poder de ataque de su amo contra un tipo de criatura, por ejemplo el de Argent Avenger contra los No-muertos.

## La misión semanal y una montura con otro nombre {#semanal}

La misión semanal de oro es **In Demand - Plague Records**: hay que derrotar a Balnazzar y Baron Rivendare en Stratholme y a Darkmaster Gandling en Scholomance ([Wowhead](${WH_WEEKLY})). Es la primera vez que pide estas mazmorras.

La montura rara de The Wild King, en Hyjal Summit, se llama ahora **Mossmane Groverunner**; antes era «Gray Druid Moose Mount». En los datos de Wowhead cae cerca del 0,6% de las veces ([Wowhead](${WH_MOUNT})).

## Qué dice Blizzard {#oficial}

La mañana del 23 de diciembre, nada sobre estos cambios: el [hilo oficial de correcciones](${THREAD}) se queda en el 18 de diciembre. El único cambio anunciado de la semana son las [mejoras al Mago](/es/news/${MAGE_SLUG}). Si llegan las notas, actualizaremos este artículo.`,
  ),
  faq: {
    en: [
      {
        q: "Was Dragonbreath Chili nerfed in WoW Forever?",
        a: "Yes. According to Wowhead, since 22 December 2026 its damage no longer grows with spell power; before, it gained 100% of it. ForeverChanges reports that its base damage is unchanged. Blizzard has not published notes about it.",
      },
      {
        q: "Does Arcanum of Rapidity work for casters in WoW Forever?",
        a: "Yes, since the hotfix of 22 December 2026: it gives 1% spell haste as well as 1% melee and ranged attack speed. It can go on both the head and the legs.",
      },
      {
        q: "Can Rogues still solo Dire Maul Tribute in WoW Forever?",
        a: "It is much harder: players report that since 22 December 2026 Cho'Rush the Observer is immune to Sap, the ability Rogues used to keep him out of the fight with King Gordok. Wowhead says it may be impossible with current gear.",
      },
      {
        q: "What is the weekly gold quest in WoW Forever this week?",
        a: "In the week of 22 December 2026 it is In Demand - Plague Records: defeat Balnazzar and Baron Rivendare in Stratholme and Darkmaster Gandling in Scholomance.",
      },
    ],
    it: [
      {
        q: "Dragonbreath Chili è stato nerfato in WoW Forever?",
        a: "Sì. Secondo Wowhead dal 22 dicembre 2026 i suoi danni non crescono più con lo spell power; prima ne guadagnava il 100%. ForeverChanges riporta che i danni base sono rimasti uguali. Blizzard non ha pubblicato note in proposito.",
      },
      {
        q: "Arcanum of Rapidity funziona per i caster in WoW Forever?",
        a: "Sì, dall'hotfix del 22 dicembre 2026: dà l'1% di velocità di lancio oltre all'1% di velocità d'attacco in mischia e a distanza. Si può mettere sia sulla testa sia sulle gambe.",
      },
      {
        q: "I Ladri possono ancora fare il Tribute di Dire Maul da soli in WoW Forever?",
        a: "È molto più difficile: i giocatori segnalano che dal 22 dicembre 2026 Cho'Rush the Observer è immune a Sap, l'abilità con cui i Ladri lo tenevano fuori dallo scontro con King Gordok. Secondo Wowhead potrebbe essere impossibile con l'equipaggiamento attuale.",
      },
      {
        q: "Qual è la missione settimanale per l'oro di WoW Forever questa settimana?",
        a: "Nella settimana del 22 dicembre 2026 è In Demand - Plague Records: sconfiggere Balnazzar e Baron Rivendare a Stratholme e Darkmaster Gandling a Scholomance.",
      },
    ],
    es: [
      {
        q: "¿Han debilitado Dragonbreath Chili en WoW Forever?",
        a: "Sí. Según Wowhead, desde el 22 de diciembre de 2026 su daño ya no crece con el spell power; antes ganaba el 100%. ForeverChanges indica que el daño base sigue igual. Blizzard no ha publicado notas al respecto.",
      },
      {
        q: "¿Arcanum of Rapidity sirve para lanzadores en WoW Forever?",
        a: "Sí, desde la corrección del 22 de diciembre de 2026: da un 1% de velocidad de lanzamiento además del 1% de velocidad de ataque cuerpo a cuerpo y a distancia. Se puede poner en la cabeza y en las piernas.",
      },
      {
        q: "¿Pueden los Pícaros seguir haciendo solos el Tribute de Dire Maul en WoW Forever?",
        a: "Es mucho más difícil: los jugadores informan de que desde el 22 de diciembre de 2026 Cho'Rush the Observer es inmune a Sap, la habilidad con la que los Pícaros lo dejaban fuera del combate con King Gordok. Según Wowhead, puede ser imposible con el equipo actual.",
      },
      {
        q: "¿Cuál es la misión semanal de oro de WoW Forever esta semana?",
        a: "En la semana del 22 de diciembre de 2026 es In Demand - Plague Records: derrotar a Balnazzar y Baron Rivendare en Stratholme y a Darkmaster Gandling en Scholomance.",
      },
    ],
  },
};

export default item;
