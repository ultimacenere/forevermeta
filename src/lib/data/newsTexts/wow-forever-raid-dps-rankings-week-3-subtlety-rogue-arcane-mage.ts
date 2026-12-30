import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Danni e specializzazioni più giocate nelle incursioni, terza settimana. Fonte, letta il 30/12/2026 mattina:
 * - Icy Veins, 29/12 17:16 UTC: dati di Warcraft Logs degli ultimi sette giorni, con i grafici della mattina del 29/12.
 *   Le posizioni in tabella sono lette dai grafici al 95° percentile di Hyjal Summit e Barrow Deeps; i conteggi dalle
 *   tabelle "Parses" (somma delle righe: 2.424.087 per Hyjal Summit, 1.115.509 per Barrow Deeps; Icy Veins scrive 1,15
 *   milioni per la seconda, qui si usa la somma).
 * Warcraft Logs non è stato letto direttamente (chiede una verifica umana): scritto nella news. Punteggi normalizzati, non
 * DPS. Solo specializzazioni da danno, niente guaritori né tank.
 */
const ICY =
  "https://www.icy-veins.com/wow-forever/news/slower-growth-mages-climbing-most-popular-and-top-dps-specs-for-wow-forever-raids-week-3/";
const LOGS = "https://forever.warcraftlogs.com/";
const MAGE_SLUG = "mage-tuning-december-22-fireball-pyroblast-arcane-damage-buffs";

const item: NewsItem = {
  slug: "wow-forever-raid-dps-rankings-week-3-subtlety-rogue-arcane-mage",
  date: "2026-12-30",
  source: "site",
  topic: "news",
  image: media.newsRaidDpsWeek3.src,
  imageAlt: media.newsRaidDpsWeek3.alt,
  guides: ["wow-forever-hyjal-summit-raid-guide", "wow-forever-barrow-deeps-raid-guide", "wow-forever-onyxia-lair-guide"],
  title: n(
    "WoW Forever raid DPS rankings, week 3: Subtlety Rogue on top, Arcane Mage climbs after the buffs",
    "Classifica DPS dei raid di WoW Forever, settimana 3: Subtlety Rogue prima, Arcane Mage sale dopo i buff",
    "Ranking de DPS de WoW Forever, semana 3: Subtlety Rogue primero y Arcane Mage sube tras las mejoras",
  ),
  metaTitle: n(
    "WoW Forever raid DPS rankings: best specs, week 3",
    "WoW Forever, classifica DPS dei raid: settimana 3",
    "WoW Forever, ranking de DPS en bandas: semana 3",
  ),
  summary: n(
    "Subtlety Rogue is the top damage spec in all three WoW Forever raids in the third week, followed by Assassination Rogue, according to Warcraft Logs data published by Icy Veins on 29 December 2026. After the buffs of 22 December, Arcane Mage climbs five places to 9th in Hyjal Summit, while Frost Mage is last everywhere. The most played damage spec in Hyjal Summit and Barrow Deeps is Affliction Warlock.",
    "Nella terza settimana Subtlety Rogue è la specializzazione che fa più danni in tutte e tre le incursioni di WoW Forever, seguita da Assassination Rogue, secondo i dati di Warcraft Logs pubblicati da Icy Veins il 29 dicembre 2026. Dopo i buff del 22 dicembre Arcane Mage sale di cinque posti ed è nona a Hyjal Summit, mentre Frost Mage è ultima ovunque. La specializzazione da danno più giocata a Hyjal Summit e Barrow Deeps è Affliction Warlock.",
    "En la tercera semana, Subtlety Rogue es la especialización que más daño hace en las tres bandas de WoW Forever, seguida de Assassination Rogue, según los datos de Warcraft Logs publicados por Icy Veins el 29 de diciembre de 2026. Tras las mejoras del 22 de diciembre, Arcane Mage sube cinco puestos y es novena en Hyjal Summit, mientras que Frost Mage es última en todas. La especialización de daño más jugada en Hyjal Summit y Barrow Deeps es Affliction Warlock.",
  ),
  description: n(
    "Best DPS specs in WoW Forever raids, week 3: full ranking for Hyjal Summit and Barrow Deeps, the effect of the Mage buffs and the most played specs.",
    "Le migliori specializzazioni DPS nei raid di WoW Forever, settimana 3: classifica di Hyjal Summit e Barrow Deeps, effetto dei buff ai Maghi, più giocate.",
    "Las mejores especializaciones de DPS en las bandas de WoW Forever, semana 3: ranking de Hyjal Summit y Barrow Deeps, Magos mejorados y más jugadas.",
  ),
  highlights: {
    en: [
      { label: "First", text: "Subtlety Rogue in all three raids", anchor: "ranking" },
      { label: "Mages", text: "Arcane from 14th to 9th in Hyjal Summit, Frost still last", anchor: "mages" },
      { label: "Dropping", text: "Retribution Paladin, from 7th to 13th in Hyjal Summit", anchor: "mages" },
      { label: "Most played", text: "Affliction Warlock, then Enhancement Shaman", anchor: "most-played" },
    ],
    it: [
      { label: "Prima", text: "Subtlety Rogue in tutte e tre le incursioni", anchor: "classifica" },
      { label: "Maghi", text: "Arcane da 14ª a 9ª a Hyjal Summit, Frost ancora ultima", anchor: "maghi" },
      { label: "In calo", text: "Retribution Paladin, da 7ª a 13ª a Hyjal Summit", anchor: "maghi" },
      { label: "Più giocate", text: "Affliction Warlock, poi Enhancement Shaman", anchor: "piu-giocate" },
    ],
    es: [
      { label: "Primera", text: "Subtlety Rogue en las tres bandas", anchor: "ranking" },
      { label: "Magos", text: "Arcane pasa de 14.ª a 9.ª en Hyjal Summit, Frost sigue última", anchor: "magos" },
      { label: "A la baja", text: "Retribution Paladin, de 7.ª a 13.ª en Hyjal Summit", anchor: "magos" },
      { label: "Más jugadas", text: "Affliction Warlock y después Enhancement Shaman", anchor: "mas-jugadas" },
    ],
  },
  body: n(
    `The numbers come from [Icy Veins](${ICY}), which every week reads the logs players upload to [Warcraft Logs](${LOGS}). The charts date from the morning of 29 December and cover the previous seven days, the first week with the [Mage buffs](/en/news/${MAGE_SLUG}).

## Damage ranking in Hyjal Summit and Barrow Deeps {#ranking}

The order is by score at the 95th percentile, meaning very good performances rather than average ones.

| Place | Hyjal Summit (20 players) | Barrow Deeps (10 players) |
|---|---|---|
| 1 | **Subtlety Rogue** | **Subtlety Rogue** |
| 2 | Assassination Rogue | Assassination Rogue |
| 3 | Enhancement Shaman | Affliction Warlock |
| 4 | Arms Warrior | Arms Warrior |
| 5 | Fury Warrior | Enhancement Shaman |
| 6 | Affliction Warlock | Fury Warrior |
| 7 | Survival Hunter | Combat Rogue |
| 8 | Combat Rogue | Feral Druid |
| 9 | Arcane Mage | Demonology Warlock |
| 10 | Feral Druid | Survival Hunter |
| 11 | Elemental Shaman | Destruction Warlock |
| 12 | Marksmanship Hunter | Arcane Mage |
| 13 | Retribution Paladin | Fire Mage |
| 14 | Fire Mage | Elemental Shaman |
| 15 | Demonology Warlock | Shadow Priest |
| 16 | Destruction Warlock | Marksmanship Hunter |
| 17 | Beast Mastery Hunter | Retribution Paladin |
| 18 | Balance Druid | Beast Mastery Hunter |
| 19 | Shadow Priest | Balance Druid |
| 20 | Frost Mage | Frost Mage |

The two Rogue specs are clear of the rest, but behind them the field is tight. In Hyjal Summit, from 6th to 14th place there are fewer than five points on a scale where the first is close to 100. Losing a few places there means little.

In **Onyxia's Lair** the first two are the same, with Balance Druid third and Affliction Warlock fourth. That chart covers all performances, not only the best ones, and the fight has many whelps to hit at once, which rewards area damage.

## Arcane Mage up, Retribution Paladin down {#mages}

- **Arcane Mage** gains five places in Hyjal Summit and enters the top 10. In Barrow Deeps it leaves the bottom group and is 12th.
- **Fire Mage** gains four places in Hyjal Summit, to 14th.
- **Frost Mage** did not get any of the 22 December buffs and is far behind: about 63 points in Hyjal Summit, when the next spec has about 77.
- **Retribution Paladin** has the biggest fall in Hyjal Summit, six places, from 7th to 13th.

Blizzard has said it expects more class changes in January.

## The most played damage specs {#most-played}

This is a count of *parses*: one player's result on one boss. The same person counts once for every boss defeated.

| Spec | Hyjal Summit | Barrow Deeps |
|---|---|---|
| Affliction Warlock | 285,597 | 135,681 |
| Enhancement Shaman | 232,602 | 117,707 |
| Retribution Paladin | 228,626 | 97,301 |
| Fury Warrior | 225,336 | 87,272 |
| Subtlety Rogue | 214,748 | 103,189 |
| Arcane Mage | 210,503 | 97,781 |

The total is about 2.4 million in Hyjal Summit and 1.1 million in Barrow Deeps. Icy Veins sees both growing by roughly 10% on the week before, while Onyxia's Lair falls slightly. The least played is Destruction Warlock, with 6,893 and 3,331.

## How to read these numbers {#limits}

- **The score is not DPS.** It is normalised so that one fight with huge area damage does not decide the ranking.
- **Only uploaded logs count.** Groups that do not record their raids are not there.
- **Healers and tanks are not included.** The ranking covers damage specs only.
- **Rare specs are less certain.** Destruction Warlock and Frost Mage have far fewer results than the others.
- **We read the charts, not the database.** The positions come from the images Icy Veins published, not from Warcraft Logs directly.

If your spec is in the lower half you can still raid: the gaps are small and the bosses have been made easier. Our guides to [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide) and [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) cover the fights.`,
    `I numeri vengono da [Icy Veins](${ICY}), che ogni settimana legge i registri caricati dai giocatori su [Warcraft Logs](${LOGS}). I grafici sono della mattina del 29 dicembre e coprono i sette giorni precedenti, la prima settimana con i [buff ai Maghi](/it/news/${MAGE_SLUG}).

## Classifica dei danni a Hyjal Summit e Barrow Deeps {#classifica}

L'ordine è per punteggio al 95° percentile: conta le prestazioni molto buone, non quelle medie.

| Posto | Hyjal Summit (20 giocatori) | Barrow Deeps (10 giocatori) |
|---|---|---|
| 1 | **Subtlety Rogue** | **Subtlety Rogue** |
| 2 | Assassination Rogue | Assassination Rogue |
| 3 | Enhancement Shaman | Affliction Warlock |
| 4 | Arms Warrior | Arms Warrior |
| 5 | Fury Warrior | Enhancement Shaman |
| 6 | Affliction Warlock | Fury Warrior |
| 7 | Survival Hunter | Combat Rogue |
| 8 | Combat Rogue | Feral Druid |
| 9 | Arcane Mage | Demonology Warlock |
| 10 | Feral Druid | Survival Hunter |
| 11 | Elemental Shaman | Destruction Warlock |
| 12 | Marksmanship Hunter | Arcane Mage |
| 13 | Retribution Paladin | Fire Mage |
| 14 | Fire Mage | Elemental Shaman |
| 15 | Demonology Warlock | Shadow Priest |
| 16 | Destruction Warlock | Marksmanship Hunter |
| 17 | Beast Mastery Hunter | Retribution Paladin |
| 18 | Balance Druid | Beast Mastery Hunter |
| 19 | Shadow Priest | Balance Druid |
| 20 | Frost Mage | Frost Mage |

Le due specializzazioni del Rogue staccano tutte le altre, ma dietro il gruppo è stretto. A Hyjal Summit tra il 6° e il 14° posto ci sono meno di cinque punti, su una scala in cui la prima è vicina a 100. Lì perdere qualche posizione vuol dire poco.

A **Onyxia's Lair** le prime due sono le stesse, con Balance Druid terza e Affliction Warlock quarta. Quel grafico conta tutte le prestazioni, non solo le migliori, e nello scontro ci sono molti cuccioli da colpire insieme, il che premia i danni ad area.

## Sale Arcane Mage, scende Retribution Paladin {#maghi}

- **Arcane Mage** guadagna cinque posti a Hyjal Summit ed entra nelle prime dieci. A Barrow Deeps esce dal fondo ed è 12ª.
- **Fire Mage** guadagna quattro posti a Hyjal Summit e arriva 14ª.
- **Frost Mage** non ha ricevuto nessuno dei buff del 22 dicembre ed è molto indietro: circa 63 punti a Hyjal Summit, quando la penultima ne ha circa 77.
- **Retribution Paladin** ha il calo più grande a Hyjal Summit, sei posti: da 7ª a 13ª.

Blizzard ha detto che si aspetta altre modifiche alle classi a gennaio.

## Le specializzazioni da danno più giocate {#piu-giocate}

Qui si contano i *parse*, cioè il risultato di un giocatore su un boss. La stessa persona conta una volta per ogni boss sconfitto.

| Specializzazione | Hyjal Summit | Barrow Deeps |
|---|---|---|
| Affliction Warlock | 285.597 | 135.681 |
| Enhancement Shaman | 232.602 | 117.707 |
| Retribution Paladin | 228.626 | 97.301 |
| Fury Warrior | 225.336 | 87.272 |
| Subtlety Rogue | 214.748 | 103.189 |
| Arcane Mage | 210.503 | 97.781 |

In tutto sono circa 2,4 milioni a Hyjal Summit e 1,1 milioni a Barrow Deeps. Secondo Icy Veins entrambe crescono di circa il 10% sulla settimana prima, mentre Onyxia's Lair cala leggermente. La meno giocata è Destruction Warlock, con 6.893 e 3.331.

## Come leggere questi numeri {#limiti}

- **Il punteggio non è il DPS.** È normalizzato, così un solo scontro con danni ad area enormi non decide la classifica.
- **Contano solo i registri caricati.** I gruppi che non registrano le incursioni non ci sono.
- **Guaritori e tank non ci sono.** La classifica riguarda solo le specializzazioni da danno.
- **Le specializzazioni rare sono meno sicure.** Destruction Warlock e Frost Mage hanno molti meno risultati delle altre.
- **Abbiamo letto i grafici, non l'archivio.** Le posizioni vengono dalle immagini pubblicate da Icy Veins, non direttamente da Warcraft Logs.

Se la vostra specializzazione è nella metà bassa potete fare incursioni lo stesso: le differenze sono piccole e i boss sono stati resi più facili. Per gli scontri ci sono le nostre guide a [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide) e [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide).`,
    `Las cifras son de [Icy Veins](${ICY}), que cada semana lee los registros que los jugadores suben a [Warcraft Logs](${LOGS}). Los gráficos son de la mañana del 29 de diciembre y cubren los siete días anteriores, la primera semana con las [mejoras al Mago](/es/news/${MAGE_SLUG}).

## Ranking de daño en Hyjal Summit y Barrow Deeps {#ranking}

El orden es por puntuación en el percentil 95: cuenta las actuaciones muy buenas, no las medias.

| Puesto | Hyjal Summit (20 jugadores) | Barrow Deeps (10 jugadores) |
|---|---|---|
| 1 | **Subtlety Rogue** | **Subtlety Rogue** |
| 2 | Assassination Rogue | Assassination Rogue |
| 3 | Enhancement Shaman | Affliction Warlock |
| 4 | Arms Warrior | Arms Warrior |
| 5 | Fury Warrior | Enhancement Shaman |
| 6 | Affliction Warlock | Fury Warrior |
| 7 | Survival Hunter | Combat Rogue |
| 8 | Combat Rogue | Feral Druid |
| 9 | Arcane Mage | Demonology Warlock |
| 10 | Feral Druid | Survival Hunter |
| 11 | Elemental Shaman | Destruction Warlock |
| 12 | Marksmanship Hunter | Arcane Mage |
| 13 | Retribution Paladin | Fire Mage |
| 14 | Fire Mage | Elemental Shaman |
| 15 | Demonology Warlock | Shadow Priest |
| 16 | Destruction Warlock | Marksmanship Hunter |
| 17 | Beast Mastery Hunter | Retribution Paladin |
| 18 | Balance Druid | Beast Mastery Hunter |
| 19 | Shadow Priest | Balance Druid |
| 20 | Frost Mage | Frost Mage |

Las dos especializaciones de Rogue se separan del resto, pero por detrás el grupo está muy junto. En Hyjal Summit, entre el puesto 6 y el 14 hay menos de cinco puntos, en una escala en la que la primera roza los 100. Ahí perder algún puesto significa poco.

En **Onyxia's Lair** las dos primeras son las mismas, con Balance Druid tercera y Affliction Warlock cuarta. Ese gráfico cuenta todas las actuaciones, no solo las mejores, y en el combate hay muchas crías a las que golpear a la vez, lo que premia el daño en área.

## Sube Arcane Mage, baja Retribution Paladin {#magos}

- **Arcane Mage** gana cinco puestos en Hyjal Summit y entra entre las diez primeras. En Barrow Deeps sale del fondo y es 12.ª.
- **Fire Mage** gana cuatro puestos en Hyjal Summit y llega al 14.
- **Frost Mage** no recibió ninguna de las mejoras del 22 de diciembre y está muy lejos: unos 63 puntos en Hyjal Summit, cuando la penúltima tiene unos 77.
- **Retribution Paladin** sufre la mayor caída en Hyjal Summit, seis puestos: de 7.ª a 13.ª.

Blizzard ha dicho que espera más cambios de clase en enero.

## Las especializaciones de daño más jugadas {#mas-jugadas}

Aquí se cuentan los *parses*, es decir, el resultado de un jugador contra un jefe. La misma persona cuenta una vez por cada jefe derrotado.

| Especialización | Hyjal Summit | Barrow Deeps |
|---|---|---|
| Affliction Warlock | 285.597 | 135.681 |
| Enhancement Shaman | 232.602 | 117.707 |
| Retribution Paladin | 228.626 | 97.301 |
| Fury Warrior | 225.336 | 87.272 |
| Subtlety Rogue | 214.748 | 103.189 |
| Arcane Mage | 210.503 | 97.781 |

En total son unos 2,4 millones en Hyjal Summit y 1,1 millones en Barrow Deeps. Según Icy Veins, ambas crecen alrededor de un 10 % respecto a la semana anterior, mientras que Onyxia's Lair baja un poco. La menos jugada es Destruction Warlock, con 6.893 y 3.331.

## Cómo leer estas cifras {#limites}

- **La puntuación no es el DPS.** Está normalizada para que un solo combate con un daño en área enorme no decida el ranking.
- **Solo cuentan los registros subidos.** Los grupos que no registran sus bandas no aparecen.
- **No hay sanadores ni tanques.** El ranking es solo de especializaciones de daño.
- **Las especializaciones poco jugadas son menos fiables.** Destruction Warlock y Frost Mage tienen muchos menos resultados que las demás.
- **Hemos leído los gráficos, no la base de datos.** Los puestos salen de las imágenes que publicó Icy Veins, no directamente de Warcraft Logs.

Si vuestra especialización está en la mitad baja, podéis ir de banda igualmente: las diferencias son pequeñas y los jefes son ahora más fáciles. Para los combates tenéis nuestras guías de [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide) y [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "What is the best DPS spec in WoW Forever raids?",
        a: "Subtlety Rogue, first in Hyjal Summit, Barrow Deeps and Onyxia's Lair in the week up to 29 December 2026, according to Warcraft Logs data published by Icy Veins. Assassination Rogue is second in all three.",
      },
      {
        q: "Are Mages good in WoW Forever raids after the buffs?",
        a: "Arcane is now in the middle: 9th in Hyjal Summit and 12th in Barrow Deeps. Fire is 14th and 13th. Frost did not get the 22 December buffs and is last in both.",
      },
      {
        q: "What is the most played spec in WoW Forever raids?",
        a: "Among damage specs, Affliction Warlock, with 285,597 results in Hyjal Summit and 135,681 in Barrow Deeps in the week up to 29 December 2026. Enhancement Shaman is second in both.",
      },
    ],
    it: [
      {
        q: "Qual è la migliore specializzazione DPS nei raid di WoW Forever?",
        a: "Subtlety Rogue, prima a Hyjal Summit, Barrow Deeps e Onyxia's Lair nella settimana fino al 29 dicembre 2026, secondo i dati di Warcraft Logs pubblicati da Icy Veins. Assassination Rogue è seconda in tutte e tre.",
      },
      {
        q: "I Maghi sono buoni nei raid di WoW Forever dopo i buff?",
        a: "Arcane ora è a metà classifica: 9ª a Hyjal Summit e 12ª a Barrow Deeps. Fire è 14ª e 13ª. Frost non ha ricevuto i buff del 22 dicembre ed è ultima in entrambe.",
      },
      {
        q: "Qual è la specializzazione più giocata nei raid di WoW Forever?",
        a: "Tra quelle da danno, Affliction Warlock, con 285.597 risultati a Hyjal Summit e 135.681 a Barrow Deeps nella settimana fino al 29 dicembre 2026. Enhancement Shaman è seconda in entrambe.",
      },
    ],
    es: [
      {
        q: "¿Cuál es la mejor especialización de DPS en las bandas de WoW Forever?",
        a: "Subtlety Rogue, primera en Hyjal Summit, Barrow Deeps y Onyxia's Lair en la semana hasta el 29 de diciembre de 2026, según los datos de Warcraft Logs publicados por Icy Veins. Assassination Rogue es segunda en las tres.",
      },
      {
        q: "¿Son buenos los Magos en las bandas de WoW Forever tras las mejoras?",
        a: "Arcane está ahora en la zona media: 9.ª en Hyjal Summit y 12.ª en Barrow Deeps. Fire es 14.ª y 13.ª. Frost no recibió las mejoras del 22 de diciembre y es última en ambas.",
      },
      {
        q: "¿Cuál es la especialización más jugada en las bandas de WoW Forever?",
        a: "Entre las de daño, Affliction Warlock, con 285.597 resultados en Hyjal Summit y 135.681 en Barrow Deeps en la semana hasta el 29 de diciembre de 2026. Enhancement Shaman es segunda en ambas.",
      },
    ],
  },
};

export default item;
