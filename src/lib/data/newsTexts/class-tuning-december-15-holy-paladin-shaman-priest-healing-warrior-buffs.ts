import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Bilanciamento annunciato per il 15/12/2026. Fonte, letta il 12/12 mattina:
 * - "WoW Forever Class Tuning Incoming - December 15" (topic US 2447984, Kaivax): post 1 delle 05:55 UTC del 12/12
 *   (Paladino, Sacerdote, Sciamano), post 2 delle 05:56 UTC (Guerriero).
 * - versione europea dello stesso annuncio (topic EU 650314, letta il 13/12): titolo con "16 December", quindi in Europa
 *   il 16/12, giorno della manutenzione settimanale. Aggiunta il 13/12 con `updated`.
 * Confermato online il 15/12 21:50 UTC (post 26 del thread 2403040), con in più la ricarica di Spearing Strike da 20 a
 * 15 secondi. Aggiornata il 16/12.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-class-tuning-incoming-december-15/2447984";
const POST_EU = "https://eu.forums.blizzard.com/en/wow/t/wow-forever-class-tuning-incoming-16-december/650314";
const LIVE_SLUG = "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
const POST_WARRIOR = `${POST}/2`;
const DEC4_SLUG = "class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs";
const DEC11_SLUG = "hotfixes-december-11-flask-elixir-costs-anara-chillwind-undermine-crate";

const item: NewsItem = {
  slug: "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs",
  date: "2026-12-12",
  updated: "2026-12-16",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsClassTuningDec15.src,
  imageAlt: media.newsClassTuningDec15.alt,
  guides: ["wow-forever-races-classes", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever class tuning of 15 December: stronger Paladin, Shaman and Priest healing, and Warrior buffs",
    "Classi di WoW Forever, modifiche del 15 dicembre: cure più forti per tre classi e Guerriero potenziato",
    "Clases de WoW Forever, cambios del 15 de diciembre: más sanación para tres clases y mejoras al Guerrero",
  ),
  metaTitle: n(
    "WoW Forever class tuning 15 December: healers, Warrior",
    "Classi WoW Forever 15 dicembre: guaritori e Guerriero",
    "Clases WoW Forever 15 de diciembre: sanadores",
  ),
  summary: n(
    "The WoW Forever class tuning announced on 12 December 2026 is live: Blizzard confirmed it in the hotfix notes of 15 December, and in Europe it was planned for the maintenance of 16 December. Paladin, Priest and Shaman get stronger healing at level 60: Holy Shock and Penance base healing +100%, Riptide cooldown from 12 to 8 seconds. Warriors get Mortal Strike at 150% weapon damage instead of 100% and a Spearing Strike that generates 15 Rage, with a 15-second cooldown.",
    "Le modifiche alle classi di WoW Forever annunciate il 12 dicembre 2026 sono attive: Blizzard le ha confermate nelle note degli hotfix del 15 dicembre, e in Europa erano previste con la manutenzione del 16. Paladino, Sacerdote e Sciamano curano di più al livello 60: cure di base di Holy Shock e Penance +100%, ricarica di Riptide da 12 a 8 secondi. Il Guerriero ha Mortal Strike al 150% dei danni dell'arma invece del 100% e uno Spearing Strike che genera 15 di Ira, con 15 secondi di ricarica.",
    "Los cambios de clases de WoW Forever anunciados el 12 de diciembre de 2026 están activos: Blizzard los confirmó en las notas de correcciones del 15 de diciembre, y en Europa estaban previstos para el mantenimiento del 16. Paladín, Sacerdote y Chamán sanan más a nivel 60: sanación base de Holy Shock y Penance +100%, reutilización de Riptide de 12 a 8 segundos. El Guerrero tiene Mortal Strike al 150% del daño del arma en vez del 100% y un Spearing Strike que genera 15 de Ira, con 15 segundos de reutilización.",
  ),
  description: n(
    "WoW Forever class tuning of 15 December 2026, now live: Holy Paladin, Priest and Shaman healing buffs, Warrior changes to Mortal Strike and Enrage.",
    "Modifiche alle classi di WoW Forever attive dal 15/12/2026: cure di Paladino, Sacerdote e Sciamano, Mortal Strike ed Enrage del Guerriero.",
    "Cambios de clases de WoW Forever activos desde el 15/12/2026: sanación de Paladín, Sacerdote y Chamán, Mortal Strike y Enrage del Guerrero.",
  ),
  highlights: {
    en: [
      { label: "When", text: "live: 15 December in the Americas, 16 December in Europe", anchor: "when" },
      { label: "Paladin", text: "Holy Shock base healing +100%, Illumination refunds 70%", anchor: "paladin" },
      { label: "Priest", text: "Penance base healing +100%, Power Infusion also on yourself", anchor: "priest" },
      { label: "Shaman", text: "Riptide every 8 seconds, faster Healing Wave and Chain Heal", anchor: "shaman" },
      { label: "Warrior", text: "Mortal Strike at 150% weapon damage, Enrage up to 25%", anchor: "warrior" },
    ],
    it: [
      { label: "Quando", text: "attive: 15 dicembre in America, 16 dicembre in Europa", anchor: "quando" },
      { label: "Paladino", text: "cure di base di Holy Shock +100%, Illumination rende il 70%", anchor: "paladino" },
      { label: "Sacerdote", text: "cure di base di Penance +100%, Power Infusion anche su di sé", anchor: "sacerdote" },
      { label: "Sciamano", text: "Riptide ogni 8 secondi, Healing Wave e Chain Heal più veloci", anchor: "sciamano" },
      { label: "Guerriero", text: "Mortal Strike al 150% dei danni dell'arma, Enrage fino al 25%", anchor: "guerriero" },
    ],
    es: [
      { label: "Cuándo", text: "activos: 15 de diciembre en América, 16 de diciembre en Europa", anchor: "cuando" },
      { label: "Paladín", text: "sanación base de Holy Shock +100%, Illumination devuelve el 70%", anchor: "paladin" },
      { label: "Sacerdote", text: "sanación base de Penance +100%, Power Infusion también sobre ti", anchor: "sacerdote" },
      { label: "Chamán", text: "Riptide cada 8 segundos, Healing Wave y Chain Heal más rápidos", anchor: "chaman" },
      { label: "Guerrero", text: "Mortal Strike al 150% del daño del arma, Enrage hasta el 25%", anchor: "guerrero" },
    ],
  },
  body: n(
    `Kaivax published [the list for 15 December](${POST}) on the official forums on 12 December at 05:55 UTC, just over two days after the raids opened. It has two parts: healing for three classes, and [the Warrior](${POST_WARRIOR}). Spell and talent names stay in English, as in the game.

## When the changes arrive {#when}

**Update of 16 December 2026.** The changes are live: Blizzard confirmed them in the [hotfix notes of 15 December](/en/news/${LIVE_SLUG}). In Europe they were planned for the maintenance of **16 December**, as the title of the [European post](${POST_EU}) says. The figures match the announcement, with one addition: Spearing Strike has a 15-second cooldown instead of 20.

The reason differs between the two parts. According to Blizzard, Paladin, Priest and Shaman **have fallen behind as healers in group content at maximum level**. The Warrior needs help **above all in PvP**, where several abilities do less than they should.

## Paladin: Holy Shock heals for double {#paladin}

| Spell or talent | Before | From 15 December |
| --- | --- | --- |
| **Holy Shock** | – | base healing +100%, before spell power |
| **Oath of Light**, bonus to Holy Shock at level 60 | 345 | 600 |
| **Oath of Light**, bonus to Flash of Light at level 60 | 175 | 350 |
| **Oath of Light**, cost | Mana | free |
| **Illumination**, base mana refunded | 50% | 70% |
| **Light's Vigil**, mana cost | – | -20% on all ranks |

**Infusion of Light** loses its charges: Holy Light is 1 second faster for the full 15 seconds, not just for one cast.

## Priest: Penance and Power Word: Shield {#priest}

- **Penance**: base healing +100%.
- **Soul Warding**: the discount on Power Word: Shield goes from 15% to **60%**.
- **Power Infusion**: it now always affects the Priest as well as the chosen target, and Power Word: Shield benefits from it.

Lower ranks of Power Word: Shield already absorb more since the [hotfixes of 11 December](/en/news/${DEC11_SLUG}).

## Shaman: Riptide every 8 seconds {#shaman}

| Spell or talent | Before | From 15 December |
| --- | --- | --- |
| **Riptide**, cooldown | 12 seconds | 8 seconds |
| **Riptide**, spell power per tick | 10% | 20% |
| **Riptide**, bonus to Chain Heal | 25% | 50% |
| **Tidal Focus**, cheaper healing spells | 1/2/3/4/5% | 2/4/6/8/10% |
| **Mana Tide Totem**, mana granted | – | +25% |

Riptide also heals once as soon as it is applied. **Purification** gains a second effect: Healing Wave and Chain Heal are 0.1 to 0.5 seconds faster, depending on the rank.

## Warrior: Arms, Fury and Protection {#warrior}

- **Mortal Strike** (Arms): **150%** weapon damage instead of 100%.
- **Spearing Strike** (Arms): it **generates 15 Rage** instead of costing 15. Its increased damage also applies to targets with an active shield against Physical damage, such as Ice Barrier, Mana Shield, Power Word: Shield or Templar's Bulwark.
- **Enrage** (Fury): when you take a damaging attack you have a 30% chance of 2/4/6/8/10% more Physical damage; when you take a critical strike the bonus is certain and rises to **5/10/15/20/25%**. It lasts 12 seconds. The weaker version replaces the stronger one only when less than 3 seconds are left.
- **Iron Will** (Protection): the same 15% shorter Fear and Stun effects now cost **3 points instead of 5**.

## What to check in your build {#before}

Our reading: Warriors with Iron Will have two points to move, and Holy Paladins will probably rely more on Holy Shock. The previous round is in our article on the [class tuning of 4 and 7 December](/en/news/${DEC4_SLUG}); for classes and races, see the [class guide](/en/guides/wow-forever-races-classes).`,
    `Kaivax ha pubblicato [la lista del 15 dicembre](${POST}) sul forum ufficiale il 12 dicembre alle 6:55 italiane, poco più di due giorni dopo l'apertura delle incursioni. Le parti sono due: le cure di tre classi e [il Guerriero](${POST_WARRIOR}). I nomi di abilità e talenti restano in inglese, come nel gioco.

## Quando arrivano le modifiche {#quando}

**Aggiornamento del 16 dicembre 2026.** Le modifiche sono attive: Blizzard le ha confermate nelle [note degli hotfix del 15 dicembre](/it/news/${LIVE_SLUG}). In Europa erano previste con la manutenzione del **16 dicembre**, come dice il titolo del [post europeo](${POST_EU}). Le cifre corrispondono all'annuncio, con un'aggiunta: Spearing Strike ha 15 secondi di ricarica invece di 20.

Il motivo cambia tra le due parti. Secondo Blizzard, Paladino, Sacerdote e Sciamano **sono rimasti indietro come guaritori nei contenuti di gruppo al livello massimo**. Il Guerriero ha bisogno di una mano **soprattutto nel PvP**, dove varie abilità rendono meno del dovuto.

## Paladino: Holy Shock cura il doppio {#paladino}

| Abilità o talento | Prima | Dal 15 dicembre |
| --- | --- | --- |
| **Holy Shock** | – | cure di base +100%, prima dello spell power |
| **Oath of Light**, bonus a Holy Shock al livello 60 | 345 | 600 |
| **Oath of Light**, bonus a Flash of Light al livello 60 | 175 | 350 |
| **Oath of Light**, costo | Mana | gratis |
| **Illumination**, mana di base restituito | 50% | 70% |
| **Light's Vigil**, costo in mana | – | -20% a tutti i gradi |

**Infusion of Light** non ha più cariche: Holy Light è più veloce di 1 secondo per tutti i 15 secondi, non per un solo lancio.

## Sacerdote: Penance e Power Word: Shield {#sacerdote}

- **Penance**: cure di base +100%.
- **Soul Warding**: lo sconto su Power Word: Shield passa dal 15% al **60%**.
- **Power Infusion**: ora agisce sempre anche sul Sacerdote, oltre che sul bersaglio scelto, e potenzia anche Power Word: Shield.

I gradi bassi di Power Word: Shield assorbono già di più dagli [hotfix dell'11 dicembre](/it/news/${DEC11_SLUG}).

## Sciamano: Riptide ogni 8 secondi {#sciamano}

| Abilità o talento | Prima | Dal 15 dicembre |
| --- | --- | --- |
| **Riptide**, ricarica | 12 secondi | 8 secondi |
| **Riptide**, spell power per ogni cura | 10% | 20% |
| **Riptide**, bonus a Chain Heal | 25% | 50% |
| **Tidal Focus**, sconto sulle cure | 1/2/3/4/5% | 2/4/6/8/10% |
| **Mana Tide Totem**, mana restituito | – | +25% |

Riptide inoltre cura una volta appena applicato. **Purification** ha un secondo effetto: Healing Wave e Chain Heal si lanciano da 0,1 a 0,5 secondi più in fretta, secondo il grado.

## Guerriero: Arms, Fury e Protection {#guerriero}

- **Mortal Strike** (Arms): **150%** dei danni dell'arma invece del 100%.
- **Spearing Strike** (Arms): **genera 15 di Ira** invece di costarne 15. I danni aumentati valgono anche contro chi ha uno scudo attivo dai danni fisici, come Ice Barrier, Mana Shield, Power Word: Shield o Templar's Bulwark.
- **Enrage** (Fury): quando si subisce un attacco c'è il 30% di probabilità di fare il 2/4/6/8/10% di danni fisici in più; quando si subisce un colpo critico il bonus è sicuro e sale al **5/10/15/20/25%**. Dura 12 secondi. La versione debole sostituisce quella forte solo se a questa restano meno di 3 secondi.
- **Iron Will** (Protection): la stessa riduzione del 15% della durata di paura e stordimento costa **3 punti invece di 5**.

## Cosa controllare nella tua build {#prima}

Lettura nostra: chi gioca un Guerriero con Iron Will ha due punti da spostare, e il Paladino guaritore userà probabilmente di più Holy Shock. Il giro precedente è nella news sul [bilanciamento del 4 e 7 dicembre](/it/news/${DEC4_SLUG}); per classi e razze c'è la [guida alle classi](/it/guides/wow-forever-races-classes).`,
    `Kaivax publicó [la lista del 15 de diciembre](${POST}) en el foro oficial el 12 de diciembre a las 05:55 UTC, poco más de dos días después de abrir las bandas. Tiene dos partes: la sanación de tres clases y [el Guerrero](${POST_WARRIOR}). Los nombres de hechizos y talentos se quedan en inglés.

## Cuándo llegan los cambios {#cuando}

**Actualización del 16 de diciembre de 2026.** Los cambios están activos: Blizzard los confirmó en las [notas de correcciones del 15 de diciembre](/es/news/${LIVE_SLUG}). En Europa estaban previstos para el mantenimiento del **16 de diciembre**, como dice el título del [mensaje europeo](${POST_EU}). Las cifras coinciden con el anuncio, con un añadido: Spearing Strike tiene 15 segundos de reutilización en vez de 20.

El motivo cambia entre las dos partes. Según Blizzard, Paladín, Sacerdote y Chamán **se han quedado atrás como sanadores en el contenido de grupo a nivel máximo**. El Guerrero necesita ayuda **sobre todo en JcJ**, donde varias habilidades rinden menos de lo debido.

## Paladín: Holy Shock sana el doble {#paladin}

| Hechizo o talento | Antes | Desde el 15 de diciembre |
| --- | --- | --- |
| **Holy Shock** | – | sanación base +100%, antes del poder con hechizos |
| **Oath of Light**, bonificación a Holy Shock a nivel 60 | 345 | 600 |
| **Oath of Light**, bonificación a Flash of Light a nivel 60 | 175 | 350 |
| **Oath of Light**, coste | Maná | gratis |
| **Illumination**, maná base devuelto | 50% | 70% |
| **Light's Vigil**, coste de maná | – | -20% en todos los rangos |

**Infusion of Light** ya no tiene cargas: Holy Light es 1 segundo más rápido durante los 15 segundos completos, no solo en un lanzamiento.

## Sacerdote: Penance y Power Word: Shield {#sacerdote}

- **Penance**: sanación base +100%.
- **Soul Warding**: el descuento de Power Word: Shield pasa del 15% al **60%**.
- **Power Infusion**: ahora afecta siempre también al Sacerdote, además del objetivo elegido, y mejora Power Word: Shield.

Los rangos bajos de Power Word: Shield ya absorben más desde las [correcciones del 11 de diciembre](/es/news/${DEC11_SLUG}).

## Chamán: Riptide cada 8 segundos {#chaman}

| Hechizo o talento | Antes | Desde el 15 de diciembre |
| --- | --- | --- |
| **Riptide**, reutilización | 12 segundos | 8 segundos |
| **Riptide**, poder con hechizos por tic | 10% | 20% |
| **Riptide**, bonificación a Chain Heal | 25% | 50% |
| **Tidal Focus**, descuento en sanaciones | 1/2/3/4/5% | 2/4/6/8/10% |
| **Mana Tide Totem**, maná otorgado | – | +25% |

Además, Riptide sana una vez nada más aplicarse. **Purification** gana un segundo efecto: Healing Wave y Chain Heal se lanzan entre 0,1 y 0,5 segundos más rápido, según el rango.

## Guerrero: Arms, Fury y Protection {#guerrero}

- **Mortal Strike** (Arms): **150%** del daño del arma en vez del 100%.
- **Spearing Strike** (Arms): **genera 15 de Ira** en vez de costar 15. Su daño aumentado vale también contra objetivos con un escudo activo contra daño físico, como Ice Barrier, Mana Shield, Power Word: Shield o Templar's Bulwark.
- **Enrage** (Fury): al recibir un ataque hay un 30% de probabilidad de hacer un 2/4/6/8/10% más de daño físico; al recibir un golpe crítico la bonificación es segura y sube al **5/10/15/20/25%**. Dura 12 segundos. La versión débil solo sustituye a la fuerte si a esta le quedan menos de 3 segundos.
- **Iron Will** (Protection): la misma reducción del 15% en la duración de miedos y aturdimientos cuesta **3 puntos en vez de 5**.

## Qué revisar en tu build {#antes}

Nuestra lectura: los Guerreros con Iron Will tienen dos puntos que mover, y el Paladín sanador usará probablemente más Holy Shock. La ronda anterior está en la noticia sobre el [ajuste del 4 y 7 de diciembre](/es/news/${DEC4_SLUG}); para clases y razas tienes la [guía de clases](/es/guides/wow-forever-races-classes).`,
  ),
  faq: {
    en: [
      {
        q: "Is the WoW Forever class tuning of 15 December live?",
        a: "Yes. Blizzard confirmed it in the hotfix notes of 15 December 2026; in Europe it was planned for the maintenance of 16 December.",
      },
      {
        q: "Which healers get buffed in WoW Forever?",
        a: "Paladin, Priest and Shaman. Holy Shock and Penance get +100% base healing, and Riptide has an 8-second cooldown instead of 12. Druids are not in the announcement.",
      },
      {
        q: "What changes for Warriors on 15 December?",
        a: "Mortal Strike deals 150% weapon damage instead of 100%, Spearing Strike generates 15 Rage, Enrage gives up to 25% more Physical damage after a critical strike taken, and Iron Will costs 3 points instead of 5.",
      },
    ],
    it: [
      {
        q: "Le modifiche alle classi di WoW Forever del 15 dicembre sono attive?",
        a: "Sì. Blizzard le ha confermate nelle note degli hotfix del 15 dicembre 2026; in Europa erano previste con la manutenzione del 16 dicembre.",
      },
      {
        q: "Quali guaritori vengono potenziati in WoW Forever?",
        a: "Paladino, Sacerdote e Sciamano. Holy Shock e Penance hanno +100% di cure di base e Riptide si ricarica in 8 secondi invece di 12. Il Druido non è nell'annuncio.",
      },
      {
        q: "Cosa cambia per il Guerriero il 15 dicembre?",
        a: "Mortal Strike fa il 150% dei danni dell'arma invece del 100%, Spearing Strike genera 15 di Ira, Enrage dà fino al 25% di danni fisici in più dopo un critico subito e Iron Will costa 3 punti invece di 5.",
      },
    ],
    es: [
      {
        q: "¿Están activos los cambios de clases de WoW Forever del 15 de diciembre?",
        a: "Sí. Blizzard los confirmó en las notas de correcciones del 15 de diciembre de 2026; en Europa estaban previstos para el mantenimiento del 16 de diciembre.",
      },
      {
        q: "¿Qué sanadores mejoran en WoW Forever?",
        a: "Paladín, Sacerdote y Chamán. Holy Shock y Penance tienen +100% de sanación base y Riptide se reutiliza cada 8 segundos en vez de 12. El Druida no aparece en el anuncio.",
      },
      {
        q: "¿Qué cambia para el Guerrero el 15 de diciembre?",
        a: "Mortal Strike hace el 150% del daño del arma en vez del 100%, Spearing Strike genera 15 de Ira, Enrage da hasta un 25% más de daño físico tras recibir un crítico e Iron Will cuesta 3 puntos en vez de 5.",
      },
    ],
  },
};

export default item;
