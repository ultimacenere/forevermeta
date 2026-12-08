import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Class tuning del 4 e del 7/12/2026. Fonti, lette il 5/12 dal JSON del forum US:
 * - "Class Tuning Incoming – December 4, 7" (topic 2438971, post 1 di Kaivax, 4/12 19:36 UTC, modificato alle 21:11;
 *   post 537 delle 21:13 UTC: corretto un refuso, una delle voci è Garrote).
 * - Voce "December 4, 2026" del thread degli hotfix (topic 2403040, post 19 di Kaivax, 5/12 02:13 UTC): conferma online
 *   solo le modifiche al Cacciatore, più Blackmaw Hold e "The Great Masquerade".
 * - "Subscription Purchase Issue - December 4" (topic 2439601, Kaivax, 5/12 02:01 UTC).
 * Aggiornata l'8/12: il post 20 del thread degli hotfix (Kaivax, 8/12 01:19 UTC) conferma online tutto il resto.
 */
const TUNING = "https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-december-4-7/2438971";
const HOTFIX = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-4-2026/2403040";
const PURCHASE = "https://us.forums.blizzard.com/en/wow/t/subscription-purchase-issue-december-4/2439601";

const item: NewsItem = {
  slug: "class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs",
  date: "2026-12-04",
  updated: "2026-12-08",
  source: "blizzard",
  topic: "news",
  url: TUNING,
  image: media.newsClassTuningDec4.src,
  imageAlt: media.newsClassTuningDec4.alt,
  guides: ["wow-forever-races-classes", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever class tuning of 4 and 7 December: Hunter damage down, Rogue, Paladin, Druid, Priest and Shaman up",
    "Classi di WoW Forever, bilanciamento del 4 e 7 dicembre: Cacciatore più debole, Ladro, Paladino e Druido su",
    "Ajuste de clases de WoW Forever del 4 y 7 de diciembre: Cazador a la baja, Pícaro, Paladín y Druida al alza",
  ),
  metaTitle: n(
    "WoW Forever class tuning 4-7 December: Hunter nerf",
    "Bilanciamento classi WoW Forever 4-7 dicembre",
    "Ajuste de clases WoW Forever 4-7 de diciembre",
  ),
  summary: n(
    "On 4 December 2026 Blizzard announced the first round of class tuning for level 60 in WoW Forever, in two hotfixes: 4 December and Monday 7 December. Hunters lose damage in every spec (Arcane Shot about -30%, Hunter's Mark 143 → 90 Ranged Attack Power, Volley gets a 30-second cooldown). Rogues, Paladin tanks and healers, Feral Druid tanks, Shadow Priests and Elemental and Enhancement Shamans get stronger. The Hunter changes went live on 4 December, all the others were confirmed live on 7 December.",
    "Il 4 dicembre 2026 Blizzard ha annunciato il primo giro di bilanciamento delle classi al livello 60 di WoW Forever, in due hotfix: 4 dicembre e lunedì 7 dicembre. Il Cacciatore perde danni in tutte le specializzazioni (Arcane Shot circa -30%, Hunter's Mark da 143 a 90 di Ranged Attack Power, Volley con 30 secondi di ricarica). Diventano più forti Ladro, Paladino tank e guaritore, Druido tank, Sacerdote Shadow e Sciamano Elemental ed Enhancement. Le modifiche al Cacciatore sono online dal 4 dicembre, tutte le altre sono confermate dalla nota del 7 dicembre.",
    "El 4 de diciembre de 2026 Blizzard anunció la primera ronda de ajustes de clases a nivel 60 en WoW Forever, en dos correcciones: el 4 de diciembre y el lunes 7 de diciembre. El Cazador pierde daño en todas las especializaciones (Arcane Shot cerca de -30%, Hunter's Mark de 143 a 90 de Ranged Attack Power, Volley con 30 segundos de reutilización). Se refuerzan el Pícaro, el Paladín tanque y sanador, el Druida tanque, el Sacerdote Shadow y el Chamán Elemental y Enhancement. Los cambios del Cazador están activos desde el 4 de diciembre y todos los demás, confirmados por la nota del 7 de diciembre.",
  ),
  description: n(
    "WoW Forever class tuning of 4 and 7 December 2026: Hunter damage nerfed, buffs to Rogue, Paladin, Druid tank, Shadow Priest and Shaman. All the numbers.",
    "Bilanciamento delle classi di WoW Forever del 4 e 7 dicembre 2026: Cacciatore indebolito, Ladro, Paladino, Druido tank, Sacerdote e Sciamano più forti.",
    "Ajuste de clases de WoW Forever del 4 y 7 de diciembre de 2026: Cazador debilitado, mejoras a Pícaro, Paladín, Druida tanque, Sacerdote y Chamán.",
  ),
  highlights: {
    en: [
      { label: "When", text: "all live: Hunter since 4 December, the rest confirmed on 7 December", anchor: "when" },
      { label: "Hunter", text: "Arcane Shot about -30%, Hunter's Mark and Trueshot Aura down to 90 RAP, Volley 30 s", anchor: "hunter" },
      { label: "Rogue", text: "Eviscerate +11%, Deadly Poison +35%, Hemorrhage 145% weapon damage", anchor: "rogue" },
      { label: "Tanks", text: "Righteous Fury threat 33% → 80%, Druid Natural Reaction and Thick Hide doubled", anchor: "paladin" },
      { label: "Casters", text: "Shadow Weaving 3% per stack, Call of Thunder halves Lightning Bolt mana cost", anchor: "priest-shaman" },
    ],
    it: [
      { label: "Quando", text: "tutto online: Cacciatore dal 4 dicembre, il resto confermato il 7", anchor: "quando" },
      { label: "Cacciatore", text: "Arcane Shot circa -30%, Hunter's Mark e Trueshot Aura a 90 RAP, Volley 30 s", anchor: "cacciatore" },
      { label: "Ladro", text: "Eviscerate +11%, Deadly Poison +35%, Hemorrhage al 145% dei danni dell'arma", anchor: "ladro" },
      { label: "Tank", text: "minaccia di Righteous Fury da 33% a 80%, Natural Reaction e Thick Hide del Druido raddoppiati", anchor: "paladino" },
      { label: "Incantatori", text: "Shadow Weaving al 3% per carica, Call of Thunder dimezza il mana di Lightning Bolt", anchor: "sacerdote-sciamano" },
    ],
    es: [
      { label: "Cuándo", text: "todo activo: Cazador desde el 4 de diciembre, el resto confirmado el 7", anchor: "cuando" },
      { label: "Cazador", text: "Arcane Shot cerca de -30%, Hunter's Mark y Trueshot Aura a 90 RAP, Volley 30 s", anchor: "cazador" },
      { label: "Pícaro", text: "Eviscerate +11%, Deadly Poison +35%, Hemorrhage al 145% del daño del arma", anchor: "picaro" },
      { label: "Tanques", text: "amenaza de Righteous Fury de 33% a 80%, Natural Reaction y Thick Hide del Druida duplicados", anchor: "paladin" },
      { label: "Lanzadores", text: "Shadow Weaving al 3% por acumulación, Call of Thunder reduce a la mitad el maná de Lightning Bolt", anchor: "sacerdote-chaman" },
    ],
  },
  body: n(
    `**Update of 8 December 2026.** All the changes in this article are live: Blizzard confirmed the second half in its [hotfix note of 7 December](/en/news/hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents), with the same figures.

On Friday 4 December 2026 at 19:36 UTC Kaivax published [Class Tuning Incoming – December 4, 7](${TUNING}) on the official forums: the first round of class balance since WoW Forever players started reaching level 60 in numbers. Blizzard says it is acting on its own data and on player feedback that matches it, and that the aim is to bring the classes that do too much and too little closer together, starting with the biggest outliers. Spell and talent names stay in English, as in the game.

## When the changes go live {#when}

The changes were split into **two hotfixes**: one on **4 December** and one on **Monday 7 December**, in all regions. The [hotfix note of 4 December](${HOTFIX}/19) (02:13 UTC on 5 December) confirmed **only the Hunter changes**; the [note of 7 December](${HOTFIX}/20) (01:19 UTC on 8 December) confirms **all the others**.

## Hunter: less damage in every spec {#hunter}

Blizzard is cutting the damage of all three Hunter specs, and says this also lowers their burst in PvP. Live since 4 December:

| Change | Before | Now |
|---|---|---|
| Arcane Shot damage (all ranks) | — | about -30% |
| Hunter's Mark, Ranged Attack Power at max rank | 143 | 90 |
| Trueshot Aura, Ranged Attack Power at max rank | 100 | 90 |
| Lone Wolf, damage without a pet | +20% | +15% |
| Volley | no cooldown | 30-second cooldown |
| Summon Hawk damage | — | about -25% |

**Strider Kick** now shares its cooldown with **Aimed Shot** and **Multi-Shot**; the tooltips will be updated in a later hotfix. Lower ranks of Hunter's Mark and Trueshot Aura drop in proportion. The Summon Hawk cut, Blizzard explains, undoes an unintended increase to pet damage that came with an earlier fix.

## Rogue: more damage across the board {#rogue}

For every spec: **Eviscerate +11%**, **Deadly Poison +35%**, **Instant Poison +20%**, **Garrote +18%** and **Rupture +18%**.

- **Assassination**: **Mutilate** deals 100% weapon damage (was 90%) and 50% more against poisoned targets (was 20%).
- **Combat**: **Aggression** raises Eviscerate and Sinister Strike damage by 10/20/30% (was 5/10/15%).
- **Subtlety**: **Hemorrhage** deals 145% weapon damage (was 100%), 210% with a dagger (was 145%), and raises the Rogue's Rupture and Garrote damage by 40% (was 15%). **Boot Knife** also cuts the cost of the next finishing move by 10 Energy when it triggers. The cap on damage stored by **Death Mark** goes up by 50%.

## Paladin: a real tank, and a stronger healer {#paladin}

- **Righteous Fury**: bonus to all threat raised to **80%** (was 33%).
- **Improved Righteous Fury**: 4/8/12% less damage taken while Righteous Fury is active (was 3/6/9%).
- **Seal of Fury** turns **100%** of its damage into an absorb (was 50%). Damage from Seal of Fury, Judgement of Fury and Holy Shield goes down by about 18%.
- **Holy**: **Holy Shock** base healing +20%; the benefits of **Oath of Light** grow by about 50%.

In short: the protection kit keeps threat and survival and loses some damage.

## Druid: the bear takes hits better {#druid}

- **Natural Reaction**: Dodge bonus 2/4/6/8/10% (was 1/2/3/4/5%).
- **Thick Hide**: armor per level 1/2/3 (was 0.66/1.33/2).
- **Lacerate**: weapon damage per stack 20% (was 10%).

At the same time Blizzard lowers the **threat multipliers** of the bear's attacks: Maul 1.2 (was 1.75), Lacerate weapon damage 1.5 and its damage over time 2.3 (both were 3.33), Primal Bite 2.1 (was 3). More dodge, armor and Lacerate damage, less threat per hit: the net effect on threat is not given.

## Priest and Shaman {#priest-shaman}

- **Shadow Priest**: **Shadow Weaving** gives 3% Shadow damage per stack (was 2%); **Improved Mind Flay** raises each following tick by 18/25% (was 10/20%).
- **Elemental Shaman**: **Call of Thunder** also halves the mana cost of Lightning Bolt and Chain Lightning; **Lightning Mastery** has a 2-minute cooldown (was 3).
- **Enhancement Shaman**: **Maelstrom Weapon** also gives 1/3/5/7/9% spell hit and raises Lightning Bolt damage by 3/6/9/12/15% per stack.

Mages, Warlocks and Warriors are not in the list. Blizzard expects **more tuning** as more players reach 60 and get better gear, and will announce it in advance.

## Also on 4 December {#also}

- **Blackmaw Hold**: Elder Bloodmane's **Purge** no longer removes player buffs.
- **"The Great Masquerade"**: Reginald Windsor is now immune to Sap and similar effects during the quest.
- **Game time**: for a few hours some players waited a long time between buying game time and seeing it on their account. Blizzard [says it is fixed](${PURCHASE}).

The talent texts in our [talent builder](/en/builder) do not yet show these numbers. For what to do once you hit the cap, see our [level 60 guide](/en/guides/wow-forever-level-60-endgame); the previous round of class changes is in our article on the [tuning of 10 November](/en/news/class-tuning-november-10).`,
    `**Aggiornamento dell'8 dicembre 2026.** Tutte le modifiche di questo articolo sono online: Blizzard ha confermato la seconda metà nella [nota degli hotfix del 7 dicembre](/it/news/hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents), con le stesse cifre.

Venerdì 4 dicembre 2026 alle 19:36 UTC Kaivax ha pubblicato nel forum ufficiale [Class Tuning Incoming – December 4, 7](${TUNING}): il primo giro di bilanciamento delle classi da quando i giocatori di WoW Forever arrivano in tanti al livello 60. Blizzard dice di muoversi sui suoi dati e sui commenti dei giocatori, che vanno nella stessa direzione, e di voler avvicinare le classi che fanno troppo e troppo poco, partendo da quelle più fuori scala. I nomi di abilità e talenti restano in inglese, come nel gioco.

## Quando arrivano le modifiche {#quando}

Le modifiche sono state divise in **due hotfix**: uno il **4 dicembre** e uno **lunedì 7 dicembre**, in tutte le regioni. La [nota degli hotfix del 4 dicembre](${HOTFIX}/19) (02:13 UTC del 5 dicembre) confermava **solo le modifiche al Cacciatore**; la [nota del 7 dicembre](${HOTFIX}/20) (01:19 UTC dell'8 dicembre) conferma **tutte le altre**.

## Cacciatore: meno danni in tutte le specializzazioni {#cacciatore}

Blizzard taglia i danni di tutte e tre le specializzazioni del Cacciatore, e dice che così cala anche il suo burst nel PvP. Online dal 4 dicembre:

| Modifica | Prima | Ora |
|---|---|---|
| Danni di Arcane Shot (tutti i ranghi) | — | circa -30% |
| Hunter's Mark, Ranged Attack Power al rango massimo | 143 | 90 |
| Trueshot Aura, Ranged Attack Power al rango massimo | 100 | 90 |
| Lone Wolf, danni senza famiglio | +20% | +15% |
| Volley | senza ricarica | 30 secondi di ricarica |
| Danni di Summon Hawk | — | circa -25% |

**Strider Kick** ora condivide la ricarica con **Aimed Shot** e **Multi-Shot**; le descrizioni verranno aggiornate in un hotfix successivo. I ranghi più bassi di Hunter's Mark e Trueshot Aura scendono in proporzione. Il taglio a Summon Hawk, spiega Blizzard, toglie un aumento non voluto dei danni dei famigli arrivato con una correzione precedente.

## Ladro: più danni dappertutto {#ladro}

Per tutte le specializzazioni: **Eviscerate +11%**, **Deadly Poison +35%**, **Instant Poison +20%**, **Garrote +18%** e **Rupture +18%**.

- **Assassination**: **Mutilate** fa il 100% dei danni dell'arma (era 90%) e il 50% in più ai bersagli avvelenati (era 20%).
- **Combat**: **Aggression** aumenta i danni di Eviscerate e Sinister Strike del 10/20/30% (era 5/10/15%).
- **Subtlety**: **Hemorrhage** fa il 145% dei danni dell'arma (era 100%), il 210% con un pugnale (era 145%), e aumenta del 40% i danni di Rupture e Garrote del Ladro (era 15%). **Boot Knife**, quando si attiva, riduce anche di 10 Energia il costo della prossima mossa finale. Il tetto dei danni accumulati da **Death Mark** sale del 50%.

## Paladino: un tank vero e un guaritore più forte {#paladino}

- **Righteous Fury**: bonus a tutta la minaccia portato all'**80%** (era 33%).
- **Improved Righteous Fury**: 4/8/12% di danni subiti in meno con Righteous Fury attiva (era 3/6/9%).
- **Seal of Fury** trasforma in assorbimento il **100%** dei suoi danni (era 50%). I danni di Seal of Fury, Judgement of Fury e Holy Shield calano di circa il 18%.
- **Holy**: cura di base di **Holy Shock** +20%; i benefici di **Oath of Light** crescono di circa il 50%.

In breve: il kit da tank tiene minaccia e sopravvivenza e perde un po' di danni.

## Druido: l'orso regge meglio i colpi {#druido}

- **Natural Reaction**: bonus a Dodge 2/4/6/8/10% (era 1/2/3/4/5%).
- **Thick Hide**: armatura per livello 1/2/3 (era 0,66/1,33/2).
- **Lacerate**: danni dell'arma per carica al 20% (era 10%).

Insieme Blizzard abbassa i **moltiplicatori di minaccia** degli attacchi dell'orso: Maul 1,2 (era 1,75), danni dell'arma di Lacerate 1,5 e suo danno nel tempo 2,3 (erano entrambi 3,33), Primal Bite 2,1 (era 3). Più schivata, armatura e danni di Lacerate, meno minaccia per colpo: l'effetto complessivo sulla minaccia non è indicato.

## Sacerdote e Sciamano {#sacerdote-sciamano}

- **Sacerdote Shadow**: **Shadow Weaving** dà il 3% di danni Shadow per carica (era 2%); **Improved Mind Flay** aumenta ogni tick successivo del 18/25% (era 10/20%).
- **Sciamano Elemental**: **Call of Thunder** dimezza anche il costo in mana di Lightning Bolt e Chain Lightning; **Lightning Mastery** ha 2 minuti di ricarica (erano 3).
- **Sciamano Enhancement**: **Maelstrom Weapon** dà anche l'1/3/5/7/9% di probabilità di colpire con gli incantesimi e aumenta i danni di Lightning Bolt del 3/6/9/12/15% per carica.

Mago, Stregone e Guerriero non sono nella lista. Blizzard prevede **altri bilanciamenti** man mano che più giocatori arrivano al 60 e trovano equipaggiamento migliore, e li annuncerà prima.

## Sempre il 4 dicembre {#anche}

- **Blackmaw Hold**: **Purge** dell'Elder Bloodmane non toglie più i buff dei giocatori.
- **"The Great Masquerade"**: Reginald Windsor è immune a Sap ed effetti simili durante la missione.
- **Tempo di gioco**: per qualche ora alcuni giocatori hanno aspettato a lungo fra l'acquisto del tempo di gioco e il suo arrivo sull'account. Blizzard [dice che è risolto](${PURCHASE}).

I testi dei talenti nel nostro [builder](/it/builder) non mostrano ancora queste cifre. Per cosa fare una volta al massimo livello c'è la nostra [guida al livello 60](/it/guides/wow-forever-level-60-endgame); il giro precedente di modifiche alle classi è nell'articolo sul [bilanciamento del 10 novembre](/it/news/class-tuning-november-10).`,
    `**Actualización del 8 de diciembre de 2026.** Todos los cambios de este artículo están activos: Blizzard confirmó la segunda mitad en la [nota de correcciones del 7 de diciembre](/es/news/hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents), con las mismas cifras.

El viernes 4 de diciembre de 2026 a las 19:36 UTC Kaivax publicó en los foros oficiales [Class Tuning Incoming – December 4, 7](${TUNING}): la primera ronda de equilibrio de clases desde que los jugadores de WoW Forever llegan en masa al nivel 60. Blizzard dice que actúa sobre sus datos y sobre los comentarios de los jugadores, que van en la misma dirección, y que quiere acercar las clases que hacen demasiado y demasiado poco, empezando por las más desfasadas. Los nombres de habilidades y talentos se quedan en inglés, como en el juego.

## Cuándo llegan los cambios {#cuando}

Los cambios se dividieron en **dos correcciones**: una el **4 de diciembre** y otra el **lunes 7 de diciembre**, en todas las regiones. La [nota de correcciones del 4 de diciembre](${HOTFIX}/19) (02:13 UTC del 5 de diciembre) confirmaba **solo los cambios del Cazador**; la [nota del 7 de diciembre](${HOTFIX}/20) (01:19 UTC del 8 de diciembre) confirma **todos los demás**.

## Cazador: menos daño en todas las especializaciones {#cazador}

Blizzard recorta el daño de las tres especializaciones del Cazador, y dice que así baja también su ráfaga en JcJ. Activo desde el 4 de diciembre:

| Cambio | Antes | Ahora |
|---|---|---|
| Daño de Arcane Shot (todos los rangos) | — | cerca de -30% |
| Hunter's Mark, Ranged Attack Power al rango máximo | 143 | 90 |
| Trueshot Aura, Ranged Attack Power al rango máximo | 100 | 90 |
| Lone Wolf, daño sin mascota | +20% | +15% |
| Volley | sin reutilización | 30 segundos de reutilización |
| Daño de Summon Hawk | — | cerca de -25% |

**Strider Kick** comparte ahora el tiempo de reutilización con **Aimed Shot** y **Multi-Shot**; las descripciones se actualizarán en una corrección posterior. Los rangos inferiores de Hunter's Mark y Trueshot Aura bajan en proporción. El recorte de Summon Hawk, explica Blizzard, quita un aumento no deseado del daño de las mascotas que llegó con un arreglo anterior.

## Pícaro: más daño en todo {#picaro}

Para todas las especializaciones: **Eviscerate +11%**, **Deadly Poison +35%**, **Instant Poison +20%**, **Garrote +18%** y **Rupture +18%**.

- **Assassination**: **Mutilate** hace el 100% del daño del arma (era 90%) y un 50% más a objetivos envenenados (era 20%).
- **Combat**: **Aggression** aumenta el daño de Eviscerate y Sinister Strike un 10/20/30% (era 5/10/15%).
- **Subtlety**: **Hemorrhage** hace el 145% del daño del arma (era 100%), el 210% con una daga (era 145%), y aumenta un 40% el daño de Rupture y Garrote del Pícaro (era 15%). **Boot Knife**, al activarse, también reduce en 10 de Energía el coste del siguiente remate. El tope de daño acumulado de **Death Mark** sube un 50%.

## Paladín: un tanque de verdad y un sanador más fuerte {#paladin}

- **Righteous Fury**: bonificación a toda la amenaza subida al **80%** (era 33%).
- **Improved Righteous Fury**: un 4/8/12% menos de daño recibido con Righteous Fury activa (era 3/6/9%).
- **Seal of Fury** convierte en absorción el **100%** de su daño (era 50%). El daño de Seal of Fury, Judgement of Fury y Holy Shield baja cerca de un 18%.
- **Holy**: sanación base de **Holy Shock** +20%; los beneficios de **Oath of Light** crecen cerca de un 50%.

En resumen: el kit de tanque gana amenaza y supervivencia y pierde algo de daño.

## Druida: el oso aguanta mejor los golpes {#druida}

- **Natural Reaction**: bonificación a Dodge 2/4/6/8/10% (era 1/2/3/4/5%).
- **Thick Hide**: armadura por nivel 1/2/3 (era 0,66/1,33/2).
- **Lacerate**: daño del arma por acumulación al 20% (era 10%).

A la vez Blizzard baja los **multiplicadores de amenaza** de los ataques del oso: Maul 1,2 (era 1,75), daño del arma de Lacerate 1,5 y su daño en el tiempo 2,3 (ambos eran 3,33), Primal Bite 2,1 (era 3). Más esquiva, armadura y daño de Lacerate, menos amenaza por golpe: el efecto total sobre la amenaza no se indica.

## Sacerdote y Chamán {#sacerdote-chaman}

- **Sacerdote Shadow**: **Shadow Weaving** da un 3% de daño Shadow por acumulación (era 2%); **Improved Mind Flay** aumenta cada tic siguiente un 18/25% (era 10/20%).
- **Chamán Elemental**: **Call of Thunder** también reduce a la mitad el coste de maná de Lightning Bolt y Chain Lightning; **Lightning Mastery** tiene 2 minutos de reutilización (eran 3).
- **Chamán Enhancement**: **Maelstrom Weapon** también da un 1/3/5/7/9% de probabilidad de golpe con hechizos y aumenta el daño de Lightning Bolt un 3/6/9/12/15% por acumulación.

Mago, Brujo y Guerrero no están en la lista. Blizzard prevé **más ajustes** a medida que más jugadores lleguen al 60 y consigan mejor equipo, y los anunciará antes.

## También el 4 de diciembre {#tambien}

- **Blackmaw Hold**: **Purge** del Elder Bloodmane ya no quita los bufos de los jugadores.
- **"The Great Masquerade"**: Reginald Windsor es inmune a Sap y efectos parecidos durante la misión.
- **Tiempo de juego**: durante unas horas algunos jugadores esperaron mucho entre la compra del tiempo de juego y su llegada a la cuenta. Blizzard [dice que está resuelto](${PURCHASE}).

Los textos de los talentos de nuestro [constructor](/es/builder) todavía no muestran estas cifras. Para saber qué hacer al llegar al nivel máximo está nuestra [guía del nivel 60](/es/guides/wow-forever-level-60-endgame); la ronda anterior de cambios de clases está en el artículo sobre el [ajuste del 10 de noviembre](/es/news/class-tuning-november-10).`,
  ),
  faq: {
    en: [
      {
        q: "Were Hunters nerfed in WoW Forever?",
        a: "Yes. A hotfix of 4 December 2026 lowered the damage of all Hunter specs: Arcane Shot about -30%, Hunter's Mark from 143 to 90 Ranged Attack Power, Trueshot Aura from 100 to 90, Lone Wolf from 20% to 15%, Volley with a 30-second cooldown and Summon Hawk about -25%.",
      },
      {
        q: "When did the WoW Forever class tuning of December go live?",
        a: "In two hotfixes, on 4 December and on Monday 7 December 2026, in all regions. The Hunter changes went live first; Blizzard's note of 7 December confirms that all the others are live too.",
      },
      {
        q: "Which classes got stronger in the December tuning?",
        a: "Rogue (Eviscerate +11%, Deadly Poison +35%, Garrote and Rupture +18%), Paladin tank and Holy (Righteous Fury threat 80%, Holy Shock +20%), Feral Druid tank (more dodge and armor), Shadow Priest (Shadow Weaving 3% per stack) and Elemental and Enhancement Shaman.",
      },
      {
        q: "Were Mages, Warlocks or Warriors changed?",
        a: "No. They are not in Blizzard's list of 4 December 2026. Blizzard says more tuning will come as players reach 60 and get better gear.",
      },
    ],
    it: [
      {
        q: "Il Cacciatore è stato indebolito in WoW Forever?",
        a: "Sì. Un hotfix del 4 dicembre 2026 ha abbassato i danni di tutte le specializzazioni del Cacciatore: Arcane Shot circa -30%, Hunter's Mark da 143 a 90 di Ranged Attack Power, Trueshot Aura da 100 a 90, Lone Wolf dal 20% al 15%, Volley con 30 secondi di ricarica e Summon Hawk circa -25%.",
      },
      {
        q: "Quando è arrivato il bilanciamento delle classi di dicembre in WoW Forever?",
        a: "In due hotfix, il 4 dicembre e lunedì 7 dicembre 2026, in tutte le regioni. Prima è toccato al Cacciatore; la nota di Blizzard del 7 dicembre conferma che anche tutte le altre modifiche sono online.",
      },
      {
        q: "Quali classi diventano più forti con il bilanciamento di dicembre?",
        a: "Ladro (Eviscerate +11%, Deadly Poison +35%, Garrote e Rupture +18%), Paladino tank e Holy (minaccia di Righteous Fury all'80%, Holy Shock +20%), Druido tank (più schivata e armatura), Sacerdote Shadow (Shadow Weaving al 3% per carica) e Sciamano Elemental ed Enhancement.",
      },
      {
        q: "Mago, Stregone o Guerriero sono stati modificati?",
        a: "No. Non sono nella lista di Blizzard del 4 dicembre 2026. Blizzard dice che arriveranno altri bilanciamenti man mano che i giocatori arrivano al 60 e trovano equipaggiamento migliore.",
      },
    ],
    es: [
      {
        q: "¿Han debilitado al Cazador en WoW Forever?",
        a: "Sí. Una corrección del 4 de diciembre de 2026 bajó el daño de todas las especializaciones del Cazador: Arcane Shot cerca de -30%, Hunter's Mark de 143 a 90 de Ranged Attack Power, Trueshot Aura de 100 a 90, Lone Wolf del 20% al 15%, Volley con 30 segundos de reutilización y Summon Hawk cerca de -25%.",
      },
      {
        q: "¿Cuándo llegó el ajuste de clases de diciembre a WoW Forever?",
        a: "En dos correcciones, el 4 de diciembre y el lunes 7 de diciembre de 2026, en todas las regiones. Primero llegaron los cambios del Cazador; la nota de Blizzard del 7 de diciembre confirma que todos los demás también están activos.",
      },
      {
        q: "¿Qué clases se refuerzan con el ajuste de diciembre?",
        a: "Pícaro (Eviscerate +11%, Deadly Poison +35%, Garrote y Rupture +18%), Paladín tanque y Holy (amenaza de Righteous Fury al 80%, Holy Shock +20%), Druida tanque (más esquiva y armadura), Sacerdote Shadow (Shadow Weaving al 3% por acumulación) y Chamán Elemental y Enhancement.",
      },
      {
        q: "¿Han cambiado el Mago, el Brujo o el Guerrero?",
        a: "No. No están en la lista de Blizzard del 4 de diciembre de 2026. Blizzard dice que habrá más ajustes a medida que los jugadores lleguen al 60 y consigan mejor equipo.",
      },
    ],
  },
};

export default item;
