import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Articolo Blizzard "World of Warcraft: Forever Raids Go Live December 9" (news 24320506), pubblicato il 3/12/2026
 * alle 12:00 PST (20:00 UTC: ora del post dell'account BlizzardEntertainment sul forum US, topic 2437911). Letto il 4/12.
 * L'articolo dice: apertura il 9/12 alle 15:00 PST in tutto il mondo; reset settimanale per regione; Barrow Deeps
 * (10, otto boss, ingressi da Mount Hyjal, Winterspring e Blackmaw Hold); Hyjal Summit (20, 13 boss, più percorsi);
 * Onyxia's Lair (40, Dustwallow Marsh, tre fasi, Drakefire Amulet nelle borse di ogni membro); catene della
 * Drakefire Amulet per Alleanza e Orda. NON dice: bottino, tier set, reputazione, boss di Onyxia's Lair.
 * Le conversioni degli orari (CET, UTC, Città del Messico) e le date del primo reset sono nostre e scritte come tali.
 * Il podcast 9 dello stesso giorno (raid, leggendario, incursione da 10 dei pirati) non è qui: letto solo da Wowhead,
 * che non si apre ai nostri fetch.
 */
const ARTICLE = "https://worldofwarcraft.blizzard.com/en-us/news/24320506";

const item: NewsItem = {
  slug: "raids-go-live-december-9-time-weekly-reset-drakefire-amulet",
  date: "2026-12-03",
  source: "blizzard",
  topic: "event",
  url: ARTICLE,
  image: media.newsRaidsGoLive.src,
  imageAlt: media.newsRaidsGoLive.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raids open 9 December at 3 pm PST: weekly resets, 13 bosses in Hyjal Summit, Drakefire Amulet",
    "Incursioni di WoW Forever dal 9 dicembre, a mezzanotte in Italia: reset, Hyjal da 13 boss e Drakefire Amulet",
    "Bandas de WoW Forever el 9 de diciembre: hora, reinicio semanal, 13 jefes en Hyjal y el Drakefire Amulet",
  ),
  metaTitle: n(
    "WoW Forever raids: 9 December time, resets, Onyxia",
    "Incursioni WoW Forever: orario, reset e Onyxia",
    "Bandas de WoW Forever: hora, reinicio y Onyxia",
  ),
  summary: n(
    "Blizzard confirmed on 3 December 2026 that the first three WoW Forever raids open on 9 December at 3:00 pm PST in every region (11:00 pm UTC, midnight on 10 December in central Europe): Barrow Deeps for 10 players with eight bosses, Hyjal Summit for 20 with 13 bosses and Onyxia's Lair for 40. Raids reset weekly, on Tuesday at 7:00 am PST in the Americas and on Wednesday at 5:00 am CET in Europe. To enter Onyxia's Lair every raid member needs the Drakefire Amulet in their bags, earned through a faction questline that ends in Upper Blackrock Spire.",
    "Il 3 dicembre 2026 Blizzard ha confermato che le prime tre incursioni di WoW Forever aprono il 9 dicembre alle 15:00 PST in tutte le regioni, cioè a mezzanotte fra il 9 e il 10 dicembre in Italia: Barrow Deeps da 10 giocatori con otto boss, Hyjal Summit da 20 con 13 boss e Onyxia's Lair da 40. Le incursioni si azzerano ogni settimana, in Europa il mercoledì alle 5:00. Per entrare a Onyxia's Lair ogni membro del gruppo deve avere nelle borse la Drakefire Amulet, che si ottiene con una catena di missioni diversa per fazione che finisce a Upper Blackrock Spire.",
    "El 3 de diciembre de 2026 Blizzard confirmó que las tres primeras bandas de WoW Forever abren el 9 de diciembre a las 15:00 PST en todas las regiones, es decir, a medianoche entre el 9 y el 10 de diciembre en España peninsular y a las 17:00 del 9 en Ciudad de México: Barrow Deeps para 10 jugadores con ocho jefes, Hyjal Summit para 20 con 13 jefes y Onyxia's Lair para 40. Las bandas se reinician cada semana. Para entrar en Onyxia's Lair cada miembro del grupo necesita el Drakefire Amulet en las bolsas, que se consigue con una cadena de misiones distinta para cada facción.",
  ),
  description: n(
    "WoW Forever raids open 9 December at 3 pm PST: weekly reset times by region, Barrow Deeps, Hyjal Summit's 13 bosses and the Drakefire Amulet questline.",
    "Le incursioni di WoW Forever aprono il 9 dicembre alle 15:00 PST: orario in Italia, reset settimanale, i 13 boss di Hyjal Summit e la Drakefire Amulet.",
    "Las bandas de WoW Forever abren el 9 de diciembre a las 15:00 PST: hora en España y México, reinicio semanal, Hyjal Summit y el Drakefire Amulet.",
  ),
  highlights: {
    en: [
      { label: "Opening", text: "9 December at 3:00 pm PST, the same moment in every region", anchor: "opening-time" },
      { label: "Weekly reset", text: "Tuesday 7:00 am PST in the Americas, Wednesday 5:00 am CET in Europe", anchor: "weekly-reset" },
      { label: "Barrow Deeps", text: "10 players, eight bosses, entrances from Hyjal, Winterspring and Blackmaw Hold", anchor: "three-raids" },
      { label: "Hyjal Summit", text: "20 players, 13 bosses, several paths to the final fights", anchor: "three-raids" },
      { label: "Onyxia's Lair", text: "40 players; every member needs the Drakefire Amulet in their bags", anchor: "drakefire-amulet" },
      { label: "Not said", text: "loot, tier sets, the Watchers reputation", anchor: "unknowns" },
    ],
    it: [
      { label: "Apertura", text: "9 dicembre alle 15:00 PST, mezzanotte fra il 9 e il 10 in Italia", anchor: "orario" },
      { label: "Reset", text: "in Europa ogni mercoledì alle 5:00, uguale per le tre incursioni", anchor: "reset-settimanale" },
      { label: "Barrow Deeps", text: "10 giocatori, otto boss, ingressi da Hyjal, Winterspring e Blackmaw Hold", anchor: "tre-incursioni" },
      { label: "Hyjal Summit", text: "20 giocatori, 13 boss, più percorsi verso gli scontri finali", anchor: "tre-incursioni" },
      { label: "Onyxia's Lair", text: "40 giocatori; a ognuno serve la Drakefire Amulet nelle borse", anchor: "drakefire-amulet" },
      { label: "Cosa non dice", text: "bottino, tier set, reputazione con i Watchers", anchor: "cosa-non-dice" },
    ],
    es: [
      { label: "Apertura", text: "9 de diciembre a las 15:00 PST, medianoche del 9 al 10 en España", anchor: "hora" },
      { label: "Reinicio", text: "martes 7:00 PST en América, miércoles 5:00 CET en Europa", anchor: "reinicio-semanal" },
      { label: "Barrow Deeps", text: "10 jugadores, ocho jefes, entradas desde Hyjal, Winterspring y Blackmaw Hold", anchor: "tres-bandas" },
      { label: "Hyjal Summit", text: "20 jugadores, 13 jefes, varios caminos hasta los combates finales", anchor: "tres-bandas" },
      { label: "Onyxia's Lair", text: "40 jugadores; cada uno necesita el Drakefire Amulet en las bolsas", anchor: "drakefire-amulet" },
      { label: "Lo que no dice", text: "botín, conjuntos de tier, reputación con los Watchers", anchor: "lo-que-no-dice" },
    ],
  },
  body: n(
    `On Thursday 3 December 2026 Blizzard published [World of Warcraft: Forever Raids Go Live December 9](${ARTICLE}), the official article on the first raids. Two days earlier a [video](/en/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) had presented them; now there is an exact time, the weekly reset for each region, the number of bosses in Hyjal Summit and the full Drakefire Amulet questline for Onyxia's Lair. Raid, quest and NPC names stay in English, as in the game.

## When the raids open {#opening-time}

The three raids unlock on **Wednesday 9 December 2026 at 3:00 pm PST**, at the same moment worldwide, for level 60 characters. Converted by us:

| Where | Local time |
|---|---|
| Pacific (PST) | 9 December, 3:00 pm |
| Eastern (EST) | 9 December, 6:00 pm |
| UTC | 9 December, 11:00 pm |
| Central Europe (CET) | 10 December, 00:00 |

For European players the raids therefore open at midnight between Wednesday and Thursday.

## Weekly reset by region {#weekly-reset}

Blizzard says the raids are currently planned to reset every week, all at the same time within a region:

| Region | Reset |
|---|---|
| Americas and Latin America | Tuesday, 7:00 am PST |
| Europe | Wednesday, 5:00 am CET |
| Korea | Thursday, 8:00 am KST |
| Taiwan | Thursday, 7:00 am CST |

By our count, not Blizzard's: the first lockout is short. In the Americas the first reset is Tuesday 15 December, about 5 days and 16 hours after opening; in Europe it is Wednesday 16 December, about 6 days and 5 hours after opening.

## The three raids {#three-raids}

| Raid | Players | Bosses | Where |
|---|---|---|---|
| **Barrow Deeps** | 10 | 8 | inside Mount Hyjal; entrances linked through Mount Hyjal, Winterspring and Blackmaw Hold |
| **Hyjal Summit** | 20 | 13 | the top of Mount Hyjal, near Nordrassil |
| **Onyxia's Lair** | 40 | not stated | deep in Dustwallow Marsh |

**Barrow Deeps** is the ancient prison already seen in the video: the article confirms eight bosses and adds that it can be reached from three zones. **Hyjal Summit** is the novelty of the day: **13 bosses**, opening with a fight against an ancient guardian, then several routes across the mountain, through ruins above and below ground, before the last encounters. That makes it the largest of the three by far. **Onyxia's Lair** is the three-phase fight against the sister of Nefarian; Blizzard advises gathering fire resistance before going in and being ready to move as the fight changes.

## The Drakefire Amulet for Onyxia's Lair {#drakefire-amulet}

Every member of the raid must have the **Drakefire Amulet**. It does not need to be equipped: it only has to be in the bags. It comes from a questline that differs by faction, with elite quests and several trips into level 60 dungeons, so Blizzard suggests starting early and bringing friends.

**Alliance**, in short:

1. Burning Steppes: "Dragonkin Menace" from Helendis Riverhorn, then the six quests of "The True Masters".
2. Marshal Maxwell at Morgan's Vigil sends you into **Blackrock Depths** to find Marshal Windsor ("Marshal Windsor", "Abandoned Hope").
3. Back in Blackrock Depths: "A Crumpled Up Note" from the Anvilrage dwarves, then "A Shred of Hope" (Golem Lord Argelmach and General Angerforge) and "Jail Break!" to free Windsor.
4. Stormwind: "Stormwind Rendezvous" with Squire Rowe at the gates, "The Great Masquerade", then Highlord Bolvar Fordragon gives "The Dragon's Eye".
5. **Upper Blackrock Spire**: the Blood of the Black Dragon Champion from General Drakkisath, and the amulet.

**Horde**, in short:

1. Badlands: "Blood and Thunder" from Warlord Goretooth in Kargath, then "Warlord's Command" in **Lower Blackrock Spire**.
2. Orgrimmar: Eitrigg and Thrall, then "For the Horde!" (the head of Warchief Rend Blackhand in Lower Blackrock Spire).
3. "What the Wind Carries" and "The Champion of the Horde": Rexxar on the roads of Desolace, then "The Testament of Rexxar" to Myranda the Hag in the Western Plaguelands and "Oculus Illusions".
4. Dustwallow Marsh: "Emberstrife" and the four "The Test of Skulls" quests (Scryer, Somnus, Chronalis, Axtroz), then "Ascension..." for the Dull Drakefire Amulet.
5. **Upper Blackrock Spire**: "Blood of the Black Dragon Champion" from General Drakkisath, back to Rexxar for the amulet.

Both chains end with General Drakkisath, so the whole raid group needs Upper Blackrock Spire runs. The [hotfixes of 3 December](/en/news/hotfixes-december-3-eye-for-an-eye-dire-maul-tribute-death) also fixed "A Crumpled-Up Note" dropping for Horde players in Blackrock Depths, a sign the chain is being polished before the 9th.

## What the article does not say {#unknowns}

- **Loot and tier sets**: nothing on what the bosses drop.
- **Reputation**: the Watchers and the Brooch of the Wardens, the door of Barrow Deeps shown in the video, are not mentioned.
- **Boss names** for Barrow Deeps and Hyjal Summit, and whether Onyxia's Lair has anything besides Onyxia.
- Any per-region opening time other than the single global one.

## What to do before the 9th {#before-the-9th}

Our advice, not Blizzard's: if you want to see Onyxia in the first week, start the amulet chain now, because it needs Blackrock Depths, Lower and Upper Blackrock Spire. For the rest of the level 60 checklist there is our guide on [what to do at level 60](/en/guides/wow-forever-level-60-endgame), and for the map of instances our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).`,
    `Giovedì 3 dicembre 2026 Blizzard ha pubblicato [World of Warcraft: Forever Raids Go Live December 9](${ARTICLE}), l'articolo ufficiale sulle prime incursioni. Due giorni prima un [video](/it/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) le aveva presentate; ora ci sono l'orario esatto, il reset settimanale di ogni regione, il numero dei boss di Hyjal Summit e la catena completa della Drakefire Amulet per Onyxia's Lair. I nomi di incursioni, missioni e personaggi restano in inglese, come nel gioco.

## Quando aprono le incursioni {#orario}

Le tre incursioni si aprono **mercoledì 9 dicembre 2026 alle 15:00 PST**, nello stesso momento in tutto il mondo, per i personaggi di livello 60. Convertito da noi:

| Dove | Ora locale |
|---|---|
| Pacifico (PST) | 9 dicembre, 15:00 |
| UTC | 9 dicembre, 23:00 |
| Italia (CET) | 10 dicembre, 00:00 |

In Italia, quindi, le incursioni aprono **a mezzanotte fra mercoledì 9 e giovedì 10 dicembre**.

## Reset settimanale per regione {#reset-settimanale}

Blizzard dice che per ora le incursioni sono previste con un reset ogni settimana, tutte alla stessa ora dentro una regione:

| Regione | Reset |
|---|---|
| America e America Latina | martedì, 7:00 PST |
| Europa | mercoledì, 5:00 CET |
| Corea | giovedì, 8:00 KST |
| Taiwan | giovedì, 7:00 CST |

Il conto è nostro, non di Blizzard: in Europa il primo reset cade **mercoledì 16 dicembre alle 5:00**, quindi la prima settimana di incursioni dura circa sei giorni e cinque ore (dalla mezzanotte del 10 alle 5:00 del 16).

## Le tre incursioni {#tre-incursioni}

| Incursione | Giocatori | Boss | Dove |
|---|---|---|---|
| **Barrow Deeps** | 10 | 8 | dentro il Mount Hyjal; ingressi collegati da Mount Hyjal, Winterspring e Blackmaw Hold |
| **Hyjal Summit** | 20 | 13 | la cima del Mount Hyjal, vicino a Nordrassil |
| **Onyxia's Lair** | 40 | non detto | nel cuore di Dustwallow Marsh |

**Barrow Deeps** è l'antica prigione già vista nel video: l'articolo conferma gli otto boss e aggiunge che ci si arriva da tre zone. **Hyjal Summit** è la novità del giorno: **13 boss**, si comincia con uno scontro contro un antico guardiano, poi più percorsi attraverso la montagna, fra rovine in superficie e sottoterra, prima degli scontri finali. È di gran lunga la più grande delle tre. **Onyxia's Lair** è lo scontro in tre fasi contro la sorella di Nefarian; Blizzard consiglia di procurarsi resistenza al fuoco prima di entrare e di essere pronti a spostarsi quando lo scontro cambia.

## La Drakefire Amulet per Onyxia's Lair {#drakefire-amulet}

Ogni membro del gruppo deve avere la **Drakefire Amulet**. Non serve indossarla: basta averla nelle borse. Si ottiene con una catena di missioni diversa per fazione, con missioni élite e più giri nei dungeon di livello 60, per questo Blizzard consiglia di cominciare presto e di farsi accompagnare.

**Alleanza**, in breve:

1. Burning Steppes: "Dragonkin Menace" da Helendis Riverhorn, poi le sei missioni di "The True Masters".
2. Marshal Maxwell a Morgan's Vigil manda a **Blackrock Depths** a cercare Marshal Windsor ("Marshal Windsor", "Abandoned Hope").
3. Di nuovo a Blackrock Depths: "A Crumpled Up Note" dai nani Anvilrage, poi "A Shred of Hope" (Golem Lord Argelmach e General Angerforge) e "Jail Break!" per liberare Windsor.
4. Stormwind: "Stormwind Rendezvous" con Squire Rowe alle porte, "The Great Masquerade", poi Highlord Bolvar Fordragon affida "The Dragon's Eye".
5. **Upper Blackrock Spire**: il Blood of the Black Dragon Champion da General Drakkisath, e l'amuleto.

**Orda**, in breve:

1. Badlands: "Blood and Thunder" da Warlord Goretooth a Kargath, poi "Warlord's Command" a **Lower Blackrock Spire**.
2. Orgrimmar: Eitrigg e Thrall, poi "For the Horde!" (la testa di Warchief Rend Blackhand a Lower Blackrock Spire).
3. "What the Wind Carries" e "The Champion of the Horde": Rexxar sulle strade di Desolace, poi "The Testament of Rexxar" a Myranda the Hag nelle Western Plaguelands e "Oculus Illusions".
4. Dustwallow Marsh: "Emberstrife" e le quattro missioni di "The Test of Skulls" (Scryer, Somnus, Chronalis, Axtroz), poi "Ascension..." per la Dull Drakefire Amulet.
5. **Upper Blackrock Spire**: "Blood of the Black Dragon Champion" da General Drakkisath, e di nuovo da Rexxar per l'amuleto.

Tutte e due le catene finiscono con General Drakkisath, quindi a tutto il gruppo servono giri a Upper Blackrock Spire. Gli [hotfix del 3 dicembre](/it/news/hotfixes-december-3-eye-for-an-eye-dire-maul-tribute-death) hanno anche corretto "A Crumpled-Up Note" che cadeva ai giocatori dell'Orda a Blackrock Depths: segno che la catena viene rifinita prima del 9.

## Cosa l'articolo non dice {#cosa-non-dice}

- **Bottino e tier set**: niente su cosa lasciano i boss.
- **Reputazione**: i Watchers e la Brooch of the Wardens, la porta di Barrow Deeps mostrata nel video, non sono citati.
- I **nomi dei boss** di Barrow Deeps e Hyjal Summit, e se a Onyxia's Lair c'è altro oltre a Onyxia.
- Orari di apertura diversi per regione: c'è solo quello unico.

## Cosa fare prima del 9 {#prima-del-9}

Consiglio nostro, non di Blizzard: se volete vedere Onyxia la prima settimana, cominciate ora la catena dell'amuleto, perché passa da Blackrock Depths, Lower e Upper Blackrock Spire. Per il resto delle cose da fare al massimo livello c'è la nostra guida su [cosa fare al livello 60](/it/guides/wow-forever-level-60-endgame), e per la mappa delle istanze la [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).`,
    `El jueves 3 de diciembre de 2026 Blizzard publicó [World of Warcraft: Forever Raids Go Live December 9](${ARTICLE}), el artículo oficial sobre las primeras bandas. Dos días antes un [vídeo](/es/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) las había presentado; ahora hay hora exacta, reinicio semanal de cada región, número de jefes de Hyjal Summit y la cadena completa del Drakefire Amulet para Onyxia's Lair. Los nombres de bandas, misiones y personajes se quedan en inglés, como en el juego.

## Cuándo abren las bandas {#hora}

Las tres bandas se abren el **miércoles 9 de diciembre de 2026 a las 15:00 PST**, en el mismo momento en todo el mundo, para personajes de nivel 60. Convertido por nosotros:

| Dónde | Hora local |
|---|---|
| Pacífico (PST) | 9 de diciembre, 15:00 |
| Ciudad de México | 9 de diciembre, 17:00 |
| UTC | 9 de diciembre, 23:00 |
| España peninsular (CET) | 10 de diciembre, 00:00 |

En España, por tanto, las bandas abren **a medianoche entre el miércoles 9 y el jueves 10 de diciembre**.

## Reinicio semanal por región {#reinicio-semanal}

Blizzard dice que por ahora las bandas tienen previsto un reinicio cada semana, todas a la misma hora dentro de una región:

| Región | Reinicio |
|---|---|
| América y Latinoamérica | martes, 7:00 PST |
| Europa | miércoles, 5:00 CET |
| Corea | jueves, 8:00 KST |
| Taiwán | jueves, 7:00 CST |

La cuenta es nuestra, no de Blizzard: el primer reinicio cae el **martes 15 de diciembre** en América y el **miércoles 16 de diciembre** en Europa, así que la primera semana de bandas es más corta: unos 5 días y 16 horas en América y unos 6 días y 5 horas en Europa.

## Las tres bandas {#tres-bandas}

| Banda | Jugadores | Jefes | Dónde |
|---|---|---|---|
| **Barrow Deeps** | 10 | 8 | dentro del Mount Hyjal; entradas conectadas desde Mount Hyjal, Winterspring y Blackmaw Hold |
| **Hyjal Summit** | 20 | 13 | la cima del Mount Hyjal, cerca de Nordrassil |
| **Onyxia's Lair** | 40 | no indicado | en lo profundo de Dustwallow Marsh |

**Barrow Deeps** es la antigua prisión ya vista en el vídeo: el artículo confirma los ocho jefes y añade que se llega desde tres zonas. **Hyjal Summit** es la novedad del día: **13 jefes**, empieza con un combate contra un antiguo guardián y luego ofrece varios caminos por la montaña, entre ruinas en la superficie y bajo tierra, antes de los combates finales. Es con diferencia la mayor de las tres. **Onyxia's Lair** es el combate en tres fases contra la hermana de Nefarian; Blizzard aconseja reunir resistencia al fuego antes de entrar y estar listo para moverse cuando el combate cambia.

## El Drakefire Amulet para Onyxia's Lair {#drakefire-amulet}

Cada miembro del grupo debe tener el **Drakefire Amulet**. No hace falta equiparlo: basta con llevarlo en las bolsas. Se consigue con una cadena de misiones distinta para cada facción, con misiones élite y varias visitas a mazmorras de nivel 60, así que Blizzard aconseja empezar pronto e ir acompañado.

**Alianza**, en resumen:

1. Burning Steppes: "Dragonkin Menace" de Helendis Riverhorn, luego las seis misiones de "The True Masters".
2. Marshal Maxwell en Morgan's Vigil te envía a **Blackrock Depths** a buscar a Marshal Windsor ("Marshal Windsor", "Abandoned Hope").
3. De nuevo en Blackrock Depths: "A Crumpled Up Note" de los enanos Anvilrage, luego "A Shred of Hope" (Golem Lord Argelmach y General Angerforge) y "Jail Break!" para liberar a Windsor.
4. Stormwind: "Stormwind Rendezvous" con Squire Rowe en las puertas, "The Great Masquerade", y Highlord Bolvar Fordragon encarga "The Dragon's Eye".
5. **Upper Blackrock Spire**: la Blood of the Black Dragon Champion de General Drakkisath, y el amuleto.

**Horda**, en resumen:

1. Badlands: "Blood and Thunder" de Warlord Goretooth en Kargath, luego "Warlord's Command" en **Lower Blackrock Spire**.
2. Orgrimmar: Eitrigg y Thrall, luego "For the Horde!" (la cabeza de Warchief Rend Blackhand en Lower Blackrock Spire).
3. "What the Wind Carries" y "The Champion of the Horde": Rexxar en los caminos de Desolace, luego "The Testament of Rexxar" para Myranda the Hag en las Western Plaguelands y "Oculus Illusions".
4. Dustwallow Marsh: "Emberstrife" y las cuatro misiones de "The Test of Skulls" (Scryer, Somnus, Chronalis, Axtroz), luego "Ascension..." para el Dull Drakefire Amulet.
5. **Upper Blackrock Spire**: "Blood of the Black Dragon Champion" de General Drakkisath, y de vuelta a Rexxar por el amuleto.

Las dos cadenas terminan con General Drakkisath, así que todo el grupo necesita visitas a Upper Blackrock Spire. Las [correcciones del 3 de diciembre](/es/news/hotfixes-december-3-eye-for-an-eye-dire-maul-tribute-death) también arreglaron "A Crumpled-Up Note", que caía a jugadores de la Horda en Blackrock Depths: señal de que la cadena se está puliendo antes del 9.

## Lo que el artículo no dice {#lo-que-no-dice}

- **Botín y conjuntos de tier**: nada sobre lo que sueltan los jefes.
- **Reputación**: los Watchers y el Brooch of the Wardens, la puerta de Barrow Deeps del vídeo, no aparecen.
- Los **nombres de los jefes** de Barrow Deeps y Hyjal Summit, y si en Onyxia's Lair hay algo más que Onyxia.
- Horas de apertura distintas por región: solo hay una, global.

## Qué hacer antes del 9 {#antes-del-9}

Consejo nuestro, no de Blizzard: si quieres ver a Onyxia la primera semana, empieza ya la cadena del amuleto, porque pasa por Blackrock Depths, Lower y Upper Blackrock Spire. Para el resto de tareas a nivel máximo está nuestra guía sobre [qué hacer al nivel 60](/es/guides/wow-forever-level-60-endgame), y para el mapa de instancias la [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).`,
  ),
  faq: {
    en: [
      {
        q: "What time do WoW Forever raids open on 9 December?",
        a: "At 3:00 pm PST on 9 December 2026, at the same moment in every region. That is 6:00 pm EST, 11:00 pm UTC and midnight between 9 and 10 December in central Europe.",
      },
      {
        q: "When do WoW Forever raids reset?",
        a: "Once a week, all raids together within a region: Tuesday 7:00 am PST in the Americas, Wednesday 5:00 am CET in Europe, Thursday 8:00 am KST in Korea and Thursday 7:00 am CST in Taiwan.",
      },
      {
        q: "How many bosses are in Hyjal Summit and Barrow Deeps?",
        a: "According to Blizzard's article of 3 December 2026, Hyjal Summit has 13 bosses for 20 players and Barrow Deeps has eight bosses for 10 players.",
      },
      {
        q: "How do you get the Drakefire Amulet in WoW Forever?",
        a: "Through a faction questline. Alliance starts with Helendis Riverhorn in the Burning Steppes and goes through Blackrock Depths and Stormwind; Horde starts with Warlord Goretooth in the Badlands and goes through Lower Blackrock Spire, Desolace and Dustwallow Marsh. Both end by taking the Blood of the Black Dragon Champion from General Drakkisath in Upper Blackrock Spire.",
      },
      {
        q: "Does the whole raid need the Drakefire Amulet for Onyxia?",
        a: "Yes. Blizzard says every member of the raid must carry the Drakefire Amulet to enter Onyxia's Lair. It does not have to be equipped, only kept in the bags.",
      },
    ],
    it: [
      {
        q: "A che ora aprono le incursioni di WoW Forever in Italia?",
        a: "A mezzanotte fra mercoledì 9 e giovedì 10 dicembre 2026. Blizzard dà un orario unico per tutte le regioni: 9 dicembre alle 15:00 PST, cioè le 23:00 UTC.",
      },
      {
        q: "Quando si azzerano le incursioni di WoW Forever in Europa?",
        a: "Ogni mercoledì alle 5:00 CET, tutte e tre insieme. In America il reset è il martedì alle 7:00 PST. Il primo reset europeo, per nostro conto, cade mercoledì 16 dicembre.",
      },
      {
        q: "Quanti boss hanno Hyjal Summit e Barrow Deeps?",
        a: "Secondo l'articolo Blizzard del 3 dicembre 2026, Hyjal Summit ha 13 boss per 20 giocatori e Barrow Deeps ne ha otto per 10 giocatori.",
      },
      {
        q: "Come si ottiene la Drakefire Amulet in WoW Forever?",
        a: "Con una catena di missioni diversa per fazione. L'Alleanza comincia da Helendis Riverhorn nelle Burning Steppes e passa da Blackrock Depths e Stormwind; l'Orda comincia da Warlord Goretooth nelle Badlands e passa da Lower Blackrock Spire, Desolace e Dustwallow Marsh. Tutte e due finiscono prendendo il Blood of the Black Dragon Champion da General Drakkisath a Upper Blackrock Spire.",
      },
      {
        q: "Per Onyxia serve la Drakefire Amulet a tutto il gruppo?",
        a: "Sì. Blizzard dice che ogni membro del gruppo deve avere la Drakefire Amulet per entrare a Onyxia's Lair. Non serve indossarla, basta averla nelle borse.",
      },
    ],
    es: [
      {
        q: "¿A qué hora abren las bandas de WoW Forever en España y México?",
        a: "Blizzard da una hora única para todas las regiones: el 9 de diciembre de 2026 a las 15:00 PST. En España peninsular es medianoche entre el 9 y el 10 de diciembre; en Ciudad de México, las 17:00 del 9.",
      },
      {
        q: "¿Cuándo se reinician las bandas de WoW Forever?",
        a: "Una vez por semana, todas a la vez dentro de cada región: martes a las 7:00 PST en América y Latinoamérica, miércoles a las 5:00 CET en Europa, jueves a las 8:00 KST en Corea y jueves a las 7:00 CST en Taiwán.",
      },
      {
        q: "¿Cuántos jefes tienen Hyjal Summit y Barrow Deeps?",
        a: "Según el artículo de Blizzard del 3 de diciembre de 2026, Hyjal Summit tiene 13 jefes para 20 jugadores y Barrow Deeps tiene ocho para 10 jugadores.",
      },
      {
        q: "¿Cómo se consigue el Drakefire Amulet en WoW Forever?",
        a: "Con una cadena de misiones distinta para cada facción. La Alianza empieza con Helendis Riverhorn en Burning Steppes y pasa por Blackrock Depths y Stormwind; la Horda empieza con Warlord Goretooth en Badlands y pasa por Lower Blackrock Spire, Desolace y Dustwallow Marsh. Las dos terminan quitándole la Blood of the Black Dragon Champion a General Drakkisath en Upper Blackrock Spire.",
      },
      {
        q: "¿Todo el grupo necesita el Drakefire Amulet para Onyxia?",
        a: "Sí. Blizzard dice que cada miembro del grupo debe llevar el Drakefire Amulet para entrar en Onyxia's Lair. No hace falta equiparlo, basta con tenerlo en las bolsas.",
      },
    ],
  },
};

export default item;
