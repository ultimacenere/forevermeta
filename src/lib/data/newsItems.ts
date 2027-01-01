import type { NewsItem } from "./news";
import { media } from "../media";
import darkspear from "./newsTexts/darkspear-islands-pvp";
import skyborne from "./newsTexts/skyborne-visual-updates";
import aggrend from "./newsTexts/aggrend-dungeon-leveling";
import classDeepDives from "./newsTexts/class-deep-dives";
import octoberFifteen from "./newsTexts/beta-notes-october-15";
import levelingPast30 from "./newsTexts/leveling-past-30-video";
import nameReservation from "./newsTexts/name-reservation-times";
import nineDungeons from "./newsTexts/nine-dungeons-raids";
import campingOfficial from "./newsTexts/camping-official";
import rpPvp from "./newsTexts/roleplay-pvp-ruleset";
import betaEnd from "./newsTexts/beta-end-celebration";
import podcast5 from "./newsTexts/podcast-episode-5";
import racialsFinalPass from "./newsTexts/racials-final-pass-october-26";
import nameReservationOpening from "./newsTexts/name-reservation-opening-october-27";
import layeringCadence from "./newsTexts/blizzard-layering-cadence-dual-spec";
import launchTimes from "./newsTexts/launch-times-starter-guide";
import podcast6 from "./newsTexts/podcast-episode-6";
import classHotfixes from "./newsTexts/class-hotfixes-october-28-30";
import nameFilterFactions from "./newsTexts/name-filter-fix-faction-locks";
import devNotesNov2 from "./newsTexts/development-notes-november-2";
import eveGuides from "./newsTexts/launch-eve-official-guides";
import launchDay from "./newsTexts/launch-day-november-4";
import taldramir from "./newsTexts/taldramir-violet-dust-twitch";
import knownIssuesNov5 from "./newsTexts/known-issues-november-5";
import dayTwo from "./newsTexts/day-two-layering-portals-maintenance";
import firstWeekTips from "./newsTexts/first-week-tips-groups-escorts-lordaeron";
import rulesetsVideo from "./newsTexts/rulesets-video-faction-limits";
import firstWeekRecord from "./newsTexts/first-week-record-launch-crash-totems";
import factionBalanceNov10 from "./newsTexts/pvp-faction-balance-november-10";
import classTuningNov10 from "./newsTexts/class-tuning-november-10";
import dungeonXpGold from "./newsTexts/dungeon-xp-quest-gold-november-10";
import raidsInterviews from "./newsTexts/raids-december-9-developer-interviews";
import byTheNumbers from "./newsTexts/forever-by-the-numbers-15-million-characters";
import blackmawEconomy from "./newsTexts/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17";
import hotfixesNov13 from "./newsTexts/hotfixes-november-13-19-classes-items";
import podcasts78 from "./newsTexts/podcast-episodes-7-8-lore-classes";
import pvpRanksVideo from "./newsTexts/pvp-ranks-honor-rank-points-seasons-journey-video";
import classTuningDec4 from "./newsTexts/class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs";
import podcast9 from "./newsTexts/podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff";
import pirateRaidTeaser from "./newsTexts/pirate-raid-teaser-10-player-unannounced-podcast-9";
import hotfixesDec7 from "./newsTexts/hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents";
import roadToEternity from "./newsTexts/road-to-eternity-short-story-blackthorne-wild-king-hyjal";
import numbers2026 from "./newsTexts/blizzard-2026-numbers-sharp-arrow-flight-path-blizzcon-2028";
import hotfixesDec8 from "./newsTexts/hotfixes-december-8-pet-health-craftsman-writs-crafting-costs";
import dungeonDynamics from "./newsTexts/dungeon-dynamics-video-group-finder-need-greed-honor-system";
import raidsLive from "./newsTexts/raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";
import hotfixesDec9 from "./newsTexts/hotfixes-december-9-world-buffs-all-capital-cities-darkmoon-decks";
import raidNerfsDec10 from "./newsTexts/raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
import podcast10 from "./newsTexts/podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";
import hotfixesNov20 from "./newsTexts/hotfixes-november-20-dungeon-resets-stormshroud";
import worldBuffsBug from "./newsTexts/world-buffs-loading-screen-bug-aidan-moon";
import hotfixesNov23 from "./newsTexts/hotfixes-november-23-world-buffs-mortal-strike-uldaman";
import alAkethComic from "./newsTexts/al-aketh-rising-comic-skyborne-constable-aonda";
import classUtilityVideo from "./newsTexts/class-utility-groups-video-battle-shout-banes";
import hotfixesNov25 from "./newsTexts/hotfixes-november-25-balance-druid-alterac-valley-riding";
import direMaulTribute from "./newsTexts/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush";
import ptrLauncher from "./newsTexts/wow-forever-ptr-battle-net-launcher-next-content-update";
import executiveProducer from "./newsTexts/ion-hazzikostas-executive-producer-wow-holly-longdale-new-role";
import firstRaidsVideo from "./newsTexts/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged";
import hotfixesDec1 from "./newsTexts/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions";
import raidsGoLive from "./newsTexts/raids-go-live-december-9-time-weekly-reset-drakefire-amulet";
import hotfixesDec3 from "./newsTexts/hotfixes-december-3-eye-for-an-eye-dire-maul-tribute-death";
import flowOfCombat from "./newsTexts/flow-of-combat-video-pull-crowd-control-threat";
import raidLootEffects from "./newsTexts/raid-loot-day-night-season-effects-moonwoven-bulwark";
import missingCharacters from "./newsTexts/missing-characters-character-gone-wow-forever-fix";
import dawnWaker from "./newsTexts/dawn-waker-secret-solved-eluvitor-shendorei-wisp";
import taldramirStats from "./newsTexts/taldramir-stats-legendary-healer-staff-visible-in-game";
import hotfixesDec11 from "./newsTexts/hotfixes-december-11-flask-elixir-costs-anara-chillwind-undermine-crate";
import raidLootUpdate from "./newsTexts/raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit";
import classTuningDec15 from "./newsTexts/class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";
import freeTrial from "./newsTexts/wow-forever-free-trial-level-10-windows-limits";
import hotfixesDec14 from "./newsTexts/hotfixes-december-14-winters-chill-underdusk-frenzy-raid-loot-live";
import majorUpdate2027 from "./newsTexts/major-update-preview-2027-ion-hazzikostas-after-eclipse";
import pvpGearBuff from "./newsTexts/pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina";
import hotfixesDec15 from "./newsTexts/hotfixes-december-15-healer-warrior-buffs-live-raid-trash-health";
import umbrinoth from "./newsTexts/umbrinoth-secret-ninth-boss-barrow-deeps-ice-bear-world-first";
import ptrOpen from "./newsTexts/wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode";
import raidNerfsDec16 from "./newsTexts/raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";
import hardcoreFeb4 from "./newsTexts/wow-forever-hardcore-ruleset-release-date-february-4-self-found-ptr";
import hotfixesDec16 from "./newsTexts/hotfixes-december-16-raid-nerfs-wild-king-onyxia-in-dreams";
import hotfixesDec17 from "./newsTexts/hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40";
import professionsCampfireVideo from "./newsTexts/professions-campfire-video-camp-objects-blueprints";
import hotfixesDec18 from "./newsTexts/hotfixes-december-18-camping-buffs-iron-will-riding-letter-fewer-changes";
import mageTuningDec22 from "./newsTexts/mage-tuning-december-22-fireball-pyroblast-arcane-damage-buffs";
import noWowTokenBoost from "./newsTexts/no-wow-token-or-boost-in-wow-forever-blizzard-confirms";
import hotfixesDec22 from "./newsTexts/dragonbreath-chili-oils-nerf-arcanum-of-rapidity-dire-maul-sap-december-22";
import winterVeilPresents from "./newsTexts/wow-forever-winter-veil-presents-december-25-tree-contents-by-level";
import populationAlliance from "./newsTexts/wow-forever-population-alliance-overtakes-horde-human-most-played-race";
import associateGameDirector from "./newsTexts/johnny-cash-associate-game-director-wow-forever-classic";
import raidDpsWeek3 from "./newsTexts/wow-forever-raid-dps-rankings-week-3-subtlety-rogue-arcane-mage";
import wuberAddon from "./newsTexts/wuber-addon-warlock-summons-3-0-vig-priority-removed-blizzard";
import awards2026 from "./newsTexts/wow-forever-mmorpg-of-the-year-2026-awards-blizzard-studio";
import wuberFinal from "./newsTexts/wuber-addon-final-version-4-2-0-development-ends-wyft-fork";
import economyHold from "./newsTexts/temporary-economy-hold-gold-gift-friend-blizzard-support";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/** Note di sviluppo della beta dell'8 ottobre 2026 (Kaivax, Community Manager, forum ufficiale US). */
const DEV_NOTES_OCT_8 = "https://us.forums.blizzard.com/en/wow/t/wow-forever-beta-development-notes-%E2%80%93-updated-october-8/2360696/5";

/** Le news di ForeverMeta, in inglese, italiano e spagnolo. Ognuna con una copertina diversa e la sua fonte. */
export const newsItems: NewsItem[] = [
  {
    slug: "beta-development-notes-october-8",
    date: "2026-10-08",
    source: "blizzard",
    topic: "beta",
    url: DEV_NOTES_OCT_8,
    image: media.dalaran.src,
    imageAlt: media.dalaran.alt,
    guides: ["wow-forever-zones-dungeons-raids", "wow-forever-legacy-system"],
    title: n(
      "WoW Forever beta, 8 October notes: City of Dalaran opens, Rage is recalculated, 16 Legacy Points for testers",
      "Beta di WoW Forever, note dell'8 ottobre: apre City of Dalaran, Ira ricalcolata, 16 Legacy Points ai tester",
      "Beta de WoW Forever, notas del 8 de octubre: abre City of Dalaran, se recalcula la Ira y 16 puntos de legado",
    ),
    metaTitle: n("WoW Forever beta notes, 8 October: City of Dalaran", "WoW Forever: note della beta dell'8 ottobre", "WoW Forever: notas de la beta del 8 de octubre"),
    summary: n(
      "Blizzard's third weekly update to the WoW Forever beta opens the City of Dalaran dungeon for testing, raises dungeon XP by about 20% and fixes how Rage is earned from damage taken. Every tester also gets 16 Legacy Points.",
      "Il terzo aggiornamento settimanale della beta di WoW Forever apre al test il dungeon City of Dalaran, alza di circa il 20% l'esperienza nei dungeon e corregge l'Ira che si guadagna dai danni subiti. Tutti i tester ricevono anche 16 Legacy Points.",
      "La tercera actualización semanal de la beta de WoW Forever abre a las pruebas la mazmorra City of Dalaran, sube un 20% la experiencia en mazmorras y corrige la Ira que se gana al recibir daño. Además, todos los probadores reciben 16 puntos de legado.",
    ),
    description: n(
      "WoW Forever beta notes of 8 October 2026: City of Dalaran testable, about 20% more dungeon XP, Rage from damage fixed and 16 Legacy Points.",
      "Note della beta di WoW Forever dell'8 ottobre 2026: City of Dalaran in test, +20% di esperienza nei dungeon, Ira corretta e 16 Legacy Points.",
      "Notas de la beta de WoW Forever del 8 de octubre: City of Dalaran en pruebas, un 20% más de experiencia en mazmorras, Ira corregida y 16 puntos de legado.",
    ),
    highlights: {
      en: [
        { label: "City of Dalaran", text: "the new dungeon can be tested", anchor: "dalaran" },
        { label: "More XP in dungeons", text: "about +20% from kills, and a fairer group XP rule", anchor: "xp" },
        { label: "Rage", text: "three bugs fixed, typical Warriors and Druids should get more", anchor: "rage" },
        { label: "Classes", text: "changes for eight classes out of nine", anchor: "classes" },
        { label: "Legacy System", text: "16 Legacy Points for every tester", anchor: "legacy" },
      ],
      it: [
        { label: "City of Dalaran", text: "il nuovo dungeon si può provare", anchor: "dalaran" },
        { label: "Più esperienza nei dungeon", text: "circa +20% dalle uccisioni e una regola più giusta in gruppo", anchor: "esperienza" },
        { label: "Ira", text: "tre bug corretti, Guerrieri e Druidi dovrebbero riceverne di più", anchor: "ira" },
        { label: "Classi", text: "modifiche per otto classi su nove", anchor: "classi" },
        { label: "Legacy System", text: "16 Legacy Points a ogni tester", anchor: "legacy" },
      ],
      es: [
        { label: "City of Dalaran", text: "ya se puede probar la nueva mazmorra", anchor: "dalaran" },
        { label: "Más experiencia en mazmorras", text: "un 20% más por muertes y una regla de grupo más justa", anchor: "experiencia" },
        { label: "Ira", text: "tres errores corregidos; guerreros y druidas deberían recibir más", anchor: "ira" },
        { label: "Clases", text: "cambios para ocho de las nueve clases", anchor: "clases" },
        { label: "Sistema de legado", text: "16 puntos de legado para cada probador", anchor: "legado" },
      ],
    },
    body: n(
      `On 8 October 2026 Kaivax, Community Manager at Blizzard, updated the official WoW Forever beta development notes for the third Thursday in a row. Here is what changed for players, in short. Spell and talent names stay in English, as in the notes.

## City of Dalaran {#dalaran}

The **City of Dalaran** dungeon, one of the nine new dungeons of Forever, is now open for testing. Blizzard has not published its level range yet. You can find all nine in our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).

## More experience in dungeons {#xp}

- Experience from kills in dungeons goes up by **about 20%**.
- Group experience no longer applies a penalty based on the highest-level member: each player's own level counts, as in Classic Era. If a member is far above the enemy's level, nobody gets experience, as before.

## Rage {#rage}

Blizzard fixed three bugs in how Rage is earned from damage taken (it used the player's health instead of the creature's expected health, it ignored critical and crushing hit multipliers, and it counted absorbed damage) and rebalanced it around an armor value of 20–40% depending on level, instead of a tank-like 50%. According to the notes, typical Warriors and Druids should get more Rage.

## Classes {#classes}

- **Druid**: Mana Potions work again in Bear, Dire Bear and Cat Form; 100% extra Rage from crits (was 75%); Bear and Dire Bear Form threat bonus 50% (was 30%); Thorns back to its original base damage with a 6% spell power ratio; Predatory Instincts renamed Natural Instinct.
- **Hunter**: Disengage threat reduction doubled as intended; Expose Prey lasts 10 seconds (was 5).
- **Mage**: Impact no longer triggers from Flamestrike's periodic damage; low ranks of Frostbolt, Fireball and Arcane Missiles retuned.
- **Paladin**: Retribution Aura uses the Paladin's spell power, with its original base damage and a 6% ratio; Reckoning triggers at most every 1.5 seconds.
- **Priest**: Penance damage and healing reduced and its costs reworked; low ranks of Smite, Lesser Heal and Heal retuned.
- **Shaman**: Flametongue Totem uses the target's attack speed; low ranks of Lightning Bolt retuned.
- **Warlock**: low ranks of Shadow Bolt retuned; the current pet is stunned while you summon another one.
- **Warrior**: Deep Wounds is required again for Impale; Demoralizing Shout now generates threat on all targets.
- **Rogue**: no class changes in this update.

The full list, update by update, is on our [beta changes page](/en/changes).

## Legacy System {#legacy}

Every tester has completed a Legacy Challenge and received **16 Legacy Points**, so the Legacy trees can be tested. During the beta, resetting Legacy talents costs 1 silver at the lowest step. More in our [Legacy System guide](/en/guides/wow-forever-legacy-system).

## Other changes {#other}

Voice chat with Discord Voice (set by the group leader), a voice mode in Group Finder postings, an updated Inspect window, fixes for gamepad and Mac graphics (MSAA is turned off for now), and many quest and item fixes.

## What we don't know yet {#unknown}

The level range of City of Dalaran, and whether the fixes Blizzard announced in advance (the Auto Shot bug, the Gnome racial) are already in this build: the notes do not say.`,
      `L'8 ottobre 2026 Kaivax, Community Manager di Blizzard, ha aggiornato per il terzo giovedì di fila le note di sviluppo ufficiali della beta di WoW Forever. Ecco in breve cosa cambia per chi gioca. I nomi di incantesimi e talenti restano in inglese, come nelle note e nel gioco.

## City of Dalaran {#dalaran}

Il dungeon **City of Dalaran**, uno dei nove nuovi di Forever, si può provare. Blizzard non ha ancora pubblicato i suoi livelli. Li trovi tutti e nove nella nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).

## Più esperienza nei dungeon {#esperienza}

- L'esperienza dalle uccisioni nei dungeon sale **del 20% circa**.
- L'esperienza in gruppo non applica più una penalità calcolata sul membro di livello più alto: conta il livello di ciascuno, come in Classic Era. Se un membro è molto sopra il livello del nemico, nessuno riceve esperienza, come prima.

## Ira {#ira}

Blizzard ha corretto tre bug nel calcolo dell'Ira che si guadagna dai danni subiti (usava la vita del giocatore invece di quella prevista della creatura, ignorava i moltiplicatori dei colpi critici e dei crushing blow e contava i danni assorbiti) e l'ha ribilanciata su un'armatura del 20–40% a seconda del livello, invece del 50% da tank. Secondo le note, Guerrieri e Druidi "tipici" dovrebbero riceverne di più.

## Classi {#classi}

- **Druido**: le Mana Potion tornano usabili in Bear, Dire Bear e Cat Form; Ira in più dai critici al 100% (era 75%); bonus di minaccia di Bear e Dire Bear Form al 50% (era 30%); Thorns torna al danno base originale con un rapporto di spell power del 6%; Predatory Instincts diventa Natural Instinct.
- **Cacciatore**: la riduzione di minaccia di Disengage raddoppia come previsto; Expose Prey dura 10 secondi (erano 5).
- **Mago**: Impact non si attiva più dal danno periodico di Flamestrike; ritoccati i ranghi bassi di Frostbolt, Fireball e Arcane Missiles.
- **Paladino**: Retribution Aura usa lo spell power del Paladino, con il danno base originale e un rapporto del 6%; Reckoning si attiva al massimo ogni 1,5 secondi.
- **Sacerdote**: Penance fa meno danno e meno cura e cambia i costi; ritoccati i ranghi bassi di Smite, Lesser Heal e Heal.
- **Sciamano**: Flametongue Totem usa la velocità d'attacco del bersaglio; ritoccati i ranghi bassi di Lightning Bolt.
- **Stregone**: ritoccati i ranghi bassi di Shadow Bolt; il famiglio attuale viene stordito mentre ne evochi un altro.
- **Guerriero**: Deep Wounds torna necessario per Impale; Demoralizing Shout genera minaccia su tutti i bersagli.
- **Ladro**: nessuna modifica di classe in questo aggiornamento.

L'elenco completo, aggiornamento per aggiornamento, è nella nostra [pagina delle modifiche della beta](/it/changes).

## Legacy System {#legacy}

Tutti i tester hanno completato una Legacy Challenge e ricevuto **16 Legacy Points**, così gli alberi del Legacy si possono provare. Durante la beta azzerare i talenti Legacy costa 1 argento al gradino più basso. Di più nella nostra [guida al Legacy System](/it/guides/wow-forever-legacy-system).

## Altre modifiche {#altro}

Chat vocale anche con Discord Voice (la sceglie il capogruppo), modalità vocale negli annunci del Group Finder, finestra Inspect aggiornata, correzioni per il gamepad e per la grafica su Mac (per ora l'MSAA è spento) e molte correzioni a missioni e oggetti.

## Cosa non sappiamo ancora {#non-sappiamo}

I livelli di City of Dalaran, e se le correzioni annunciate prima da Blizzard (il bug dell'Auto Shot, la razziale degli Gnomi) sono già in questa build: le note non lo dicono.`,
      `El 8 de octubre de 2026 Kaivax, Community Manager de Blizzard, actualizó por tercer jueves seguido las notas de desarrollo oficiales de la beta de WoW Forever. Esto es, en resumen, lo que cambia para quien juega. Los nombres de hechizos y talentos se quedan en inglés, como en las notas.

## City of Dalaran {#dalaran}

La mazmorra **City of Dalaran** (Ciudad de Dalaran), una de las nueve nuevas de Forever, ya se puede probar. Blizzard todavía no ha publicado sus niveles. Las tienes todas en nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).

## Más experiencia en mazmorras {#experiencia}

- La experiencia por muertes en mazmorras sube **un 20% aproximadamente**.
- La experiencia en grupo ya no aplica una penalización calculada sobre el miembro de nivel más alto: cuenta el nivel de cada uno, como en Classic Era. Si un miembro está muy por encima del nivel del enemigo, nadie recibe experiencia, como antes.

## Ira {#ira}

Blizzard corrigió tres errores en el cálculo de la Ira que se gana al recibir daño (usaba la salud del jugador en lugar de la salud prevista de la criatura, ignoraba los multiplicadores de críticos y golpes aplastantes y contaba el daño absorbido) y la reequilibró sobre una armadura del 20–40% según el nivel, en lugar del 50% propio de un tanque. Según las notas, los guerreros y druidas "típicos" deberían recibir más Ira.

## Clases {#clases}

- **Druida**: las Mana Potion vuelven a poder usarse en Bear, Dire Bear y Cat Form; Ira extra por críticos al 100% (era 75%); bonificación de amenaza de Bear y Dire Bear Form al 50% (era 30%); Thorns vuelve a su daño base original con una proporción de poder con hechizos del 6%; Predatory Instincts pasa a llamarse Natural Instinct.
- **Cazador**: la reducción de amenaza de Disengage se duplica como estaba previsto; Expose Prey dura 10 segundos (eran 5).
- **Mago**: Impact ya no se activa con el daño periódico de Flamestrike; retocados los rangos bajos de Frostbolt, Fireball y Arcane Missiles.
- **Paladín**: Retribution Aura usa el poder con hechizos del paladín, con su daño base original y una proporción del 6%; Reckoning se activa como mucho cada 1,5 segundos.
- **Sacerdote**: Penance hace menos daño y sanación y cambia sus costes; retocados los rangos bajos de Smite, Lesser Heal y Heal.
- **Chamán**: Flametongue Totem usa la velocidad de ataque del objetivo; retocados los rangos bajos de Lightning Bolt.
- **Brujo**: retocados los rangos bajos de Shadow Bolt; el esbirro actual queda aturdido mientras invocas otro.
- **Guerrero**: Deep Wounds vuelve a ser necesario para Impale; Demoralizing Shout genera amenaza en todos los objetivos.
- **Pícaro**: sin cambios de clase en esta actualización.

La lista completa, actualización a actualización, está en nuestra [página de cambios de la beta](/es/changes).

## Sistema de legado {#legado}

Todos los probadores han completado un desafío de legado y han recibido **16 puntos de legado**, para que se puedan probar los árboles del sistema. Durante la beta, reiniciar los talentos de legado cuesta 1 de plata en el escalón más bajo. Más en nuestra [guía del sistema de legado](/es/guides/wow-forever-legacy-system).

## Otros cambios {#otros}

Chat de voz también con Discord Voice (lo elige el líder del grupo), modo de voz en los anuncios del Group Finder, ventana de inspección actualizada, correcciones para el mando y para los gráficos en Mac (de momento el MSAA está desactivado) y muchas correcciones de misiones y objetos.

## Lo que aún no sabemos {#no-sabemos}

Los niveles de City of Dalaran y si las correcciones que Blizzard anunció antes (el error del Auto Shot, la racial de los gnomos) ya están en esta build: las notas no lo dicen.`,
    ),
  },
  darkspear,
  skyborne,
  aggrend,
  classDeepDives,
  octoberFifteen,
  levelingPast30,
  nameReservation,
  nineDungeons,
  campingOfficial,
  rpPvp,
  betaEnd,
  podcast5,
  racialsFinalPass,
  nameReservationOpening,
  layeringCadence,
  launchTimes,
  podcast6,
  classHotfixes,
  nameFilterFactions,
  devNotesNov2,
  eveGuides,
  launchDay,
  taldramir,
  knownIssuesNov5,
  dayTwo,
  firstWeekTips,
  rulesetsVideo,
  firstWeekRecord,
  factionBalanceNov10,
  classTuningNov10,
  dungeonXpGold,
  raidsInterviews,
  blackmawEconomy,
  byTheNumbers,
  hotfixesNov13,
  podcasts78,
  pvpRanksVideo,
  hotfixesNov20,
  worldBuffsBug,
  hotfixesNov23,
  alAkethComic,
  classUtilityVideo,
  hotfixesNov25,
  direMaulTribute,
  ptrLauncher,
  executiveProducer,
  firstRaidsVideo,
  hotfixesDec1,
  raidsGoLive,
  hotfixesDec3,
  podcast9,
  pirateRaidTeaser,
  classTuningDec4,
  hotfixesDec7,
  roadToEternity,
  numbers2026,
  hotfixesDec8,
  dungeonDynamics,
  raidsLive,
  hotfixesDec9,
  podcast10,
  raidNerfsDec10,
  flowOfCombat,
  raidLootEffects,
  missingCharacters,
  dawnWaker,
  taldramirStats,
  hotfixesDec11,
  raidLootUpdate,
  classTuningDec15,
  freeTrial,
  hotfixesDec14,
  majorUpdate2027,
  pvpGearBuff,
  hotfixesDec15,
  umbrinoth,
  ptrOpen,
  raidNerfsDec16,
  hardcoreFeb4,
  hotfixesDec16,
  hotfixesDec17,
  professionsCampfireVideo,
  hotfixesDec18,
  mageTuningDec22,
  noWowTokenBoost,
  hotfixesDec22,
  winterVeilPresents,
  populationAlliance,
  associateGameDirector,
  raidDpsWeek3,
  wuberAddon,
  awards2026,
  wuberFinal,
  economyHold,
];
