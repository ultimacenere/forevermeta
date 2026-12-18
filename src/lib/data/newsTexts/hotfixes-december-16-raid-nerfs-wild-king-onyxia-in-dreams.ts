import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 16/12/2026 con le cifre dei nerf alle incursioni. Fonti, lette il 17/12/2026 mattina:
 * - post 27 di Kaivax nel thread "WoW: Forever Hotfixes" (topic US 2403040, 17/12 01:45 UTC = 16/12 in America),
 *   uguale alla voce del 16/12 dell'articolo Blizzard News 24315281;
 * - risposta di Kaivax sul blocco settimanale (topic US 2452040, post 25, 16/12 23:49 UTC);
 * - Wowhead 384276 (17/12): dai log, Wild King -40% di vita (3,98 M → 2,39 M) e Crushing Brambles più forti del 35%
 *   (da 1.203 a 1.624 danni a colpo): non confermato da Blizzard, scritto come tale;
 * - Wowhead 384267 (16/12): Big Bauble Bag da 22 caselle, ricompensa di «The Wild King Must Die».
 * Lasciati fuori: attacco DDoS del 16/12 (Wowhead 384266, durato circa un'ora, anche su Midnight).
 * Aggiornata il 18/12: negli hotfix del 17/12 (post 28 del thread 2403040, 18/12 01:04 UTC) Blizzard dice che il -60% del
 * Wild King era un refuso (voluto -40%) e annulla la modifica ai Crushing Brambles di Nythus. News a parte.
 */
const HOTFIXES = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-16-2026/2403040/27";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-16-2026";
const LOCKOUT = "https://us.forums.blizzard.com/en/wow/t/weekly-raid-lockout-hasnt-reset-yet/2452040/25";
const WH_LOGS = "https://www.wowhead.com/forever/news/additional-changes-to-last-two-bosses-of-hyjal-summit-384276";
const WH_BAG = "https://www.wowhead.com/forever/news/new-22-slot-bag-available-in-wow-forever-384267";
const ANNOUNCE_SLUG = "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";
const DEC15_SLUG = "hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
const BOSS_SLUG = "umbrinoth-secret-ninth-boss-barrow-deeps-ice-bear-world-first";
const DEC17_SLUG = "hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40";

const item: NewsItem = {
  slug: "hotfixes-december-16-raid-nerfs-wild-king-onyxia-in-dreams",
  date: "2026-12-16",
  updated: "2026-12-18",
  source: "blizzard",
  topic: "news",
  url: HOTFIXES,
  image: media.newsHotfixesDec16.src,
  imageAlt: media.newsHotfixesDec16.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-onyxia-lair-guide"],
  title: n(
    "WoW Forever hotfixes of 16 December: the raid nerf numbers, Wild King and Onyxia much weaker, In Dreams fixed",
    "Hotfix di WoW Forever del 16 dicembre: le cifre dei nerf, Wild King e Onyxia molto più deboli, In Dreams",
    "Correcciones de WoW Forever del 16 de diciembre: las cifras de los nerfs, Wild King y Onyxia mucho más débiles",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 16 December: raid nerf numbers",
    "Hotfix WoW Forever 16 dicembre: le cifre dei nerf",
    "Correcciones WoW Forever 16/12: cifras de los nerfs",
  ),
  summary: n(
    "The raid nerfs announced for 16 December are live, and Blizzard has published the numbers. In Barrow Deeps and Hyjal Summit normal enemies lose another 15% health and 10% melee damage, and almost every boss is cut: the Wild King, Ravus and Darlissa and the Time-Lost Battalion lose 40% of their health (the 60% first written for the Wild King was a typo, Blizzard said on 17 December). Onyxia has a third less health. The hotfixes also repair the quest In Dreams and the Fury Warrior Enrage.",
    "I nerf alle incursioni annunciati per il 16 dicembre sono attivi e Blizzard ha pubblicato le cifre. A Barrow Deeps e Hyjal Summit i nemici normali perdono un altro 15% di vita e il 10% dei danni in mischia, e quasi tutti i boss vengono ridotti: il Wild King, Ravus e Darlissa e il Time-Lost Battalion perdono il 40% della vita (il 60% scritto prima per il Wild King era un refuso, ha detto Blizzard il 17 dicembre). Onyxia ha un terzo di vita in meno. Gli hotfix sistemano anche la missione In Dreams e l'Enrage del Guerriero Fury.",
    "Los nerfs a las bandas anunciados para el 16 de diciembre ya están activos y Blizzard ha publicado las cifras. En Barrow Deeps y Hyjal Summit los enemigos normales pierden otro 15% de salud y un 10% de daño cuerpo a cuerpo, y casi todos los jefes bajan: el Wild King, Ravus y Darlissa y el Time-Lost Battalion pierden un 40% de salud (el 60% escrito antes para el Wild King era una errata, dijo Blizzard el 17 de diciembre). Onyxia tiene un tercio menos de salud. Las correcciones arreglan además la misión In Dreams y el Enrage del guerrero Furia.",
  ),
  description: n(
    "WoW Forever hotfixes of 16 December 2026: raid nerf numbers for Barrow Deeps, Hyjal Summit and Onyxia, the In Dreams quest and Fury Enrage fixes.",
    "Hotfix di WoW Forever del 16/12/2026: le cifre dei nerf a Barrow Deeps, Hyjal Summit e Onyxia, la missione In Dreams e l'Enrage del Guerriero Fury.",
    "Correcciones de WoW Forever del 16/12/2026: cifras de los nerfs a Barrow Deeps, Hyjal Summit y Onyxia, la misión In Dreams y el Enrage de Furia.",
  ),
  highlights: {
    en: [
      { label: "Trash", text: "-15% health and -10% melee damage in both raids", anchor: "trash" },
      { label: "Barrow Deeps", text: "Ravus and Darlissa -40% health, Amethrax -20%", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Wild King -40% (the 60% was a typo)", anchor: "hyjal-summit" },
      { label: "Onyxia", text: "a third less health", anchor: "onyxia" },
      { label: "Also", text: "In Dreams, Fury Enrage, raid lockout display", anchor: "other" },
    ],
    it: [
      { label: "Nemici normali", text: "-15% di vita e -10% di danni in mischia nelle due incursioni", anchor: "nemici" },
      { label: "Barrow Deeps", text: "Ravus e Darlissa -40% di vita, Amethrax -20%", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Wild King -40% (il 60% era un refuso)", anchor: "hyjal-summit" },
      { label: "Onyxia", text: "un terzo di vita in meno", anchor: "onyxia" },
      { label: "Inoltre", text: "In Dreams, Enrage del Fury, blocco settimanale", anchor: "altro" },
    ],
    es: [
      { label: "Enemigos normales", text: "-15% de salud y -10% de daño cuerpo a cuerpo en las dos bandas", anchor: "enemigos" },
      { label: "Barrow Deeps", text: "Ravus y Darlissa -40% de salud, Amethrax -20%", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "Wild King -40% (el 60% era una errata)", anchor: "hyjal-summit" },
      { label: "Onyxia", text: "un tercio menos de salud", anchor: "onyxia" },
      { label: "Además", text: "In Dreams, Enrage de Furia, bloqueo semanal", anchor: "otros" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, added the 16 December list to the [hotfix thread](${HOTFIXES}) on 17 December at 01:45 UTC (02:45 CET); the same text is in the [Blizzard News article](${ARTICLE}). These are the figures behind the [nerfs announced the day before](/en/news/${ANNOUNCE_SLUG}), and they stack on top of [those of 15 December](/en/news/${DEC15_SLUG}). Spell and boss names stay in English, as in the game.

## Normal enemies in both raids {#trash}

In Barrow Deeps and Hyjal Summit all non-boss enemies lose **another 15% of health and 10% of melee damage**. In Barrow Deeps the Crystal Revenants become immune to crowd control, the Blackmaw Totemics' Fire Nova does 45% less damage and the Hungering Felhounds can no longer be subjugated or feared.

## Barrow Deeps, boss by boss {#barrow-deeps}

- **Chillhowl**: -14% health, -10% melee, Blizzard -20%.
- **Khalith the Dreadspinner**: -10% health and slower; Broodweaver Arrax -30% melee; Ruinous Blight and Dreadful Pierce hit much softer.
- **Amethrax**: -20% health and melee, Jagged Wounds lasts 15 seconds (was 20).
- **Elder Tangleclaw**: -10% health, -20% melee, totems and Crushing Waters -20% health.
- **Well of Sorrow**: enrage timer 60 seconds longer, Merciless Flood and Power Overwhelming -25%.
- **Ravus and Darlissa**: **-40% health and melee**, and charmed players get a smaller health bonus.
- **Del'lynar Songwood**: -20% health and melee, more time before Inexorable Advance.
- **Sonya Darkhallow**: -20% health, Deepening Shadows halved, Fan of Knives smaller and slower.

[Umbrinoth](/en/news/${BOSS_SLUG}), the secret ninth boss, is not on the list, as promised.

## Hyjal Summit, boss by boss {#hyjal-summit}

- **Bandalar**: -30% melee, Thorns Aura -40%.
- **Time-Lost Battalion**: the three bosses **-40% health**, Boulder Toss -60%.
- **Old Gloomlurker**: -30% melee, Mournful Blow -40%.
- **Kathris**: -20% health, Fragmented Soul -80% health, Tortured Mind on 5 targets (was 7).
- **Elder Minderel**: -20% health, Huntress Glaives jumps to 2 targets (was 4), creatures that get stuck teleport back.
- **Council of Thorns**: -15% health, Treants -50%, Mass Insect Swarm on 5 targets (was 10).
- **Ancient of Decay**: -35% health, half as many exploding mushrooms, Spore Explosion -60%.
- **Sylvestris Dusksong**: -30% health for her and Stormwraith, Ruination on 5 targets (was 8).
- **Gharalis**: -30% melee, Vicious Bite much weaker.
- **Anara Chillwind**: -10% health, Lunar Mark on 3 targets (was 6).
- **Tracker Stillwind**: -30% health, no more Thrash or Biting Chill.
- **Nythus**: -20% health, Rootbound Agony and Emerald Lightning -40%.
- **The Wild King**: **-60% health** in the notes, Dreamfall -60%, -30% melee.

**What the logs say.** [Wowhead compared logs](${WH_LOGS}) from before and after: the Wild King went from about 3.98 to 2.39 million health, so **-40%, not -60%**. And on Nythus the Crushing Brambles, which should have lost 10% damage, now hit about **35% harder** (from 1,203 to 1,624 per tick): kill the Brambles fast and keep a health potion ready. Blizzard has not commented yet; these are Wowhead's readings, not official figures.

**Update of 18 December 2026.** In the [hotfixes of 17 December](/en/news/${DEC17_SLUG}) Blizzard confirmed both readings: the Wild King's "-60%" was a **typo** and the intended cut is **40%**, while the Crushing Brambles change "did not work as intended" and has been **removed entirely**, so they hit as they did before 16 December.

## Onyxia {#onyxia}

In **Onyxia's Lair** Onyxia loses **33% of her health**, the Onyxian Lair Guards and the Onyxian Whelps 30%. The fight is described in our [Onyxia guide](/en/guides/wow-forever-onyxia-lair-guide).

## Everything else {#other}

- **Fury Warrior**: Enrage now gives the right damage bonus after a critical hit taken.
- **In Dreams** (Western Plaguelands): Taelan and Tirion disappear sooner after the event, Tirion's map marker shows up reliably, and the quest can also be handed in to Tirion in Eastern Plaguelands. Blizzard says the event itself, its story and its difficulty are unchanged.
- **Items**: Snowballs no longer trigger other effects, except holiday cheer; Hyjal Berries drop from Hyjal Bears and the Deadwood Furbolgs of the zone.
- **Raid lockouts**: some players saw last week's raids still locked in the Group Finder. Kaivax [answered](${LOCKOUT}) on 16 December that it is a display bug only: the raids have reset.
- **A 22-slot bag**: according to [Wowhead](${WH_BAG}), the reward added on 15 December to the quest "The Wild King Must Die" is the **Big Bauble Bag**, the largest bag in the game so far. If you finished the quest earlier, ask Rix Xizzix in Booty Bay.

Tactics updated to these changes are in our guides to [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Kaivax, Community Manager di Blizzard, ha aggiunto la lista del 16 dicembre al [thread degli hotfix](${HOTFIXES}) il 17 dicembre alle 2:45 italiane; lo stesso testo è nell'[articolo di Blizzard News](${ARTICLE}). Sono le cifre dei [nerf annunciati il giorno prima](/it/news/${ANNOUNCE_SLUG}), e si sommano a [quelli del 15 dicembre](/it/news/${DEC15_SLUG}). I nomi di incantesimi e boss restano in inglese, come nel gioco.

## I nemici normali delle due incursioni {#nemici}

A Barrow Deeps e Hyjal Summit tutti i nemici che non sono boss perdono **un altro 15% di vita e il 10% dei danni in mischia**. A Barrow Deeps i Crystal Revenants diventano immuni al controllo, la Fire Nova dei Blackmaw Totemics fa il 45% di danni in meno e gli Hungering Felhounds non si possono più soggiogare né spaventare.

## Barrow Deeps, boss per boss {#barrow-deeps}

- **Chillhowl**: -14% di vita, -10% in mischia, Blizzard -20%.
- **Khalith the Dreadspinner**: -10% di vita e più lenta; Broodweaver Arrax -30% in mischia; Ruinous Blight e Dreadful Pierce fanno molto meno male.
- **Amethrax**: -20% di vita e in mischia, Jagged Wounds dura 15 secondi (prima 20).
- **Elder Tangleclaw**: -10% di vita, -20% in mischia, totem e Crushing Waters -20% di vita.
- **Well of Sorrow**: enrage 60 secondi più tardi, Merciless Flood e Power Overwhelming -25%.
- **Ravus e Darlissa**: **-40% di vita e in mischia**, e i giocatori ammaliati ricevono meno vita in più.
- **Del'lynar Songwood**: -20% di vita e in mischia, più tempo prima di Inexorable Advance.
- **Sonya Darkhallow**: -20% di vita, Deepening Shadows dimezzata, Fan of Knives più piccolo e meno frequente.

[Umbrinoth](/it/news/${BOSS_SLUG}), il nono boss segreto, non è nella lista, come promesso.

## Hyjal Summit, boss per boss {#hyjal-summit}

- **Bandalar**: -30% in mischia, Thorns Aura -40%.
- **Time-Lost Battalion**: i tre boss **-40% di vita**, Boulder Toss -60%.
- **Old Gloomlurker**: -30% in mischia, Mournful Blow -40%.
- **Kathris**: -20% di vita, Fragmented Soul -80% di vita, Tortured Mind su 5 bersagli (prima 7).
- **Elder Minderel**: -20% di vita, Huntress Glaives rimbalza su 2 bersagli (prima 4), le creature bloccate si teletrasportano.
- **Council of Thorns**: -15% di vita, Treant -50%, Mass Insect Swarm su 5 bersagli (prima 10).
- **Ancient of Decay**: -35% di vita, metà dei funghi esplosivi, Spore Explosion -60%.
- **Sylvestris Dusksong**: -30% di vita per lei e per Stormwraith, Ruination su 5 bersagli (prima 8).
- **Gharalis**: -30% in mischia, Vicious Bite molto più debole.
- **Anara Chillwind**: -10% di vita, Lunar Mark su 3 bersagli (prima 6).
- **Tracker Stillwind**: -30% di vita, niente più Thrash né Biting Chill.
- **Nythus**: -20% di vita, Rootbound Agony ed Emerald Lightning -40%.
- **The Wild King**: **-60% di vita** nelle note, Dreamfall -60%, -30% in mischia.

**Cosa dicono i log.** [Wowhead ha confrontato i log](${WH_LOGS}) di prima e di dopo: il Wild King è passato da circa 3,98 a 2,39 milioni di vita, quindi **-40% e non -60%**. E su Nythus i Crushing Brambles, che dovevano perdere il 10% dei danni, ora colpiscono circa il **35% più forte** (da 1.203 a 1.624 a colpo): i Brambles vanno abbattuti subito e serve una pozione di cura a portata di mano. Blizzard non ha ancora commentato: sono letture di Wowhead, non cifre ufficiali.

**Aggiornamento del 18 dicembre 2026.** Negli [hotfix del 17 dicembre](/it/news/${DEC17_SLUG}) Blizzard ha confermato tutte e due le letture: il "-60%" del Wild King era un **refuso** e il taglio voluto è del **40%**, mentre la modifica ai Crushing Brambles "non ha funzionato come previsto" ed è stata **tolta del tutto**, quindi colpiscono come prima del 16 dicembre.

## Onyxia {#onyxia}

A **Onyxia's Lair** Onyxia perde il **33% della vita**, gli Onyxian Lair Guards e gli Onyxian Whelps il 30%. Lo scontro è spiegato nella nostra [guida a Onyxia](/it/guides/wow-forever-onyxia-lair-guide).

## Tutto il resto {#altro}

- **Guerriero Fury**: Enrage ora dà il bonus giusto ai danni dopo un colpo critico subito.
- **In Dreams** (Western Plaguelands): Taelan e Tirion spariscono prima dopo l'evento, il segnalino di Tirion sulla mappa compare sempre e la missione si può consegnare anche a Tirion negli Eastern Plaguelands. Blizzard precisa che l'evento, la storia e la difficoltà non cambiano.
- **Oggetti**: le palle di neve non attivano più altri effetti, salvo l'allegria delle feste; le Hyjal Berries cadono dagli Hyjal Bears e dai Deadwood Furbolgs della zona.
- **Blocco settimanale delle incursioni**: alcuni giocatori vedevano ancora bloccate nella ricerca gruppi le incursioni della settimana scorsa. Kaivax [ha risposto](${LOCKOUT}) il 16 dicembre che è solo un errore di visualizzazione: le incursioni si sono azzerate.
- **Una borsa da 22 caselle**: secondo [Wowhead](${WH_BAG}) la ricompensa aggiunta il 15 dicembre alla missione "The Wild King Must Die" è la **Big Bauble Bag**, la borsa più grande del gioco finora. Chi aveva già finito la missione la chiede a Rix Xizzix a Booty Bay.

Le tattiche aggiornate a queste modifiche sono nelle nostre guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Kaivax, Community Manager de Blizzard, añadió la lista del 16 de diciembre al [hilo de correcciones](${HOTFIXES}) el 17 de diciembre a las 01:45 UTC (02:45 CET); el mismo texto está en el [artículo de Blizzard News](${ARTICLE}). Son las cifras de los [nerfs anunciados el día anterior](/es/news/${ANNOUNCE_SLUG}), y se suman a [los del 15 de diciembre](/es/news/${DEC15_SLUG}). Los nombres de hechizos y jefes se quedan en inglés, como en el juego.

## Los enemigos normales de las dos bandas {#enemigos}

En Barrow Deeps y Hyjal Summit todos los enemigos que no son jefes pierden **otro 15% de salud y un 10% de daño cuerpo a cuerpo**. En Barrow Deeps los Crystal Revenants se vuelven inmunes al control, la Fire Nova de los Blackmaw Totemics hace un 45% menos de daño y los Hungering Felhounds ya no se pueden subyugar ni asustar.

## Barrow Deeps, jefe a jefe {#barrow-deeps}

- **Chillhowl**: -14% de salud, -10% cuerpo a cuerpo, Blizzard -20%.
- **Khalith the Dreadspinner**: -10% de salud y más lenta; Broodweaver Arrax -30% cuerpo a cuerpo; Ruinous Blight y Dreadful Pierce duelen mucho menos.
- **Amethrax**: -20% de salud y cuerpo a cuerpo, Jagged Wounds dura 15 segundos (antes 20).
- **Elder Tangleclaw**: -10% de salud, -20% cuerpo a cuerpo, tótems y Crushing Waters -20% de salud.
- **Well of Sorrow**: enrage 60 segundos más tarde, Merciless Flood y Power Overwhelming -25%.
- **Ravus y Darlissa**: **-40% de salud y cuerpo a cuerpo**, y los jugadores hechizados reciben menos salud extra.
- **Del'lynar Songwood**: -20% de salud y cuerpo a cuerpo, más tiempo antes de Inexorable Advance.
- **Sonya Darkhallow**: -20% de salud, Deepening Shadows a la mitad, Fan of Knives más pequeño y menos frecuente.

[Umbrinoth](/es/news/${BOSS_SLUG}), el noveno jefe secreto, no está en la lista, como se prometió.

## Hyjal Summit, jefe a jefe {#hyjal-summit}

- **Bandalar**: -30% cuerpo a cuerpo, Thorns Aura -40%.
- **Time-Lost Battalion**: los tres jefes **-40% de salud**, Boulder Toss -60%.
- **Old Gloomlurker**: -30% cuerpo a cuerpo, Mournful Blow -40%.
- **Kathris**: -20% de salud, Fragmented Soul -80% de salud, Tortured Mind sobre 5 objetivos (antes 7).
- **Elder Minderel**: -20% de salud, Huntress Glaives salta a 2 objetivos (antes 4), las criaturas atascadas se teletransportan.
- **Council of Thorns**: -15% de salud, Treants -50%, Mass Insect Swarm sobre 5 objetivos (antes 10).
- **Ancient of Decay**: -35% de salud, la mitad de setas explosivas, Spore Explosion -60%.
- **Sylvestris Dusksong**: -30% de salud para ella y para Stormwraith, Ruination sobre 5 objetivos (antes 8).
- **Gharalis**: -30% cuerpo a cuerpo, Vicious Bite mucho más débil.
- **Anara Chillwind**: -10% de salud, Lunar Mark sobre 3 objetivos (antes 6).
- **Tracker Stillwind**: -30% de salud, ya no usa Thrash ni Biting Chill.
- **Nythus**: -20% de salud, Rootbound Agony y Emerald Lightning -40%.
- **The Wild King**: **-60% de salud** en las notas, Dreamfall -60%, -30% cuerpo a cuerpo.

**Lo que dicen los registros.** [Wowhead comparó los registros](${WH_LOGS}) de antes y de después: el Wild King pasó de unos 3,98 a 2,39 millones de salud, así que **-40% y no -60%**. Y en Nythus los Crushing Brambles, que debían perder un 10% de daño, ahora golpean un **35% más fuerte** (de 1.203 a 1.624 por golpe): hay que acabar rápido con los Brambles y tener a mano una poción de salud. Blizzard aún no ha comentado nada: son lecturas de Wowhead, no cifras oficiales.

**Actualización del 18 de diciembre de 2026.** En las [correcciones del 17 de diciembre](/es/news/${DEC17_SLUG}) Blizzard confirmó las dos lecturas: el "-60%" del Wild King era una **errata** y el recorte buscado es del **40%**, mientras que el cambio a los Crushing Brambles "no funcionó como se esperaba" y se ha **retirado por completo**, así que golpean como antes del 16 de diciembre.

## Onyxia {#onyxia}

En **Onyxia's Lair** Onyxia pierde un **33% de su salud**, y los Onyxian Lair Guards y los Onyxian Whelps un 30%. El combate se explica en nuestra [guía de Onyxia](/es/guides/wow-forever-onyxia-lair-guide).

## Todo lo demás {#otros}

- **Guerrero Furia**: Enrage ya da el bono de daño correcto tras recibir un golpe crítico.
- **In Dreams** (Western Plaguelands): Taelan y Tirion desaparecen antes tras el evento, el marcador de Tirion en el mapa aparece siempre y la misión también se puede entregar a Tirion en Eastern Plaguelands. Blizzard aclara que el evento, su historia y su dificultad no cambian.
- **Objetos**: las bolas de nieve ya no activan otros efectos, salvo la alegría festiva; las Hyjal Berries caen de los Hyjal Bears y de los Deadwood Furbolgs de la zona.
- **Bloqueo semanal de bandas**: algunos jugadores seguían viendo bloqueadas en el buscador de grupos las bandas de la semana pasada. Kaivax [respondió](${LOCKOUT}) el 16 de diciembre que es solo un error visual: las bandas se han reiniciado.
- **Una bolsa de 22 casillas**: según [Wowhead](${WH_BAG}), la recompensa añadida el 15 de diciembre a la misión "The Wild King Must Die" es la **Big Bauble Bag**, la bolsa más grande del juego por ahora. Si ya habías terminado la misión, pídesela a Rix Xizzix en Booty Bay.

Las tácticas al día con estos cambios están en nuestras guías de [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide) y [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "How much was the Wild King nerfed in WoW Forever?",
        a: "40% health, plus Dreamfall -60% and -30% melee. The notes of 16 December 2026 said -60%, but on 17 December Blizzard called it a typo; Wowhead's logs had already measured about 3.98 to 2.39 million.",
      },
      {
        q: "Are the 16 December raid nerfs live in WoW Forever?",
        a: "Yes. Blizzard listed them in the hotfixes of 16 December: less health and damage for normal enemies and almost every boss in Barrow Deeps and Hyjal Summit, and a third less health for Onyxia.",
      },
      {
        q: "Why do my WoW Forever raids still look locked after the reset?",
        a: "It is a display bug in the Group Finder. Blizzard says the raids have reset and you can enter them as normal this week.",
      },
    ],
    it: [
      {
        q: "Di quanto è stato indebolito il Wild King in WoW Forever?",
        a: "Del 40% della vita, più Dreamfall -60% e -30% in mischia. Le note del 16 dicembre 2026 dicevano -60%, ma il 17 dicembre Blizzard l'ha chiamato un refuso; i log di Wowhead avevano già misurato circa da 3,98 a 2,39 milioni.",
      },
      {
        q: "I nerf alle incursioni del 16 dicembre sono attivi in WoW Forever?",
        a: "Sì. Blizzard li ha elencati negli hotfix del 16 dicembre: meno vita e danni per i nemici normali e per quasi tutti i boss di Barrow Deeps e Hyjal Summit, e un terzo di vita in meno per Onyxia.",
      },
      {
        q: "Perché le incursioni di WoW Forever risultano ancora bloccate dopo il reset?",
        a: "È un errore di visualizzazione della ricerca gruppi. Blizzard dice che le incursioni si sono azzerate e che questa settimana si entra normalmente.",
      },
    ],
    es: [
      {
        q: "¿Cuánto se ha debilitado al Wild King en WoW Forever?",
        a: "Un 40% de salud, más Dreamfall -60% y -30% cuerpo a cuerpo. Las notas del 16 de diciembre de 2026 decían -60%, pero el 17 de diciembre Blizzard lo llamó una errata; los registros de Wowhead ya habían medido de unos 3,98 a 2,39 millones.",
      },
      {
        q: "¿Están activos en WoW Forever los nerfs a las bandas del 16 de diciembre?",
        a: "Sí. Blizzard los incluyó en las correcciones del 16 de diciembre: menos salud y daño para los enemigos normales y casi todos los jefes de Barrow Deeps y Hyjal Summit, y un tercio menos de salud para Onyxia.",
      },
      {
        q: "¿Por qué mis bandas de WoW Forever siguen bloqueadas tras el reinicio?",
        a: "Es un error visual del buscador de grupos. Blizzard dice que las bandas se han reiniciado y que esta semana se entra con normalidad.",
      },
    ],
  },
};

export default item;
