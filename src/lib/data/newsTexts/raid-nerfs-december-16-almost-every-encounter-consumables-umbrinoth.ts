import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Nuove riduzioni alle incursioni annunciate per il 16/12/2026. Fonte, letta il 16/12 mattina:
 * - post di Kaivax "WoW: Forever Additional Raid Adjustments - December 16" (topic US 2452302, 16/12 02:13 UTC;
 *   versione EU topic 651499).
 * Annunciato, non ancora online e senza cifre. Le «18 ore circa» del post portano intorno alle 21 italiane: conto nostro.
 * Aggiornata il 17/12: cifre uscite negli hotfix del 16/12 (post 27 del thread 2403040, 17/12 01:45 UTC), news a parte.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302";
const DEC10_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const DEC11_SLUG = "hotfixes-december-11-flask-elixir-costs-anara-chillwind-undermine-crate";
const DEC15_SLUG = "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
const BOSS_SLUG = "umbrinoth-secret-ninth-boss-barrow-deeps-ice-bear-world-first";
const DEC16_SLUG = "hotfixes-december-16-raid-nerfs-wild-king-onyxia-in-dreams";

const item: NewsItem = {
  slug: "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth",
  date: "2026-12-16",
  updated: "2026-12-17",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsRaidNerfsDec16.src,
  imageAlt: media.newsRaidNerfsDec16.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raids get easier again on 16 December: Blizzard admits the launch difficulty was wrong",
    "Incursioni di WoW Forever ancora più facili dal 16 dicembre: Blizzard ammette la difficoltà sbagliata",
    "Las bandas de WoW Forever serán más fáciles desde el 16 de diciembre: Blizzard admite que erró la dificultad",
  ),
  metaTitle: n(
    "WoW Forever raid nerfs 16 December: what we know",
    "Nerf incursioni WoW Forever 16 dicembre: cosa cambia",
    "Nerf de bandas WoW Forever 16/12: qué cambia",
  ),
  summary: n(
    "Blizzard will cut the health and damage of almost every encounter in Barrow Deeps and Hyjal Summit, starting on 16 December 2026. It admits that the launch difficulty missed its own goal for WoW Forever, and that raiding cost players too much in consumables. The secret boss Umbrinoth stays as it is. The figures came with the hotfixes of 16 December (Wild King -60% health on paper, Onyxia -33%), and the team is also discussing changes to how available consumables and materials are.",
    "Dal 16 dicembre 2026 Blizzard abbasserà vita e danni di quasi tutti gli scontri di Barrow Deeps e Hyjal Summit. Ammette che la difficoltà del lancio ha mancato l'obiettivo che si era data per WoW Forever, e che le incursioni costavano troppo in consumabili. Il boss segreto Umbrinoth resta com'è. Le cifre sono arrivate con gli hotfix del 16 dicembre (Wild King -60% di vita sulla carta, Onyxia -33%), e il team sta valutando anche modifiche alla disponibilità di consumabili e materiali.",
    "Desde el 16 de diciembre de 2026 Blizzard bajará la salud y el daño de casi todos los combates de Barrow Deeps y Hyjal Summit. Admite que la dificultad del lanzamiento no cumplió su propio objetivo para WoW Forever y que las bandas costaban demasiado en consumibles. El jefe secreto Umbrinoth se queda como está. Las cifras llegaron con las correcciones del 16 de diciembre (Wild King -60% de salud sobre el papel, Onyxia -33%), y el equipo estudia también cambios en la disponibilidad de consumibles y materiales.",
  ),
  description: n(
    "Blizzard announces new WoW Forever raid nerfs from 16 December 2026: less health and damage in Barrow Deeps and Hyjal Summit. Umbrinoth is excluded.",
    "Blizzard annuncia altri nerf alle incursioni di WoW Forever dal 16/12/2026: meno vita e danni a Barrow Deeps e Hyjal Summit. Umbrinoth è escluso.",
    "Blizzard anuncia más nerfs a las bandas de WoW Forever desde el 16/12/2026: menos salud y daño en Barrow Deeps y Hyjal Summit, salvo Umbrinoth.",
  ),
  highlights: {
    en: [
      { label: "What", text: "less health and damage in almost every encounter", anchor: "what-changes" },
      { label: "When", text: "live since 16 December, figures in the hotfixes", anchor: "when" },
      { label: "Why", text: "too hard and too expensive in consumables", anchor: "why" },
      { label: "Exception", text: "Umbrinoth stays an optional challenge", anchor: "what-changes" },
      { label: "Next", text: "consumables, and a podcast in January", anchor: "next" },
    ],
    it: [
      { label: "Cosa", text: "meno vita e danni in quasi tutti gli scontri", anchor: "cosa-cambia" },
      { label: "Quando", text: "attivi dal 16 dicembre, cifre negli hotfix", anchor: "quando" },
      { label: "Perché", text: "troppo difficili e troppo care in consumabili", anchor: "perche" },
      { label: "Eccezione", text: "Umbrinoth resta una sfida facoltativa", anchor: "cosa-cambia" },
      { label: "Dopo", text: "i consumabili, e un podcast a gennaio", anchor: "dopo" },
    ],
    es: [
      { label: "Qué", text: "menos salud y daño en casi todos los combates", anchor: "que-cambia" },
      { label: "Cuándo", text: "activos desde el 16 de diciembre, cifras en las correcciones", anchor: "cuando" },
      { label: "Por qué", text: "demasiado difíciles y caras en consumibles", anchor: "por-que" },
      { label: "Excepción", text: "Umbrinoth sigue siendo un desafío opcional", anchor: "que-cambia" },
      { label: "Después", text: "los consumibles, y un pódcast en enero", anchor: "despues" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, published [the announcement](${POST}) on 16 December at 02:13 UTC (03:13 CET), signed by the WoW Forever development team.

## What changes in the raids {#what-changes}

- **Barrow Deeps and Hyjal Summit**: reductions to the **health and damage of almost every encounter**. Blizzard calls them impactful.
- **Umbrinoth**, the [secret ninth boss of Barrow Deeps](/en/news/${BOSS_SLUG}), is not touched: it is meant to be an optional challenge.
- **Onyxia's Lair** is not mentioned: the post talks about the two new raids.

The goal is a difficulty closer to what World of Warcraft players expect from a first raid tier.

## When the nerfs arrive {#when}

They start on **16 December 2026**. Blizzard gives no exact time, but it addresses groups raiding "over the next 18 hours or so", which by our count leads to about 21:00 CET. As of the morning of 16 December in Europe they were **announced, not live**, and no figures had been published.

**Update of 17 December 2026.** The nerfs are live: Blizzard listed them in the [hotfixes of 16 December](/en/news/${DEC16_SLUG}), boss by boss. Normal enemies lose another 15% health and 10% melee damage, Ravus and Darlissa and the Time-Lost Battalion 40% health, the Wild King 60% on paper (40% according to Wowhead's logs). Onyxia, not named in the announcement, loses 33% of her health. Umbrinoth is untouched.

## Why Blizzard is stepping in again {#why}

This is the third step in a week. On [10 December](/en/news/${DEC10_SLUG}) melee damage went down by 25%; on [15 December](/en/news/${DEC15_SLUG}) came less health for normal enemies and weaker boss abilities. Blizzard's data says it was not enough: groups could not make steady progress without spending too much on consumables.

The team also explains how it got here. It prefers to release content too hard rather than too easy, because lowering the difficulty later is fairer than raising it. And it did not test these raids in public, to keep the surprise for opening day.

## What comes next {#next}

- **Consumables**: Blizzard is discussing targeted changes to how available they and their materials are. Flasks already need a third fewer herbs since [11 December](/en/news/${DEC11_SLUG}).
- **More adjustments** if some encounters are still a problem after these.
- **The podcast**: the January episode will cover how raids are made, future content and the role of consumables.

## Should you raid before or after? {#advice}

Our reading: if your group is stuck on a boss, wait for the changes before spending more flasks and potions. If you want to face the harder version, this is the last chance. Tactics are in our guides to [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Kaivax, Community Manager di Blizzard, ha pubblicato [l'annuncio](${POST}) il 16 dicembre alle 3:13 italiane, a nome del team di sviluppo di WoW Forever.

## Cosa cambia nelle incursioni {#cosa-cambia}

- **Barrow Deeps e Hyjal Summit**: meno **vita e danni in quasi tutti gli scontri**. Blizzard parla di riduzioni che si faranno sentire.
- **Umbrinoth**, il [nono boss segreto di Barrow Deeps](/it/news/${BOSS_SLUG}), non si tocca: è pensato come sfida facoltativa.
- **Onyxia's Lair** non è citata: il post parla delle due incursioni nuove.

L'obiettivo è una difficoltà più vicina a quella che un giocatore di World of Warcraft si aspetta dalle prime incursioni di un gioco.

## Quando arrivano {#quando}

Si parte dal **16 dicembre 2026**. Blizzard non dà un orario, ma si rivolge a chi farà incursioni «nelle prossime 18 ore circa»: secondo il nostro conto, fin verso le 21 italiane. La mattina del 16 dicembre le modifiche erano **annunciate e non ancora attive**, e senza cifre.

**Aggiornamento del 17 dicembre 2026.** I nerf sono attivi: Blizzard li ha elencati boss per boss negli [hotfix del 16 dicembre](/it/news/${DEC16_SLUG}). I nemici normali perdono un altro 15% di vita e il 10% dei danni in mischia, Ravus e Darlissa e il Time-Lost Battalion il 40% della vita, il Wild King il 60% sulla carta (il 40% secondo i log di Wowhead). Anche Onyxia, non citata nell'annuncio, perde il 33% della vita. Umbrinoth resta com'è.

## Perché Blizzard interviene di nuovo {#perche}

È il terzo passo in una settimana. Il [10 dicembre](/it/news/${DEC10_SLUG}) i danni in mischia sono scesi del 25%; il [15 dicembre](/it/news/${DEC15_SLUG}) sono arrivati meno vita per i nemici normali e abilità dei boss più deboli. Secondo i dati di Blizzard non è bastato: i gruppi non riuscivano ad avanzare con regolarità senza spendere troppo in consumabili.

Il team spiega anche come ci si è arrivati. Preferisce far uscire i contenuti troppo difficili piuttosto che troppo facili, perché abbassare la difficoltà dopo è più giusto che alzarla. E non ha fatto prove pubbliche di queste incursioni, per tenere la sorpresa fino all'apertura.

## Cosa arriva dopo {#dopo}

- **Consumabili**: Blizzard valuta modifiche mirate alla disponibilità loro e dei materiali. I fiaschi chiedono già un terzo di erbe in meno dall'[11 dicembre](/it/news/${DEC11_SLUG}).
- **Altri ritocchi**, se dopo questi qualche scontro resterà un problema.
- **Il podcast**: l'episodio di gennaio parlerà di come nascono le incursioni, dei contenuti futuri e del peso dei consumabili.

## Meglio andarci prima o dopo? {#consiglio}

Lettura nostra: se il tuo gruppo è fermo su un boss, conviene aspettare le modifiche prima di consumare altri fiaschi e pozioni. Se invece vuoi affrontare la versione più dura, è l'ultima occasione. Le tattiche sono nelle guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Kaivax, Community Manager de Blizzard, publicó [el anuncio](${POST}) el 16 de diciembre a las 02:13 UTC (03:13 CET), en nombre del equipo de desarrollo de WoW Forever.

## Qué cambia en las bandas {#que-cambia}

- **Barrow Deeps y Hyjal Summit**: menos **salud y daño en casi todos los combates**. Blizzard habla de reducciones que se van a notar.
- **Umbrinoth**, el [noveno jefe secreto de Barrow Deeps](/es/news/${BOSS_SLUG}), no se toca: está pensado como desafío opcional.
- **Onyxia's Lair** no se menciona: el mensaje habla de las dos bandas nuevas.

El objetivo es una dificultad más cercana a lo que un jugador de World of Warcraft espera de las primeras bandas de un juego.

## Cuándo llegan {#cuando}

Empiezan el **16 de diciembre de 2026**. Blizzard no da una hora, pero se dirige a quienes hagan banda «en las próximas 18 horas, más o menos»: según nuestra cuenta, hasta las 21:00 CET aproximadamente. La mañana del 16 de diciembre en Europa los cambios estaban **anunciados, aún no activos**, y sin cifras.

**Actualización del 17 de diciembre de 2026.** Los nerfs ya están activos: Blizzard los detalló jefe a jefe en las [correcciones del 16 de diciembre](/es/news/${DEC16_SLUG}). Los enemigos normales pierden otro 15% de salud y un 10% de daño cuerpo a cuerpo, Ravus y Darlissa y el Time-Lost Battalion un 40% de salud, el Wild King un 60% sobre el papel (un 40% según los registros de Wowhead). También Onyxia, que no salía en el anuncio, pierde un 33% de su salud. Umbrinoth sigue igual.

## Por qué Blizzard interviene otra vez {#por-que}

Es el tercer paso en una semana. El [10 de diciembre](/es/news/${DEC10_SLUG}) el daño cuerpo a cuerpo bajó un 25%; el [15 de diciembre](/es/news/${DEC15_SLUG}) llegaron menos salud para los enemigos normales y habilidades de jefe más débiles. Según los datos de Blizzard no ha bastado: los grupos no avanzaban con regularidad sin gastar demasiado en consumibles.

El equipo explica también cómo se llegó aquí. Prefiere lanzar el contenido demasiado difícil antes que demasiado fácil, porque bajar la dificultad después es más justo que subirla. Y no hizo pruebas públicas de estas bandas, para guardar la sorpresa hasta la apertura.

## Qué viene después {#despues}

- **Consumibles**: Blizzard estudia cambios concretos en su disponibilidad y en la de los materiales. Los frascos ya piden un tercio menos de hierbas desde el [11 de diciembre](/es/news/${DEC11_SLUG}).
- **Más ajustes**, si después de estos algún combate sigue siendo un problema.
- **El pódcast**: el episodio de enero tratará cómo se hacen las bandas, el contenido futuro y el peso de los consumibles.

## ¿Mejor ir antes o después? {#consejo}

Nuestra lectura: si tu grupo está atascado en un jefe, conviene esperar a los cambios antes de gastar más frascos y pociones. Si quieres la versión más dura, es la última oportunidad. Las tácticas están en las guías de [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide) y [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "Are the WoW Forever raids getting nerfed again?",
        a: "Yes. From 16 December 2026 Blizzard will reduce the health and damage of almost every encounter in Barrow Deeps and Hyjal Summit. The figures came with the hotfixes of 16 December, which also cut Onyxia's health by 33%.",
      },
      {
        q: "Why are WoW Forever raids being made easier?",
        a: "Blizzard says the launch difficulty missed its goal for WoW Forever and that groups could not progress steadily without spending too much on consumables.",
      },
      {
        q: "Will consumables change in WoW Forever?",
        a: "Maybe. Blizzard is discussing targeted changes to the availability of consumables and materials, but has not announced any. It will talk about it in the January podcast.",
      },
    ],
    it: [
      {
        q: "Le incursioni di WoW Forever diventano più facili?",
        a: "Sì. Dal 16 dicembre 2026 Blizzard abbassa vita e danni di quasi tutti gli scontri di Barrow Deeps e Hyjal Summit. Le cifre sono negli hotfix del 16 dicembre, che tolgono anche il 33% della vita a Onyxia.",
      },
      {
        q: "Perché Blizzard rende più facili le incursioni di WoW Forever?",
        a: "Dice che la difficoltà del lancio ha mancato l'obiettivo e che i gruppi non avanzavano con regolarità senza spendere troppo in consumabili.",
      },
      {
        q: "Cambieranno i consumabili di WoW Forever?",
        a: "Forse. Blizzard valuta modifiche mirate alla disponibilità di consumabili e materiali, ma non ne ha annunciate. Ne parlerà nel podcast di gennaio.",
      },
    ],
    es: [
      {
        q: "¿Las bandas de WoW Forever serán más fáciles?",
        a: "Sí. Desde el 16 de diciembre de 2026 Blizzard reduce la salud y el daño de casi todos los combates de Barrow Deeps y Hyjal Summit. Las cifras están en las correcciones del 16 de diciembre, que también quitan un 33% de salud a Onyxia.",
      },
      {
        q: "¿Por qué Blizzard hace más fáciles las bandas de WoW Forever?",
        a: "Dice que la dificultad del lanzamiento no cumplió su objetivo y que los grupos no avanzaban con regularidad sin gastar demasiado en consumibles.",
      },
      {
        q: "¿Cambiarán los consumibles de WoW Forever?",
        a: "Quizá. Blizzard estudia cambios concretos en la disponibilidad de consumibles y materiales, pero no ha anunciado ninguno. Hablará de ello en el pódcast de enero.",
      },
    ],
  },
};

export default item;
