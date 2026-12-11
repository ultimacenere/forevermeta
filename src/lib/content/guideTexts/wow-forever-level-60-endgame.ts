import type { GuideEntry } from "../guides";

/**
 * Guida "cosa fare al livello 60" (3/12/2026), chiesta da Pierluigi partendo dalla guida di Mobalytics del 30/11
 * ("facciamola più bella e più ricca, trova tutte le attività"). Fonti lette il 3/12/2026: articoli e video Blizzard,
 * hotfix del thread 2403040, post di Kaivax, le nostre news (già verificate), e tre guide di giocatori lette per intero
 * (Method: Tarnished Undermine Reals del 1/12 e Seal of Ascension del 30/11; ConquestCapped "What to Do at Level 60"
 * del 26/11; Mobalytics del 30/11). Tier 0.5 e intervalli dei dungeon da Method e dal wiki, riportati da una ricerca
 * del 3/12 (Method del 28/11). Regola: ciò che è di Blizzard è scritto come ufficiale, il resto come "secondo le guide
 * dei giocatori"; le cifre in conflitto (cap delle Reals 165/250, prezzo del Journeyman Riding) sono dichiarate.
 */
export const guide: GuideEntry = {
  slug: "wow-forever-level-60-endgame",
  category: "world",
  published: "2026-12-03",
  updated: "2026-12-11",
  cover: { word: "Level 60", tone: "gold" },
  sources: [
    {
      label: "World of Warcraft: Forever Raid Overview—Locations, Raid Sizes, and Attunement (Blizzard News, 20 October 2026)",
      url: "https://news.blizzard.com/en-us/article/24303009/world-of-warcraft-forever-raid-overviewlocations-raid-sizes-and-attunement",
    },
    {
      label: "Explore the New Dungeons of World of Warcraft: Forever (Blizzard News, 20 October 2026)",
      url: "https://news.blizzard.com/en-us/article/24301455/explore-the-new-dungeons-of-world-of-warcraft-forever",
    },
    {
      label: "Forever's First Raids | World of Warcraft: Forever (Blizzard video, 1 December 2026)",
      url: "https://www.youtube.com/watch?v=SiSLScfbQmQ",
    },
    {
      label: "How PvP Progression in World of Warcraft: Forever Works (Blizzard News, 7 October 2026)",
      url: "https://news.blizzard.com/en-us/article/24303316/how-pvp-progression-in-world-of-warcraft-forever-works",
    },
    {
      label: "Honor Rewards & Battlegrounds | World of Warcraft: Forever (Blizzard video, 18 November 2026)",
      url: "https://www.youtube.com/watch?v=VDNmrrB2k2w",
    },
    {
      label: "Get to Know the World of Warcraft: Forever Legacy System (Blizzard News, 23 September 2026)",
      url: "https://news.blizzard.com/en-us/article/24307383/get-to-know-the-world-of-warcraft-forever-legacy-system",
    },
    {
      label: "WoW Forever Hotfixes, entry of 1 December 2026 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-1-2026/2403040/17",
    },
    {
      label: "WoW Forever Hotfixes, entry of 25 November 2026 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-november-25-2026/2403040/16",
    },
    {
      label: "WoW Forever Hotfixes, entry of 23 November 2026 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-november-23-2026/2403040/15",
    },
    {
      label: "WoW Forever Hotfixes, entry of 20 November 2026 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-november-20-2026/2403040/14",
    },
    {
      label: "Alterac Valley Adjustments – November 25 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/alterac-valley-adjustments-november-25/2429074",
    },
    {
      label: "Gold at 60 for quests, reply by Kaivax (Blizzard forums, 10 November 2026)",
      url: "https://us.forums.blizzard.com/en/wow/t/gold-at-60-for-quests/2405161/165",
    },
    {
      label: "Actions For Blackmaw Hold Abuse – November 17 (Blizzard forums)",
      url: "https://us.forums.blizzard.com/en/wow/t/actions-for-blackmaw-hold-abuse-november-17/2419757",
    },
    {
      label: "Tarnished Undermine Reals in WoW Forever (Method, Celz, 1 December 2026)",
      url: "https://www.method.gg/wow-forever/tarnished-undermine-reals-in-wow-forever-how-to-farm-them-and-all-items",
    },
    {
      label: "How to Get the Upper Blackrock Spire Key (Seal of Ascension) in WoW Forever (Method, Jurdi, 30 November 2026)",
      url: "https://www.method.gg/wow-forever/how-to-get-the-seal-of-ascension-for-upper-blackrock-spire-in-wow-forever",
    },
    {
      label: "Dungeon Tier Sets and the full Tier 0.5 quest chain in WoW Forever (Method, Jurdi, 28 November 2026)",
      url: "https://www.method.gg/wow-forever/dungeon-tier-sets-and-full-tier-dungeon-set-quest-chain-guide-in-wow-forever",
    },
    {
      label: "What to Do at Level 60 in WoW Forever (ConquestCapped, Dmitro, updated 26 November 2026)",
      url: "https://conquestcapped.com/guides/wow-forever/wow-forever-what-to-do-at-60/",
    },
    {
      label: "What to Do at Level 60 – Gear, Dungeons & PvP (Mobalytics, Oli, 30 November 2026)",
      url: "https://mobalytics.gg/wow-forever/guides/what-to-do-at-level-60",
    },
  ],
  text: {
    en: {
      title: "What to do at level 60 in WoW Forever: the complete endgame guide to dungeons, raids, PvP and reputations",
      metaTitle: "What to do at level 60 in WoW Forever",
      excerpt:
        "Everything to do at level 60 in WoW Forever: 12 dungeons, Undermine Reals, the Onyxia attunement, raids on 9 December, PvP ranks, reputations and gold.",
      imageAlt: "World of Warcraft: Forever screenshot from the Hyjal Summit raid reveal",
      highlights: [
        { label: "Checklist", text: "twelve things to do at 60, in order, with how often each comes back", anchor: "checklist" },
        { label: "Dungeons", text: "twelve level 60 dungeons, two of them new, capped at 5 entries per hour", anchor: "dungeons" },
        { label: "Undermine Reals", text: "the dungeon currency for pre-raid belts, cloaks, rings and trinkets", anchor: "undermine-reals" },
        { label: "Onyxia attunement", text: "the only raid attunement at launch: start it before 9 December", anchor: "onyxia-attunement" },
        { label: "Raids", text: "Barrow Deeps (10), Hyjal Summit (20) and Onyxia's Lair (40), open since 9 December", anchor: "raids" },
        { label: "PvP", text: "Honor buys gear, Rank Points set your rank, rank 14 around week 8 or 9", anchor: "pvp" },
        { label: "By player type", text: "what to do first if you raid, play PvP or have little time", anchor: "priorities" },
      ],
      body: `At level 60 in World of Warcraft: Forever there is no more experience to earn, but there is plenty to do. The first raids opened on **Wednesday 9 December 2026**; before and between raid nights, run the level 60 dungeons, including the new Blackmaw Hold and Shaper's Terrace, for pre-raid gear and **Tarnished Undermine Reals**; do Pix Xizzix's weekly quest; finish the **Onyxia attunement**; climb the PvP ranks with Rank Points; start the reputations that matter; collect Legacy Points; and save gold for the epic mount. This guide puts everything in order. Written on 3 December 2026, raids updated on 11 December.

A note on how to read it. **Official** means a Blizzard article, video, forum post or hotfix note. Anything else (third-party guides such as Method, ConquestCapped and Mobalytics, press interviews, players' tests) is labelled as such, because many endgame numbers in Forever have not been published by Blizzard and item data stays hidden until someone loots it. Names stay in English, as in the game.

## The level 60 checklist {#checklist}

| What | How often | What you get |
|---|---|---|
| Final ranks of your abilities, 51st talent point, a second spec | Once | Your endgame build; dual spec is unlocked from level 40 |
| Swap your Legacy Perks | Once | Endgame perks instead of levelling ones |
| Level 60 dungeons | Every day | Pre-raid gear, Tier 0 pieces, Tarnished Undermine Reals |
| Pix Xizzix's weekly quest | Every week | An Undermine Satchel worth 10 to 100 gold |
| Dungeon keys (UBRS, Dire Maul) | Once per character | Access without waiting for someone else's key |
| Onyxia attunement | Once per character | The Drakefire Amulet for Onyxia's Lair |
| Tier 0.5 quest chain | Long, optional | Upgraded dungeon set and a Legacy Challenge |
| Reputations | Ongoing | Rings, recipes, the Brooch of the Wardens, discounts |
| PvP ranks and Honor | Every week | PvP gear, rank rewards, Legacy Points |
| Legacy Challenges | Once per account | Legacy Points for all your characters |
| Professions to 300 | Once | Endgame recipes and Legacy Points |
| Epic mount | Once | 100% riding speed |
| Raids | Weekly, from 9 December | Tier 1 and the best gear of the first phase |

## Your first hour at 60 {#first-hour}

- **Visit your class trainer** in a major city: final ranks of your abilities, and the talent change if you levelled with a questing build. Talents and Legacy talents are both changed at the class trainer. Dual Specialization is available from level 40; according to Wowhead it costs 50 gold. Plan both builds in our [talent builder](/en/builder) or start from a [published build](/en/builds).
- **Swap your Legacy Perks.** Each character can spend up to 16 Legacy Points. Perks that help you level are wasted at 60: move them to ones that save gold or time. Blizzard's hotfix of 25 November confirms that Reinforce cuts durability loss by 8% to 40%. How the trees work is in our [Legacy System guide](/en/guides/wow-forever-legacy-system).
- **Don't hoard quests.** Forever does not turn quest experience into gold at 60, on purpose: Blizzard's Kaivax explained it on 10 November, and the same day's hotfix added gold to most quests of level 48 and above. Turn in what you have now. The story is in our [article on dungeon XP and quest gold](/en/news/dungeon-xp-quest-gold-november-10).
- **Clear your bags and quest log**, and sell what you will not use: a new 60 is poorer than in Classic.
- **Find a guild** if you want Onyxia: a 10-player group is easy to fill with friends, 40 players are not.

## Level 60 dungeons {#dungeons}

Twelve dungeons and wings cover levels 50 to 60. The level ranges come from the in-game group finder as reported by player guides; the Undermine Real counts per full clear come from Method's guide of 1 December, which calls its table a work in progress.

| Dungeon | Levels | Where | Reals per clear | Why go |
|---|---|---|---|---|
| Sunken Temple | 50–60 | Swamp of Sorrows | 6 | Class quests |
| Blackrock Depths | 52–60 | Blackrock Mountain | not confirmed | Onyxia attunement (Alliance), Shadowforge Key |
| Dire Maul East | 54–60 | Feralas | 5 | Crescent Key from Pusillin |
| Lower Blackrock Spire | 55–60 | Blackrock Mountain | 10 | Tier 0, gems for the UBRS key, Onyxia attunement (Horde) |
| Blackmaw Hold (new) | 55–60 | Azshara | 7 | New loot, an entrance to the Barrow Deeps |
| Dire Maul West | 56–60 | Feralas | 5 | Weekly quest |
| Dire Maul North | 56–60 | Feralas | 3 | Weekly quest, Tribute run |
| Shaper's Terrace (new) | 58–60 | Un'Goro Crater | 6 | New loot |
| Stratholme, Living | 58–60 | Eastern Plaguelands | 8 | Tier 0, Argent Dawn reputation |
| Stratholme, Undead | 58–60 | Eastern Plaguelands | 7 | Tier 0, Baron Rivendare |
| Scholomance | 58–60 | Western Plaguelands | 13 | Tier 0, the most Reals per clear |
| Upper Blackrock Spire | 59–60 | Blackrock Mountain | 6 | Tier 0, Drakkisath, Lord Valthalak |

Rules that apply to all of them, from Blizzard's notes:

- **5 entries per hour per dungeon.** Since the hotfix of 20 November you can reset and enter each dungeon at most 5 times an hour (it was 10). A full clear will not hit the cap; very short repeated runs will ([our article](/en/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).
- **Harder enemies, more health.** Since 1 December enemies in dungeons of level 50 and above deal 10% more damage, but every player gets 15 health per point of Stamina (it was 10): Blizzard estimates about 35% more health for a level 60 in dungeon or Honor gear. Food, potions and bandages heal 25% more ([our article](/en/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions)).
- **Upper Blackrock Spire is at full difficulty again** since 17 November: bring a full, attentive group.
- **Don't abuse bugs.** After a loot bug in Blackmaw Hold Blizzard removed gold and suspended the worst abusers, while saying that players who just picked up the extra loot are not at risk ([our article](/en/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17)).

### The two new level 60 dungeons {#new-dungeons}

- **Blackmaw Hold** (55–60, Azshara): according to Blizzard, a furbolg city beyond a long-sealed gate, a substantial max-level adventure with several routes and bosses. One of the three entrances to the Barrow Deeps raid starts from here.
- **Shaper's Terrace** (58–60, northern hills of Un'Goro Crater): a titan facility where you bring power crystals gathered in the crater and use them at consoles inside.

The other seven new dungeons, from Hall of Thanes to Alcaz Prison, are in our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).

### Dungeon keys {#keys}

- **Seal of Ascension (Upper Blackrock Spire).** A ring you can wear, and the key to UBRS. According to Method's guide of 30 November: from level 57 the Scarshield Infiltrator in Lower Blackrock Spire gives the quest; you need three gemstones that drop from Highlord Omokk, War Master Voone and Overlord Wyrmthalak, plus an Unadorned Seal of Ascension from any LBRS enemy; then you forge it on the dragon Emberstrife in southern Dustwallow Marsh, with a group of at least three including a healer.
- **Crescent Key (Dire Maul).** Opens the West and North wings, which you need every week for the weekly quest. Player guides say it comes from Pusillin in Dire Maul East.
- **Shadowforge Key (Blackrock Depths) and the Scholomance key.** One per group is enough, but with your own you never wait.

## Tarnished Undermine Reals and the weekly quest {#undermine-reals}

Tarnished Undermine Reals are Forever's endgame dungeon currency. Blizzard has mentioned their vendor, **Pix Xizzix** in Booty Bay, in its hotfix notes; the details below come from Method's guide of 1 December and ConquestCapped's of 26 November.

- **Where they drop:** non-rare dungeon bosses, mostly those of level 55 and above. Most give one, a few give more.
- **Daily lockout:** each boss drops Reals only once per day, so farm a different dungeon rather than the same one.
- **What they buy:** level 60 items for five slots only: belt (100 Reals), cloak (75), ring (75), trinket (125) and relic (50). You can wear one Undermine trinket and two different Undermine rings.
- **Cap:** Method says you can hold 165, ConquestCapped says 250. Check the tooltip in game before a long farm.
- **Best farms, by Method's estimate:** Scholomance and Living Stratholme at about 11 Reals per hour, then Lower and Upper Blackrock Spire at about 9.

Pix Xizzix also gives a **weekly quest**, In Demand – Ancient Elven Curiosities. According to ConquestCapped it sends you to the last bosses of the three Dire Maul wings and pays an Undermine Satchel holding a treasure worth 10, 20, 40 or 100 gold at a vendor; Method adds that the satchel can also contain Reals. Pick it up before your first run of the week.

One official note: since 13 November owners of the **Blessed Band of Light** can trade it at Pix Xizzix for the Channeler's Ring, which has Spell Power in place of Spirit. The swap cannot be undone, and Blizzard keeps it in the vendor list until the raids open ([our article](/en/news/hotfixes-november-13-19-classes-items)).

## Pre-raid gear, Tier 0 and Tier 0.5 {#pre-raid-gear}

There is no official best-in-slot list, and there cannot be a complete one yet: Blizzard keeps dungeon and raid loot out of the client until someone finds it. Third-party lists, such as Method's per-spec pages, mix five sources: Undermine Real items, dungeon drops, Alterac Valley reputation, crafted gear and PvP gear.

- **Tier 0.** Each class has an eight-piece dungeon set that drops in Lower and Upper Blackrock Spire, Scholomance and Stratholme (Method, 28 November).
- **Tier 0.5.** A long quest chain upgrades the set. According to Method it starts at level 58 once you own the Tier 0 bracers, from Deliana in Ironforge or Mokvar in Orgrimmar, needs Honored with the Argent Dawn for the later parts, and costs roughly 600 to 700 gold and 12 to 20 hours. Forever adds steps of its own: Executor Asharell, in a cave in the Burning Steppes, for groups of five or more, and Bloodkelp from elite naga on Alcaz Island. It ends with Lord Valthalak in Upper Blackrock Spire. Finishing it is an official Legacy Challenge, "Lord Valthalak Laid to Rest", which gives credit correctly since the hotfix of 25 November.
- **Our advice, not Blizzard's:** weigh Tier 0.5 against your class and your time. For many specs the Undermine items and a few dungeon drops are faster upgrades.
- **Stamina is worth more since 1 December.** Each point now gives 15 health instead of 10.
- **Hit, enchants and resistances** matter more than one more item level: raid encounters in Forever reward preparation, according to the developers.

## The Onyxia attunement {#onyxia-attunement}

Of the three raids that open on 9 December, only **Onyxia's Lair** has an attunement: every raider needs the **Drakefire Amulet** in their bags (it does not have to be equipped). The chain takes several dungeon runs, so start it now.

**Alliance**, as Blizzard lists it: "Dragonkin Menace" from Helendis Riverhorn in the Burning Steppes; the six quests named "The True Masters"; "Marshal Windsor" in Blackrock Depths; "Abandoned Hope"; "A Crumpled Up Note" (an item that drops in Blackrock Depths); "A Shred of Hope" (Golem Lord Argelmach and General Angerforge); "Jail Break!"; "Stormwind Rendezvous"; "The Great Masquerade" in Stormwind; "The Dragon's Eye" from Highlord Bolvar Fordragon; and finally "Drakefire Amulet", with the Blood of the Black Dragon Champion dropped by General Drakkisath in Upper Blackrock Spire.

**Horde**, according to player guides: "Warlord's Command" from Warlord Goretooth in Kargath, in the Badlands, from level 55; three bosses in Lower Blackrock Spire; Eitrigg and Thrall in Orgrimmar; Rexxar in Desolace; Myranda the Hag in the Western Plaguelands; the dragon Emberstrife in Dustwallow Marsh and the four Test of Skulls dragons; then General Drakkisath in Upper Blackrock Spire, as for the Alliance.

Both chains end in Upper Blackrock Spire, so get the **Seal of Ascension** on the way.

## The raids of 9 December {#raids}

Three level 60 raids opened on 9 December 2026; all three reset weekly (Wednesday 05:00 CET in Europe, Tuesday 07:00 PST in North America). Boss tactics are in our guides to the [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide), [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide) and [Onyxia's Lair](/en/guides/wow-forever-onyxia-lair-guide). The rest of this section is what was known before they opened.

| Raid | Players | Bosses | Where | Access |
|---|---|---|---|---|
| Barrow Deeps | 10 | 8 | Inside Mount Hyjal, with entrances from Mount Hyjal, Winterspring and Blackmaw Hold | No attunement; a door needs the Brooch of the Wardens |
| Hyjal Summit | 20 | 13 | The summit of Mount Hyjal, near Nordrassil | No attunement |
| Onyxia's Lair | 40 | 1 | Dustwallow Marsh | Drakefire Amulet |

- **Barrow Deeps**, the prison that held Illidan for 10,000 years. In its video of 1 December Blizzard explains that a massive door near the start blocks the deepest part: each of the first five bosses drops a fragment, the fragments rebuild the **Brooch of the Wardens**, and the Brooch can only be reforged with enough reputation with **the Watchers**. Blizzard has not said how much, or whether one Brooch opens the door for the whole raid ([our article](/en/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged)).
- **Hyjal Summit** opens with an ancient guardian, then lets the raid choose among several paths above and below ground; the video names the **Wild King** as its villain.
- **Onyxia's Lair** returns as the fixed 40-player, three-phase fight "as you remember it". Blizzard advises building **fire resistance**.

What the developers said in interviews (Mein-MMO in October, MrGM, Crix and Joardee in November, as summarised by Wowhead), not yet in an official article:

- **One difficulty** for every raid. The yardstick is a typical Naxxramas fight; an average guild should progress in two to three weeks.
- **Tier 1 is split across the three raids**, so the full set needs all three. The 10- and 20-player raids drop the same item level.
- **Rare "chase" items**, hidden bosses and secret phases; a **legendary staff** linked to Hyjal.
- **No raid PTR**, and loot stays hidden until someone finds it.

According to ConquestCapped, Hyjal Summit and the Barrow Deeps also feed **crafted Tier 1**: the recipes come from the Guardians of Hyjal, the material from disenchanting raid items, and you can wear one crafted piece (two with the Rousing Seed Pod at Revered).

### Getting ready for raid night {#raid-prep}

- **World Buffs stop at the raid door.** Since 23 November they survive loading screens again, but Blizzard confirms they are removed when you enter a raid instance ([our article](/en/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman)).
- **Consumables:** bring more than one set per night; food and potions are 25% stronger since 1 December.
- **Fire resistance** for Onyxia.
- **Raid buffs:** in 10-player groups Shaman totems reach the whole raid and every raid buff lasts one hour, so you need fewer copies of the same class. Our [article on the raid interviews](/en/news/raids-december-9-developer-interviews) has the details.
- **Watchers reputation:** start it as soon as Blizzard says how.

## Reputations at level 60 {#reputations}

Reputations are the slowest part of the endgame: pick the ones that give your character something.

| Faction | Where | Why at 60 | Source |
|---|---|---|---|
| The Watchers (new) | Barrow Deeps | Needed to reforge the Brooch of the Wardens; rings at every rank | Brooch: official; rings: player guides |
| Guardians of Hyjal (new) | Mount Hyjal | Crafted Tier 1 recipes; Rousing Seed Pod at Revered | Player guides |
| Barkskin Burrow (new) | Mount Hyjal, Felwood | 19 quests for levels 57–59 | Player guides |
| Argent Dawn | Plaguelands, Stratholme, Scholomance | Honored needed for Tier 0.5; you earn it while farming | Player guides |
| Timbermaw Hold | Felwood, Winterspring | Recipes, Defender of the Timbermaw at Exalted | Player guides |
| Stormpike Guard / Frostwolf Clan | Alterac Valley | Epic rewards at Revered, such as Don Julio's Band | Player guides |
| Darkspear Raiders / Theramore Expeditionary Force | Darkspear Islands | Gear, consumables, a tabard at Exalted | Official |
| Azeroth Commerce Authority / Durotar Supply and Logistics | Redridge Mountains, the Barrens | New profession recipes for Merchant's Favor | Player guides |
| Your capital city | Home city | 10% off riding training at Honored | Player guides |

**Alterac Valley changed on 25 November.** Blizzard cut the reputation and Honor for killing the enemy General and raised them for towers, graveyards, mines, enemy NPCs and especially Lieutenants; the "long match" bonus now starts after 20 minutes instead of 60, and enemies are stronger. A straight rush to the General now pays little ([our article](/en/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).

## PvP at level 60 {#pvp}

PvP progression in Forever has two tracks, and Blizzard sums it up this way: **Rank Points decide which rewards you can have, Honor is what you spend on them.**

- **Honor** is a currency from battlegrounds and other PvP. Blizzard evened out the rates, so Alterac Valley is no longer the only efficient queue.
- **Rank Points** raise your rank, with a weekly cap. The biggest source is the **Season's Journey**: one new quest a week, and missed weeks stay available. The weekly battleground, daily and weekly tasks and world events such as the **Gurubashi Arena** also give Rank Points.
- **Rewards by rank:** Rare gear at the lower ranks; from **rank 8** (Knight-Captain or Legionnaire) you can upgrade it to Epic; at **rank 14** you unlock Epic weapons that Blizzard puts on a par with raid gear. Blizzard expects players to reach top rank **around week 8 or 9**, halfway through a season.
- **Battlegrounds:** Warsong Gulch, Arathi Basin, Alterac Valley and the new **Darkspear Islands**, a 15v15 map for levels 30–60 with four control points and a central flag. The quests "The Battle for Alterac Valley" require level 58.
- **What to expect:** since 1 December everyone has more health and PvP fights last longer; Blizzard says further PvP balance changes will follow.

The full system is in our [article on PvP ranks](/en/news/pvp-ranks-honor-rank-points-seasons-journey-video), and the PvP ruleset rules in the [rulesets guide](/en/guides/wow-forever-rulesets).

## Legacy Points at 60 {#legacy}

Legacy Points are account-wide (except Hardcore), and each character can spend 16. At launch there are 65 Legacy Challenges. The ones you can finish at 60:

- **Dungeons:** Master Spelunker asks for the final boss of every dungeon in the level 46–60 band, the ones you farm for gear anyway. Since 13 November Balnazzar in Stratholme counts.
- **Adventure:** "Lord Valthalak Laid to Rest", the end of the Tier 0.5 chain.
- **Tradeskills:** 18 challenges; player guides say each crafting profession gives one at 150, 225 and 300, and gathering gives none.
- **PvP:** 12 challenges, from ranks and Exalted with each battleground faction to three weekly tasks of the season.
- **Raids**, from 9 December: Onyxia, all 13 bosses of Hyjal Summit and all 8 of the Barrow Deeps.

The rewards announced for launch are the Replica Ironforge Air Rifle, the Spectral Bear Cub, the Spectral Bear Tabard and the Reins of the Spectral Bear. Levelling an alt also earns points that every character can use. More in our [Legacy System guide](/en/guides/wow-forever-legacy-system).

## Gold and the epic mount {#gold}

- **The price.** Blizzard has not published it. Player guides put Journeyman Riding at 1,000 gold plus about 200 gold for the mount, 1,080 gold in total with the 10% discount at Honored with your capital.
- **Paladins and Warlocks** can do their class mount chains instead. Since 25 November those quests grant Journeyman Riding; if you finished before the fix, your trainer teaches it for free ([our article](/en/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).
- **Where gold comes from:** quests of level 48 and above, the weekly satchel, bind-on-equip drops and materials sold on the Auction House, gathering professions and rare recipes. Dire Maul North's Tribute run still works, but Wowhead's tests show the chest holds fewer Rare items if you reset bosses ([our article](/en/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush)).
- **What is coming:** the developers announced a Black Market Auction House to take gold out of the economy, and a vendor that caps the price of rare resources such as Black Lotus. No date yet. And no flying mounts, ever.

## Professions and Camping {#professions}

- **Reach 300 before the raids:** the best enchants, potions and flasks sit at the top of the skill range, and crafting professions also give Legacy Points.
- **More than 600 new recipes** can drop from dungeon enemies, bosses and rare spawns, according to the developers.
- **Merchant's Favor:** player guides explain that the Azeroth Commerce Authority (Alliance) and Durotar Supply and Logistics (Horde) sell new recipes for this currency, earned by filling Waylaid Crates.
- **Camping:** higher-level campsite items drop in dungeons and raids. How camps and their buffs work is in our [Camping and professions guide](/en/guides/wow-forever-camping-professions).

## Alts and Hardcore {#alts}

- **Alts** earn Legacy Points that every character on the account can use (Hardcore excluded), and they are a good way to wait for friends to reach 60.
- **Hardcore** is not live yet: Blizzard says it will arrive sometime after launch, with 12 Legacy Challenges of its own. Details in the [rulesets guide](/en/guides/wow-forever-rulesets).

## What to do first, by player type {#priorities}

| If you… | Start with | Then |
|---|---|---|
| Want to raid the Barrow Deeps or Hyjal Summit | Undermine Real items, Tier 0 pieces, the Seal of Ascension | Consumables, hit and enchants; Watchers reputation when it opens |
| Want Onyxia with your guild | The Onyxia attunement and fire resistance gear | The weekly quest and Undermine Reals |
| Mainly play PvP | The Season's Journey quest every week and battlegrounds | Alterac Valley reputation and its Revered rewards |
| Have little time | The weekly quest and two or three dungeons a week | Professions and gold for the epic mount |
| Collect | Master Spelunker, professions to 300, the Tier 0.5 chain | An alt of another class |

## What comes after 9 December {#whats-next}

- **About one major update every four months**, according to the developers, each with a 10-player and a 20-player raid and new quests. Wowhead places the next one in spring 2027.
- **Molten Core will return "reimagined"**, but not first, and there is no date.
- **A PTR entry** appeared in the Battle.net launcher on 30 November, with no content yet ([our article](/en/news/wow-forever-ptr-battle-net-launcher-next-content-update)).
- Confirmed dates are on the [calendar](/en/calendar).

## What we don't know yet {#unknowns}

- The raid unlock time on 9 December.
- How Watchers reputation is earned, how much the Brooch needs, and whether one Brooch is enough for the raid.
- The official epic mount price and the official Undermine Real cap (165 or 250).
- Boss names, loot and the full Tier 1 sets.
- The length of the PvP season and the Rank Points needed for each rank.
- When Hardcore and Molten Core arrive.

Terms such as Legacy Point and Rank Points are in the [glossary](/en/glossary), more answers in the [FAQ](/en/faq).`,
      faq: [
        {
          q: "What should I do first at level 60 in WoW Forever?",
          a: "Train your last ranks, switch to an endgame talent build and Legacy Perks, pick up Pix Xizzix's weekly quest in Booty Bay, start the Onyxia attunement and run the level 60 dungeons for pre-raid gear and Tarnished Undermine Reals.",
        },
        {
          q: "When do raids open in WoW Forever?",
          a: "On Wednesday 9 December 2026: the Barrow Deeps for 10 players, Hyjal Summit for 20 and Onyxia's Lair for 40. Blizzard plans a weekly reset for all three and has not published the unlock time.",
        },
        {
          q: "Do the Barrow Deeps and Hyjal Summit need an attunement?",
          a: "No attunement has been announced. Only Onyxia's Lair needs one, the Drakefire Amulet. Inside the Barrow Deeps, though, a door needs the Brooch of the Wardens, rebuilt from fragments of the first five bosses and reforged only with enough Watchers reputation.",
        },
        {
          q: "Do quests give gold at level 60 in WoW Forever?",
          a: "Quests no longer turn their experience into gold at 60, a choice Blizzard explained on 10 November. Since that day's hotfix most quests of level 48 and above reward gold directly, so there is no reason to save them.",
        },
        {
          q: "Where do Tarnished Undermine Reals come from?",
          a: "From level 55+ dungeon bosses, each once per day, according to Method. You spend them at Pix Xizzix in Booty Bay on level 60 belts, cloaks, rings, trinkets and relics. Scholomance and Living Stratholme are the best farms.",
        },
        {
          q: "How much does the epic mount cost in WoW Forever?",
          a: "Blizzard has not published the price. Player guides put Journeyman Riding at 1,000 gold plus about 200 gold for the mount, 10% less at Honored with your capital. Paladins and Warlocks get it from their class quest.",
        },
        {
          q: "Do World Buffs work in WoW Forever raids?",
          a: "No. Since the hotfix of 23 November World Buffs survive loading screens and work in the world and in dungeons, but they are removed when you enter a raid instance.",
        },
        {
          q: "How long does it take to reach PvP rank 14?",
          a: "Blizzard expects players to reach the top rank around week 8 or 9, about halfway through a season. Rank Points have a weekly cap; the Season's Journey quests are the biggest source.",
        },
      ],
    },
    it: {
      title: "Cosa fare al livello 60 in WoW Forever: la guida completa all'endgame, fra dungeon, raid, PvP e reputazioni",
      metaTitle: "Cosa fare al livello 60 in WoW Forever",
      excerpt:
        "Tutto quello che c'è da fare al 60 in WoW Forever: 12 dungeon, Undermine Reals, accesso a Onyxia, raid dal 9 dicembre, gradi PvP, reputazioni e oro.",
      imageAlt: "Screenshot di World of Warcraft: Forever dalla presentazione dell'incursione Hyjal Summit",
      highlights: [
        { label: "Lista delle cose da fare", text: "dodici attività al 60, in ordine, e ogni quanto tornano", anchor: "lista" },
        { label: "Dungeon", text: "dodici dungeon di livello 60, due nuovi, al massimo 5 ingressi all'ora", anchor: "dungeon" },
        { label: "Undermine Reals", text: "la valuta dei dungeon per cinture, mantelli, anelli e monili pre-raid", anchor: "undermine-reals" },
        { label: "Accesso a Onyxia", text: "l'unico accesso da sbloccare per i raid del lancio: cominciarlo prima del 9 dicembre", anchor: "accesso-onyxia" },
        { label: "Raid", text: "Barrow Deeps (10), Hyjal Summit (20) e Onyxia's Lair (40), aperti dal 9 dicembre", anchor: "raid" },
        { label: "PvP", text: "l'onore compra l'equipaggiamento, i Rank Points danno il grado, grado 14 verso la settimana 8 o 9", anchor: "pvp" },
        { label: "Per tipo di giocatore", text: "da dove partire se fai raid, PvP o hai poco tempo", anchor: "priorita" },
      ],
      body: `Al livello 60 di World of Warcraft: Forever non c'è più esperienza da guadagnare, ma c'è parecchio da fare. Le prime incursioni (raid) hanno aperto **mercoledì 9 dicembre 2026**; per prepararsi e fra una serata e l'altra ci sono: giri nei dungeon di livello 60, compresi i nuovi Blackmaw Hold e Shaper's Terrace, per l'equipaggiamento pre-raid e le **Tarnished Undermine Reals**; la missione settimanale di Pix Xizzix; l'**accesso a Onyxia** (attunement); i gradi PvP con i Rank Points; le reputazioni che contano; i Legacy Points; e l'oro per la cavalcatura epica. Questa guida mette tutto in ordine. Scritta il 3 dicembre 2026, incursioni aggiornate l'11 dicembre.

Come leggerla. **Ufficiale** vuol dire un articolo, un video, un post sul forum o una nota degli hotfix di Blizzard. Tutto il resto (guide di altri siti come Method, ConquestCapped e Mobalytics, interviste alla stampa, prove dei giocatori) è indicato come tale, perché molte cifre dell'endgame di Forever Blizzard non le ha pubblicate e i dati degli oggetti restano nascosti finché qualcuno non li raccoglie. Il client non ha l'italiano: i nomi restano in inglese, come nel gioco.

## La lista delle cose da fare al 60 {#lista}

| Cosa | Ogni quanto | Cosa ottieni |
|---|---|---|
| Ultimi gradi delle abilità, 51° punto talento, seconda specializzazione | Una volta | La build da endgame; la doppia specializzazione si sblocca dal livello 40 |
| Cambio dei Legacy Perks | Una volta | Vantaggi da endgame al posto di quelli per livellare |
| Dungeon di livello 60 | Ogni giorno | Equipaggiamento pre-raid, pezzi del Tier 0, Tarnished Undermine Reals |
| Missione settimanale di Pix Xizzix | Ogni settimana | Una Undermine Satchel che vale da 10 a 100 monete d'oro |
| Chiavi dei dungeon (UBRS, Dire Maul) | Una volta per personaggio | Entri senza aspettare la chiave di un altro |
| Accesso a Onyxia | Una volta per personaggio | Il Drakefire Amulet per Onyxia's Lair |
| Catena del Tier 0.5 | Lunga, facoltativa | Set dei dungeon migliorato e una Legacy Challenge |
| Reputazioni | Continue | Anelli, ricette, la Brooch of the Wardens, sconti |
| Gradi PvP e onore | Ogni settimana | Equipaggiamento PvP, ricompense di grado, Legacy Points |
| Legacy Challenges | Una volta per account | Legacy Points per tutti i tuoi personaggi |
| Professioni a 300 | Una volta | Ricette da endgame e Legacy Points |
| Cavalcatura epica | Una volta | Velocità di cavalcatura al 100% |
| Raid | Ogni settimana, dal 9 dicembre | Tier 1 e il miglior equipaggiamento della prima fase |

## La prima ora al 60 {#prima-ora}

- **Passa dall'istruttore della classe** in una città principale: ultimi gradi delle abilità e cambio dei talenti, se hai livellato con una build da missioni. Talenti e Legacy talents si cambiano entrambi dall'istruttore. La doppia specializzazione c'è dal livello 40; secondo Wowhead costa 50 monete d'oro. Le due build si preparano nel nostro [builder dei talenti](/it/builder) o partendo da una [build pubblicata](/it/builds).
- **Cambia i Legacy Perks.** Ogni personaggio può spendere fino a 16 Legacy Points. I vantaggi che aiutano a livellare al 60 non servono più: spostali su quelli che fanno risparmiare oro o tempo. L'hotfix del 25 novembre conferma che Reinforce riduce l'usura dell'equipaggiamento dall'8% al 40%. Come funzionano gli alberi è spiegato nella nostra [guida al Legacy System](/it/guides/wow-forever-legacy-system).
- **Non tenere da parte le missioni.** Al 60 Forever non trasforma in oro l'esperienza delle missioni, ed è una scelta voluta: l'ha spiegato Kaivax di Blizzard il 10 novembre, e l'hotfix dello stesso giorno ha aggiunto oro alla maggior parte delle missioni dal livello 48 in su. Consegna subito quelle che hai. La storia è nel nostro [articolo su XP dei dungeon e oro delle missioni](/it/news/dungeon-xp-quest-gold-november-10).
- **Svuota borse e diario delle missioni** e vendi quello che non usi: chi arriva al 60 in Forever è più povero che in Classic.
- **Trova una gilda** se vuoi Onyxia: un gruppo da 10 si mette insieme con gli amici, 40 giocatori no.

## I dungeon di livello 60 {#dungeon}

Dodici dungeon (spedizioni) e ali coprono i livelli dal 50 al 60. Gli intervalli di livello sono quelli della ricerca dei gruppi nel gioco, come li riportano le guide dei giocatori; le Undermine Reals per giro completo vengono dalla guida di Method del 1° dicembre, che definisce la sua tabella ancora in corso.

| Dungeon | Livelli | Dove | Reals per giro | Perché andarci |
|---|---|---|---|---|
| Sunken Temple | 50–60 | Swamp of Sorrows | 6 | Missioni di classe |
| Blackrock Depths | 52–60 | Blackrock Mountain | non confermate | Accesso a Onyxia (Alleanza), Shadowforge Key |
| Dire Maul East | 54–60 | Feralas | 5 | Crescent Key da Pusillin |
| Lower Blackrock Spire | 55–60 | Blackrock Mountain | 10 | Tier 0, gemme per la chiave di UBRS, accesso a Onyxia (Orda) |
| Blackmaw Hold (nuovo) | 55–60 | Azshara | 7 | Bottino nuovo, un ingresso alle Barrow Deeps |
| Dire Maul West | 56–60 | Feralas | 5 | Missione settimanale |
| Dire Maul North | 56–60 | Feralas | 3 | Missione settimanale, giro del Tribute |
| Shaper's Terrace (nuovo) | 58–60 | Un'Goro Crater | 6 | Bottino nuovo |
| Stratholme, lato vivo | 58–60 | Eastern Plaguelands | 8 | Tier 0, reputazione con l'Argent Dawn |
| Stratholme, lato non morto | 58–60 | Eastern Plaguelands | 7 | Tier 0, Baron Rivendare |
| Scholomance | 58–60 | Western Plaguelands | 13 | Tier 0, il maggior numero di Reals per giro |
| Upper Blackrock Spire | 59–60 | Blackrock Mountain | 6 | Tier 0, Drakkisath, Lord Valthalak |

Regole che valgono per tutti, dalle note di Blizzard:

- **5 ingressi all'ora per dungeon.** Dall'hotfix del 20 novembre ogni dungeon si può azzerare e riaprire al massimo 5 volte all'ora (prima erano 10). Un giro completo non tocca il limite, i giri brevissimi ripetuti sì ([il nostro articolo](/it/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).
- **Nemici più forti, più vita.** Dal 1° dicembre i nemici dei dungeon dal livello 50 in su fanno il 10% di danni in più, ma ogni giocatore riceve 15 punti vita per punto di Stamina (erano 10): Blizzard stima circa il 35% di vita in più per un 60 con equipaggiamento da dungeon o da onore. Cibo, pozioni e bende curano il 25% in più ([il nostro articolo](/it/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions)).
- **Upper Blackrock Spire è tornato alla difficoltà piena** dal 17 novembre: serve un gruppo completo e attento.
- **Niente abusi dei bug.** Dopo un bug del bottino a Blackmaw Hold Blizzard ha tolto l'oro e sospeso chi ne aveva approfittato di più, precisando che chi ha solo raccolto il bottino in più non rischia nulla ([il nostro articolo](/it/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17)).

### I due dungeon nuovi di livello 60 {#dungeon-nuovi}

- **Blackmaw Hold** (55–60, Azshara): per Blizzard una città dei furbolg oltre un portale sigillato da tempo, un'avventura sostanziosa di livello massimo con più percorsi e boss. Da qui parte uno dei tre ingressi dell'incursione Barrow Deeps.
- **Shaper's Terrace** (58–60, colline a nord di Un'Goro Crater): una struttura dei titani dove si portano i cristalli di energia raccolti nel cratere e si usano alle console all'interno.

Gli altri sette dungeon nuovi, da Hall of Thanes ad Alcaz Prison, sono nella nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).

### Le chiavi dei dungeon {#chiavi}

- **Seal of Ascension (Upper Blackrock Spire).** Un anello che si può indossare, ed è la chiave di UBRS. Secondo la guida di Method del 30 novembre: dal livello 57 lo Scarshield Infiltrator in Lower Blackrock Spire dà la missione; servono tre gemme che cadono da Highlord Omokk, War Master Voone e Overlord Wyrmthalak, più un Unadorned Seal of Ascension da qualsiasi nemico di LBRS; poi lo si forgia sul drago Emberstrife, nel sud di Dustwallow Marsh, con un gruppo di almeno tre giocatori, guaritore compreso.
- **Crescent Key (Dire Maul).** Apre le ali West e North, che servono ogni settimana per la missione settimanale. Secondo le guide dei giocatori la lascia Pusillin in Dire Maul East.
- **Shadowforge Key (Blackrock Depths) e la chiave di Scholomance.** Ne basta una per gruppo, ma con la tua non aspetti nessuno.

## Tarnished Undermine Reals e missione settimanale {#undermine-reals}

Le Tarnished Undermine Reals sono la valuta dei dungeon dell'endgame di Forever. Blizzard ha citato il loro mercante, **Pix Xizzix** a Booty Bay, nelle note degli hotfix; i dettagli qui sotto vengono dalla guida di Method del 1° dicembre e da quella di ConquestCapped del 26 novembre.

- **Da dove cadono:** dai boss dei dungeon che non sono rari, soprattutto quelli dal livello 55 in su. Quasi tutti ne danno una, qualcuno di più.
- **Una volta al giorno:** ogni boss dà Reals una sola volta al giorno, quindi conviene cambiare dungeon invece di ripetere lo stesso.
- **Cosa comprano:** oggetti di livello 60 per cinque posizioni soltanto: cintura (100 Reals), mantello (75), anello (75), monile (125) e reliquia (50). Si possono indossare un monile Undermine e due anelli Undermine diversi.
- **Tetto:** per Method se ne tengono 165, per ConquestCapped 250. Controlla la descrizione nel gioco prima di un giro lungo.
- **Dove conviene, secondo le stime di Method:** Scholomance e Stratholme lato vivo, circa 11 Reals all'ora, poi Lower e Upper Blackrock Spire, circa 9.

Pix Xizzix dà anche una **missione settimanale**, In Demand – Ancient Elven Curiosities. Secondo ConquestCapped manda agli ultimi boss delle tre ali di Dire Maul e paga una Undermine Satchel con un tesoro che il mercante compra per 10, 20, 40 o 100 monete d'oro; Method aggiunge che la borsa può contenere anche Reals. Prendila prima del primo giro della settimana.

Una nota ufficiale: dal 13 novembre chi ha il **Blessed Band of Light** può scambiarlo da Pix Xizzix con il Channeler's Ring, che ha Spell Power al posto di Spirit. Lo scambio non si annulla, e Blizzard lo lascia nell'elenco del mercante fino all'apertura dei raid ([il nostro articolo](/it/news/hotfixes-november-13-19-classes-items)).

## Equipaggiamento pre-raid, Tier 0 e Tier 0.5 {#pre-raid}

Una lista ufficiale del best-in-slot non c'è, e una completa per ora non può esserci: Blizzard tiene il bottino di dungeon e raid fuori dal client finché qualcuno non lo trova. Le liste di altri siti, come le pagine per specializzazione di Method, mescolano cinque fonti: oggetti delle Undermine Reals, bottino dei dungeon, reputazione di Alterac Valley, oggetti creati con le professioni ed equipaggiamento PvP.

- **Tier 0.** Ogni classe ha un set da otto pezzi che cade in Lower e Upper Blackrock Spire, Scholomance e Stratholme (Method, 28 novembre).
- **Tier 0.5.** Una lunga catena di missioni migliora il set. Secondo Method comincia al livello 58 quando hai i bracciali del Tier 0, da Deliana a Ironforge o da Mokvar a Orgrimmar, chiede Honored con l'Argent Dawn per le parti finali e costa circa 600-700 monete d'oro e 12-20 ore. Forever aggiunge passaggi suoi: Executor Asharell, in una grotta delle Burning Steppes, per gruppi da cinque o più, e il Bloodkelp dei naga élite di Alcaz Island. Finisce con Lord Valthalak in Upper Blackrock Spire. Completarla è una Legacy Challenge ufficiale, "Lord Valthalak Laid to Rest", che dall'hotfix del 25 novembre viene assegnata correttamente.
- **Il nostro consiglio, non di Blizzard:** valuta il Tier 0.5 in base alla tua classe e al tuo tempo. Per molte specializzazioni gli oggetti delle Undermine Reals e qualche bottino dei dungeon migliorano prima.
- **La Stamina vale di più dal 1° dicembre:** ogni punto dà 15 punti vita invece di 10.
- **Hit, incantamenti e resistenze** contano più di un livello oggetto in più: secondo gli sviluppatori gli scontri dei raid di Forever premiano chi si prepara.

## L'accesso a Onyxia {#accesso-onyxia}

Delle tre incursioni che aprono il 9 dicembre, solo **Onyxia's Lair** ha un accesso da sbloccare: ogni membro del raid deve avere il **Drakefire Amulet** nelle borse (non serve indossarlo). La catena richiede diversi giri nei dungeon, quindi conviene cominciarla adesso.

**Alleanza**, come la elenca Blizzard: "Dragonkin Menace" da Helendis Riverhorn nelle Burning Steppes; le sei missioni "The True Masters"; "Marshal Windsor" a Blackrock Depths; "Abandoned Hope"; "A Crumpled Up Note" (un oggetto che cade a Blackrock Depths); "A Shred of Hope" (Golem Lord Argelmach e General Angerforge); "Jail Break!"; "Stormwind Rendezvous"; "The Great Masquerade" a Stormwind; "The Dragon's Eye" da Highlord Bolvar Fordragon; e infine "Drakefire Amulet", con il Blood of the Black Dragon Champion lasciato da General Drakkisath in Upper Blackrock Spire.

**Orda**, secondo le guide dei giocatori: "Warlord's Command" da Warlord Goretooth a Kargath, nelle Badlands, dal livello 55; tre boss in Lower Blackrock Spire; Eitrigg e Thrall a Orgrimmar; Rexxar a Desolace; Myranda the Hag nelle Western Plaguelands; il drago Emberstrife a Dustwallow Marsh e i quattro draghi del Test of Skulls; poi General Drakkisath in Upper Blackrock Spire, come per l'Alleanza.

Le due catene finiscono in Upper Blackrock Spire: prendi il **Seal of Ascension** strada facendo.

## I raid del 9 dicembre {#raid}

Il 9 dicembre 2026 hanno aperto tre incursioni di livello 60; tutte e tre si azzerano ogni settimana (mercoledì alle 05:00 in Europa, martedì alle 07:00 PST in Nord America). Le tattiche dei boss sono nelle guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide), [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide) e [Onyxia's Lair](/it/guides/wow-forever-onyxia-lair-guide). Il resto della sezione è quello che si sapeva prima dell'apertura.

| Incursione | Giocatori | Boss | Dove | Accesso |
|---|---|---|---|---|
| Barrow Deeps | 10 | 8 | Dentro Mount Hyjal, con ingressi da Mount Hyjal, Winterspring e Blackmaw Hold | Nessun accesso da sbloccare; una porta chiede la Brooch of the Wardens |
| Hyjal Summit | 20 | 13 | La cima di Mount Hyjal, vicino a Nordrassil | Nessun accesso da sbloccare |
| Onyxia's Lair | 40 | 1 | Dustwallow Marsh | Drakefire Amulet |

- **Barrow Deeps**, la prigione che ha tenuto Illidan per 10.000 anni. Nel video del 1° dicembre Blizzard spiega che una porta enorme vicino all'inizio chiude la parte più profonda: ognuno dei primi cinque boss lascia un frammento, i frammenti ricompongono la **Brooch of the Wardens** e la spilla si riforgia solo con abbastanza reputazione con **i Watchers**. Blizzard non ha detto quanta, né se una spilla basta ad aprire la porta a tutto il raid ([il nostro articolo](/it/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged)).
- **Hyjal Summit** comincia con un guardiano antico, poi fa scegliere al raid fra più percorsi in superficie e sottoterra; il video indica come avversario il **Wild King**.
- **Onyxia's Lair** torna come lo scontro fisso da 40 giocatori in tre fasi "come lo ricordate". Blizzard consiglia di prepararsi con la **resistenza al fuoco**.

Cosa hanno detto gli sviluppatori nelle interviste (Mein-MMO a ottobre, MrGM, Crix e Joardee a novembre, nei riassunti di Wowhead), non ancora in un articolo ufficiale:

- **Una sola difficoltà** per ogni incursione. Il metro è uno scontro tipico di Naxxramas; una gilda media dovrebbe completare la progressione in due o tre settimane.
- **Il Tier 1 è diviso fra le tre incursioni**: per il set completo servono tutte e tre. Le incursioni da 10 e da 20 danno lo stesso livello oggetto.
- **Oggetti rari "da caccia"**, boss nascosti e fasi segrete; un **bastone leggendario** legato a Hyjal.
- **Niente PTR per i raid**, e il bottino resta nascosto finché qualcuno non lo trova.

Secondo ConquestCapped Hyjal Summit e Barrow Deeps alimentano anche il **Tier 1 creato con le professioni**: le ricette vengono dai Guardians of Hyjal, il materiale dal disincanto degli oggetti dei raid, e si può indossare un pezzo creato (due con il Rousing Seed Pod, a Revered).

### Prepararsi alla serata del raid {#preparazione-raid}

- **I World Buffs si fermano alla porta del raid.** Dal 23 novembre resistono di nuovo alle schermate di caricamento, ma Blizzard conferma che vengono tolti quando si entra in un'incursione ([il nostro articolo](/it/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman)).
- **Consumabili:** portane più di un set a serata; cibo e pozioni sono più forti del 25% dal 1° dicembre.
- **Resistenza al fuoco** per Onyxia.
- **Buff del raid:** nei gruppi da 10 i totem dello Sciamano arrivano a tutto il raid e ogni buff dura un'ora, quindi servono meno copie della stessa classe. I dettagli sono nel nostro [articolo sulle interviste sui raid](/it/news/raids-december-9-developer-interviews).
- **Reputazione con i Watchers:** comincia appena Blizzard dice come.

## Le reputazioni al livello 60 {#reputazioni}

Le reputazioni sono la parte più lenta dell'endgame: scegli quelle che danno qualcosa al tuo personaggio.

| Fazione | Dove | Perché al 60 | Fonte |
|---|---|---|---|
| The Watchers (nuova) | Barrow Deeps | Serve per riforgiare la Brooch of the Wardens; anelli a ogni grado | Spilla: ufficiale; anelli: guide dei giocatori |
| Guardians of Hyjal (nuova) | Mount Hyjal | Ricette del Tier 1 creato; Rousing Seed Pod a Revered | Guide dei giocatori |
| Barkskin Burrow (nuova) | Mount Hyjal, Felwood | 19 missioni per i livelli 57-59 | Guide dei giocatori |
| Argent Dawn | Plaguelands, Stratholme, Scholomance | Honored serve per il Tier 0.5; la si fa mentre si raccoglie equipaggiamento | Guide dei giocatori |
| Timbermaw Hold | Felwood, Winterspring | Ricette, Defender of the Timbermaw a Exalted | Guide dei giocatori |
| Stormpike Guard / Frostwolf Clan | Alterac Valley | Ricompense epiche a Revered, come il Don Julio's Band | Guide dei giocatori |
| Darkspear Raiders / Theramore Expeditionary Force | Darkspear Islands | Equipaggiamento, consumabili, un tabarro a Exalted | Ufficiale |
| Azeroth Commerce Authority / Durotar Supply and Logistics | Redridge Mountains, Barrens | Ricette nuove delle professioni con il Merchant's Favor | Guide dei giocatori |
| La tua capitale | La tua città | 10% di sconto sull'addestramento di cavalcatura a Honored | Guide dei giocatori |

**Alterac Valley è cambiata il 25 novembre.** Blizzard ha ridotto reputazione e onore per l'uccisione del Generale nemico e li ha alzati per torri, cimiteri, miniere, PNG nemici e soprattutto Lieutenants; il bonus della "partita lunga" ora parte dopo 20 minuti invece di 60, e i nemici sono più forti. Correre dritti al Generale ora rende poco ([il nostro articolo](/it/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).

## Il PvP al livello 60 {#pvp}

La progressione PvP di Forever ha due binari, e Blizzard la riassume così: **i Rank Points decidono quali ricompense puoi avere, l'onore è quello che spendi per prenderle.**

- **L'onore** è una valuta che si guadagna nei campi di battaglia e nel resto del PvP. Blizzard ha pareggiato i ritmi, quindi Alterac Valley non è più l'unica coda che conviene.
- **I Rank Points** fanno salire di grado, con un tetto settimanale. La fonte principale è il **Season's Journey**: una missione nuova a settimana, e le settimane perse restano disponibili. Danno Rank Points anche il campo di battaglia della settimana, gli obiettivi giornalieri e settimanali e gli eventi nel mondo come la **Gurubashi Arena**.
- **Ricompense per grado:** equipaggiamento Rare ai gradi bassi; dal **grado 8** (Knight-Captain o Legionnaire) lo si può portare a Epic; al **grado 14** si sbloccano armi Epic che Blizzard mette alla pari con quelle dei raid. Blizzard prevede che si arrivi al grado massimo **verso la settimana 8 o 9**, a metà stagione.
- **Campi di battaglia:** Warsong Gulch, Arathi Basin, Alterac Valley e le nuove **Darkspear Islands**, 15 contro 15 per i livelli 30-60, con quattro punti di controllo e una bandiera al centro. Le missioni "The Battle for Alterac Valley" chiedono il livello 58.
- **Cosa aspettarsi:** dal 1° dicembre tutti hanno più vita e gli scontri PvP durano di più; Blizzard annuncia altri ritocchi al bilanciamento PvP.

Il sistema completo è nel nostro [articolo sui gradi PvP](/it/news/pvp-ranks-honor-rank-points-seasons-journey-video), le regole dei reami PvP nella [guida ai ruleset](/it/guides/wow-forever-rulesets).

## I Legacy Points al 60 {#legacy}

I Legacy Points valgono per tutto l'account (tranne Hardcore) e ogni personaggio ne può spendere 16. Al lancio ci sono 65 Legacy Challenges. Quelle che si completano al 60:

- **Dungeon:** Master Spelunker chiede l'ultimo boss di ogni dungeon della fascia 46-60, gli stessi che fai per l'equipaggiamento. Dal 13 novembre conta anche Balnazzar a Stratholme.
- **Avventura:** "Lord Valthalak Laid to Rest", la fine della catena del Tier 0.5.
- **Professioni:** 18 sfide; secondo le guide dei giocatori ogni professione di creazione ne dà una a 150, 225 e 300, quelle di raccolta nessuna.
- **PvP:** 12 sfide, dai gradi all'Exalted con ogni fazione dei campi di battaglia, fino a tre obiettivi settimanali della stagione.
- **Raid**, dal 9 dicembre: Onyxia, tutti i 13 boss di Hyjal Summit e tutti gli 8 delle Barrow Deeps.

Le ricompense annunciate per il lancio sono il Replica Ironforge Air Rifle, lo Spectral Bear Cub, lo Spectral Bear Tabard e le Reins of the Spectral Bear. Anche livellare un secondo personaggio dà punti che valgono per tutti. Di più nella nostra [guida al Legacy System](/it/guides/wow-forever-legacy-system).

## Oro e cavalcatura epica {#oro}

- **Il prezzo.** Blizzard non l'ha pubblicato. Secondo le guide dei giocatori il Journeyman Riding costa 1.000 monete d'oro più circa 200 per la cavalcatura, 1.080 in tutto con lo sconto del 10% a Honored con la tua capitale.
- **Paladini e Stregoni** possono fare le catene della cavalcatura di classe. Dal 25 novembre quelle missioni danno il Journeyman Riding; se le hai finite prima della correzione, l'istruttore te lo insegna gratis ([il nostro articolo](/it/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).
- **Da dove viene l'oro:** missioni dal livello 48 in su, la borsa settimanale, oggetti che si vincolano all'equipaggiamento e materiali venduti all'asta, professioni di raccolta e ricette rare. Il giro del Tribute di Dire Maul North funziona ancora, ma le prove di Wowhead mostrano che la cassa contiene meno oggetti Rare se si azzerano i boss ([il nostro articolo](/it/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush)).
- **Cosa arriverà:** gli sviluppatori hanno annunciato una Black Market Auction House che toglierà oro dall'economia e un mercante che fa da tetto al prezzo delle risorse rare come il Black Lotus. Date non ancora. E mai cavalcature volanti.

## Professioni e Camping {#professioni}

- **Arriva a 300 prima dei raid:** i migliori incantamenti, pozioni e fiaschette stanno in cima, e le professioni di creazione danno anche Legacy Points.
- **Più di 600 ricette nuove** possono cadere da nemici, boss e creature rare dei dungeon, secondo gli sviluppatori.
- **Merchant's Favor:** secondo le guide dei giocatori l'Azeroth Commerce Authority (Alleanza) e Durotar Supply and Logistics (Orda) vendono ricette nuove per questa valuta, che si guadagna riempiendo le Waylaid Crates.
- **Camping:** gli oggetti da accampamento di livello più alto cadono in dungeon e raid. Come funzionano i campi e i loro buff è nella nostra [guida a Camping e professioni](/it/guides/wow-forever-camping-professions).

## Personaggi secondari e Hardcore {#alt}

- **I personaggi secondari** guadagnano Legacy Points che valgono per tutto l'account (Hardcore escluso), e sono un buon modo per aspettare gli amici al 60.
- **Hardcore** non c'è ancora: Blizzard dice che arriverà dopo il lancio, con 12 Legacy Challenges sue. Dettagli nella [guida ai ruleset](/it/guides/wow-forever-rulesets).

## Da dove partire, per tipo di giocatore {#priorita}

| Se… | Comincia da | Poi |
|---|---|---|
| Vuoi fare Barrow Deeps o Hyjal Summit | Oggetti delle Undermine Reals, pezzi del Tier 0, Seal of Ascension | Consumabili, hit e incantamenti; reputazione con i Watchers quando si apre |
| Vuoi Onyxia con la gilda | Accesso a Onyxia ed equipaggiamento con resistenza al fuoco | Missione settimanale e Undermine Reals |
| Giochi soprattutto PvP | La missione del Season's Journey ogni settimana e i campi di battaglia | La reputazione di Alterac Valley e le sue ricompense a Revered |
| Hai poco tempo | La missione settimanale e due o tre dungeon a settimana | Professioni e oro per la cavalcatura epica |
| Colleziona | Master Spelunker, professioni a 300, la catena del Tier 0.5 | Un personaggio di un'altra classe |

## Cosa viene dopo il 9 dicembre {#dopo}

- **Circa un aggiornamento importante ogni quattro mesi**, secondo gli sviluppatori, ognuno con un'incursione da 10 e una da 20 e missioni nuove. Wowhead colloca il prossimo nella primavera del 2027.
- **Molten Core tornerà "reimmaginato"**, ma non per primo, e una data non c'è.
- **Una voce PTR** è comparsa nel launcher Battle.net il 30 novembre, ancora senza contenuti ([il nostro articolo](/it/news/wow-forever-ptr-battle-net-launcher-next-content-update)).
- Le date confermate sono nel [calendario](/it/calendar).

## Cosa non sappiamo ancora {#da-sapere}

- L'ora di apertura dei raid il 9 dicembre.
- Come si guadagna la reputazione con i Watchers, quanta ne serve per la spilla e se una spilla basta per tutto il raid.
- Il prezzo ufficiale della cavalcatura epica e il tetto ufficiale delle Undermine Reals (165 o 250).
- Nomi dei boss, bottino e set completi del Tier 1.
- La durata della stagione PvP e i Rank Points che servono per ogni grado.
- Quando arrivano Hardcore e Molten Core.

Termini come Legacy Point e Rank Points sono nel [glossario](/it/glossary), altre risposte nelle [FAQ](/it/faq).`,
      faq: [
        {
          q: "Cosa fare per prima cosa al livello 60 in WoW Forever?",
          a: "Prendi gli ultimi gradi delle abilità, passa a talenti e Legacy Perks da endgame, accetta la missione settimanale di Pix Xizzix a Booty Bay, comincia l'accesso a Onyxia e fai i dungeon di livello 60 per l'equipaggiamento pre-raid e le Tarnished Undermine Reals.",
        },
        {
          q: "Quando aprono i raid di WoW Forever?",
          a: "Mercoledì 9 dicembre 2026: Barrow Deeps da 10 giocatori, Hyjal Summit da 20 e Onyxia's Lair da 40. Blizzard prevede l'azzeramento settimanale per tutte e tre e non ha pubblicato l'ora di apertura.",
        },
        {
          q: "Barrow Deeps e Hyjal Summit hanno un accesso da sbloccare?",
          a: "Non ne è stato annunciato nessuno: solo Onyxia's Lair chiede il Drakefire Amulet. Dentro le Barrow Deeps però una porta chiede la Brooch of the Wardens, ricomposta con i frammenti dei primi cinque boss e riforgiata solo con abbastanza reputazione con i Watchers.",
        },
        {
          q: "Le missioni danno oro al livello 60 in WoW Forever?",
          a: "Al 60 le missioni non trasformano più l'esperienza in oro, una scelta spiegata da Blizzard il 10 novembre. Dall'hotfix di quel giorno quasi tutte le missioni dal livello 48 in su danno oro direttamente, quindi non serve tenerle da parte.",
        },
        {
          q: "Da dove vengono le Tarnished Undermine Reals?",
          a: "Dai boss dei dungeon dal livello 55 in su, una volta al giorno per boss, secondo Method. Si spendono da Pix Xizzix a Booty Bay per cinture, mantelli, anelli, monili e reliquie di livello 60. Scholomance e Stratholme lato vivo sono i giri migliori.",
        },
        {
          q: "Quanto costa la cavalcatura epica in WoW Forever?",
          a: "Blizzard non ha pubblicato il prezzo. Secondo le guide dei giocatori il Journeyman Riding costa 1.000 monete d'oro più circa 200 per la cavalcatura, il 10% in meno a Honored con la tua capitale. Paladini e Stregoni lo ottengono con la missione di classe.",
        },
        {
          q: "I World Buffs funzionano nei raid di WoW Forever?",
          a: "No. Dall'hotfix del 23 novembre i World Buffs resistono alle schermate di caricamento e funzionano nel mondo e nei dungeon, ma vengono tolti quando si entra in un'incursione.",
        },
        {
          q: "Quanto ci vuole per arrivare al grado PvP 14?",
          a: "Blizzard prevede che si arrivi al grado massimo verso la settimana 8 o 9, circa a metà stagione. I Rank Points hanno un tetto settimanale e la fonte principale sono le missioni del Season's Journey.",
        },
      ],
    },
    es: {
      title: "Qué hacer a nivel 60 en WoW Forever: la guía completa del endgame, con mazmorras, bandas, JcJ y reputaciones",
      metaTitle: "Qué hacer a nivel 60 en WoW Forever",
      excerpt:
        "Todo lo que hay que hacer a nivel 60 en WoW Forever: 12 mazmorras, Undermine Reals, la llave de Onyxia, bandas el 9 de diciembre, rangos JcJ y oro.",
      imageAlt: "Captura de World of Warcraft: Forever de la presentación de la banda Cima Hyjal",
      highlights: [
        { label: "Lista de tareas", text: "doce cosas que hacer a nivel 60, en orden, y cada cuánto vuelven", anchor: "lista" },
        { label: "Mazmorras", text: "doce mazmorras de nivel 60, dos nuevas, con un máximo de 5 entradas por hora", anchor: "mazmorras" },
        { label: "Undermine Reals", text: "la moneda de las mazmorras para cinturones, capas, anillos y abalorios previos a la banda", anchor: "undermine-reals" },
        { label: "Llave de Onyxia", text: "la única sintonización de las bandas del lanzamiento: empiézala antes del 9 de diciembre", anchor: "llave-onyxia" },
        { label: "Bandas", text: "Cavernas del Túmulo (10), Cima Hyjal (20) y Guarida de Onyxia (40), abiertas desde el 9 de diciembre", anchor: "bandas" },
        { label: "JcJ", text: "el honor compra equipo, los Rank Points dan el rango, rango 14 hacia la semana 8 o 9", anchor: "jcj" },
        { label: "Según tu forma de jugar", text: "por dónde empezar si haces bandas, JcJ o tienes poco tiempo", anchor: "prioridades" },
      ],
      body: `A nivel 60 en World of Warcraft: Forever ya no hay experiencia que ganar, pero queda mucho por hacer. Las primeras bandas abrieron el **miércoles 9 de diciembre de 2026**; para prepararse y entre una banda y otra hay: mazmorras de nivel 60, incluidas las nuevas Bastión Faucenegra (Blackmaw Hold) y Bancal del Creador (Shaper's Terrace), para conseguir equipo previo a la banda y **Tarnished Undermine Reals**; la misión semanal de Pix Xizzix; la **sintonización de Onyxia**; los rangos JcJ con los Rank Points; las reputaciones que importan; los Legacy Points; y el oro para la montura épica. Esta guía lo ordena todo. Escrita el 3 de diciembre de 2026, bandas actualizadas el 11 de diciembre.

Cómo leerla. **Oficial** significa un artículo, vídeo, mensaje del foro o nota de hotfix de Blizzard. Todo lo demás (guías de otras webs como Method, ConquestCapped y Mobalytics, entrevistas en prensa, pruebas de jugadores) se indica como tal, porque Blizzard no ha publicado muchas cifras del endgame de Forever y los datos de los objetos siguen ocultos hasta que alguien los consigue. Cuando no tenemos el nombre oficial en español, dejamos el inglés.

## La lista de tareas del nivel 60 {#lista}

| Qué | Cada cuánto | Qué consigues |
|---|---|---|
| Últimos rangos de habilidades, punto de talento 51, segunda especialización | Una vez | Tu configuración de endgame; la especialización doble está disponible desde el nivel 40 |
| Cambiar las ventajas de legado | Una vez | Ventajas de endgame en lugar de las de subir de nivel |
| Mazmorras de nivel 60 | Cada día | Equipo previo a la banda, piezas del Tier 0, Tarnished Undermine Reals |
| Misión semanal de Pix Xizzix | Cada semana | Una Undermine Satchel que vale de 10 a 100 de oro |
| Llaves de mazmorra (Cumbre de Roca Negra Superior, La Masacre) | Una vez por personaje | Entras sin esperar la llave de otro |
| Sintonización de Onyxia | Una vez por personaje | El Drakefire Amulet para la Guarida de Onyxia |
| Cadena del Tier 0.5 | Larga, opcional | Conjunto de mazmorra mejorado y un desafío de legado |
| Reputaciones | Continuas | Anillos, recetas, el Brooch of the Wardens, descuentos |
| Rangos JcJ y honor | Cada semana | Equipo JcJ, recompensas de rango, Legacy Points |
| Desafíos de legado | Una vez por cuenta | Legacy Points para todos tus personajes |
| Profesiones a 300 | Una vez | Recetas de endgame y Legacy Points |
| Montura épica | Una vez | Velocidad de montura del 100% |
| Bandas | Cada semana, desde el 9 de diciembre | Tier 1 y el mejor equipo de la primera fase |

## Tu primera hora a nivel 60 {#primera-hora}

- **Visita a tu instructor de clase** en una ciudad principal: últimos rangos de tus habilidades y cambio de talentos si subiste con una configuración para misiones. Los talentos y los talentos de legado se cambian con el instructor. La especialización doble está disponible desde el nivel 40; según Wowhead cuesta 50 de oro. Prepara las dos en nuestro [constructor de talentos](/es/builder) o parte de una [build publicada](/es/builds).
- **Cambia tus ventajas de legado.** Cada personaje puede gastar hasta 16 Legacy Points. Las ventajas para subir de nivel ya no sirven a 60: pásalas a las que ahorran oro o tiempo. El hotfix del 25 de noviembre confirma que Reinforce reduce el desgaste del equipo entre un 8% y un 40%. Cómo funcionan los árboles está en nuestra [guía del sistema de legado](/es/guides/wow-forever-legacy-system).
- **No guardes misiones.** A nivel 60 Forever no convierte en oro la experiencia de las misiones, y es a propósito: lo explicó Kaivax, de Blizzard, el 10 de noviembre, y el hotfix de ese día añadió oro a la mayoría de las misiones de nivel 48 o más. Entrega ya las que tengas. La historia está en nuestro [artículo sobre la experiencia de las mazmorras y el oro de las misiones](/es/news/dungeon-xp-quest-gold-november-10).
- **Vacía las bolsas y el registro de misiones** y vende lo que no uses: un 60 nuevo en Forever es más pobre que en Classic.
- **Busca una hermandad** si quieres Onyxia: un grupo de 10 se arma con amigos, uno de 40 no.

## Las mazmorras de nivel 60 {#mazmorras}

Doce mazmorras y alas cubren los niveles del 50 al 60. Los rangos de nivel son los del buscador de grupos del juego, según las guías de jugadores; las Undermine Reals por vuelta completa salen de la guía de Method del 1 de diciembre, que considera su tabla todavía en curso.

| Mazmorra | Niveles | Dónde | Reals por vuelta | Para qué ir |
|---|---|---|---|---|
| Templo de Atal'Hakkar (Sunken Temple) | 50–60 | Pantano de las Penas | 6 | Misiones de clase |
| Profundidades de Roca Negra (Blackrock Depths) | 52–60 | Montaña Roca Negra | sin confirmar | Sintonización de Onyxia (Alianza), Shadowforge Key |
| La Masacre: Este (Dire Maul East) | 54–60 | Feralas | 5 | Crescent Key de Pusillin |
| Cumbre de Roca Negra Inferior (LBRS) | 55–60 | Montaña Roca Negra | 10 | Tier 0, gemas para la llave de la Cumbre Superior, sintonización de Onyxia (Horda) |
| Bastión Faucenegra (nueva) | 55–60 | Azshara | 7 | Botín nuevo, una entrada a las Cavernas del Túmulo |
| La Masacre: Oeste (Dire Maul West) | 56–60 | Feralas | 5 | Misión semanal |
| La Masacre: Norte (Dire Maul North) | 56–60 | Feralas | 3 | Misión semanal, vuelta del Tributo |
| Bancal del Creador (nueva) | 58–60 | Cráter de Un'Goro | 6 | Botín nuevo |
| Stratholme, lado vivo | 58–60 | Tierras de la Peste del Este | 8 | Tier 0, reputación con el Alba Argenta |
| Stratholme, lado no muerto | 58–60 | Tierras de la Peste del Este | 7 | Tier 0, Baron Rivendare |
| Scholomance | 58–60 | Tierras de la Peste del Oeste | 13 | Tier 0, la que más Reals da por vuelta |
| Cumbre de Roca Negra Superior (UBRS) | 59–60 | Montaña Roca Negra | 6 | Tier 0, Drakkisath, Lord Valthalak |

Reglas que valen para todas, según las notas de Blizzard:

- **5 entradas por hora en cada mazmorra.** Desde el hotfix del 20 de noviembre cada mazmorra se puede reiniciar y volver a entrar como máximo 5 veces por hora (antes eran 10). Una vuelta completa no llega al límite; las vueltas cortísimas repetidas, sí ([nuestro artículo](/es/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).
- **Enemigos más fuertes, más salud.** Desde el 1 de diciembre los enemigos de las mazmorras de nivel 50 o más hacen un 10% más de daño, pero cada jugador recibe 15 de salud por punto de Aguante (Stamina) en lugar de 10: Blizzard calcula un 35% más de salud para un 60 con equipo de mazmorra o de honor. Comida, pociones y vendas curan un 25% más ([nuestro artículo](/es/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions)).
- **La Cumbre de Roca Negra Superior vuelve a su dificultad completa** desde el 17 de noviembre: hace falta un grupo completo y atento.
- **No abuses de errores.** Tras un error de botín en el Bastión Faucenegra, Blizzard retiró el oro y suspendió a quienes más se aprovecharon, y aclaró que quien solo recogió el botín de más no corre ningún riesgo ([nuestro artículo](/es/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17)).

### Las dos mazmorras nuevas de nivel 60 {#mazmorras-nuevas}

- **Bastión Faucenegra** (Blackmaw Hold, 55–60, Azshara): según Blizzard, una ciudad de los fúrbolg tras una puerta sellada desde hace tiempo, una aventura de nivel máximo con varias rutas y jefes. De aquí sale una de las tres entradas de la banda Cavernas del Túmulo.
- **Bancal del Creador** (Shaper's Terrace, 58–60, colinas del norte del Cráter de Un'Goro): una instalación de los titanes donde se llevan cristales de energía del cráter para usarlos en las consolas del interior.

Las otras siete mazmorras nuevas están en nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).

### Las llaves de mazmorra {#llaves}

- **Seal of Ascension (Cumbre de Roca Negra Superior).** Un anillo que se puede llevar puesto, y es la llave de la Cumbre Superior. Según la guía de Method del 30 de noviembre: desde el nivel 57 el Scarshield Infiltrator de la Cumbre Inferior da la misión; hacen falta tres gemas de Highlord Omokk, War Master Voone y Overlord Wyrmthalak, más un Unadorned Seal of Ascension de cualquier enemigo de la Cumbre Inferior; después se forja con el dragón Emberstrife, en el sur del Marjal Revolcafango, con un grupo de al menos tres jugadores y un sanador.
- **Crescent Key (La Masacre).** Abre las alas Oeste y Norte, que necesitas cada semana para la misión semanal. Según las guías de jugadores la suelta Pusillin en La Masacre: Este.
- **Shadowforge Key (Profundidades de Roca Negra) y la llave de Scholomance.** Basta una por grupo, pero con la tuya no esperas a nadie.

## Tarnished Undermine Reals y la misión semanal {#undermine-reals}

Las Tarnished Undermine Reals son la moneda de las mazmorras del endgame de Forever. Blizzard ha citado a su vendedor, **Pix Xizzix**, en Bahía del Botín, en sus notas de hotfix; los detalles de abajo salen de la guía de Method del 1 de diciembre y de la de ConquestCapped del 26 de noviembre.

- **Dónde caen:** de los jefes de mazmorra que no son raros, sobre todo de nivel 55 o más. Casi todos dan una, algunos más.
- **Una vez al día:** cada jefe da Reals una sola vez al día, así que conviene cambiar de mazmorra en lugar de repetir la misma.
- **Qué compran:** objetos de nivel 60 para cinco ranuras: cinturón (100 Reals), capa (75), anillo (75), abalorio (125) y reliquia (50). Puedes llevar un abalorio Undermine y dos anillos Undermine distintos.
- **Tope:** según Method se pueden guardar 165, según ConquestCapped 250. Mira la descripción en el juego antes de una sesión larga.
- **Dónde rinde más, según las estimaciones de Method:** Scholomance y Stratholme lado vivo, unas 11 Reals por hora, y después la Cumbre de Roca Negra Inferior y Superior, unas 9.

Pix Xizzix da también una **misión semanal**, In Demand – Ancient Elven Curiosities. Según ConquestCapped te envía a los últimos jefes de las tres alas de La Masacre y paga una Undermine Satchel con un tesoro que el vendedor compra por 10, 20, 40 o 100 de oro; Method añade que la bolsa puede traer también Reals. Cógela antes de tu primera vuelta de la semana.

Una nota oficial: desde el 13 de noviembre quien tiene el **Blessed Band of Light** puede cambiarlo con Pix Xizzix por el Channeler's Ring, que tiene poder con hechizos en lugar de espíritu. El cambio no se puede deshacer, y Blizzard lo mantiene en la lista del vendedor hasta que abran las bandas ([nuestro artículo](/es/news/hotfixes-november-13-19-classes-items)).

## Equipo previo a la banda, Tier 0 y Tier 0.5 {#equipo}

No hay una lista oficial de mejor equipo (BiS), y por ahora no puede haber una completa: Blizzard deja el botín de mazmorras y bandas fuera del cliente hasta que alguien lo encuentra. Las listas de otras webs, como las páginas por especialización de Method, mezclan cinco fuentes: objetos de las Undermine Reals, botín de mazmorras, reputación del Valle de Alterac, objetos de profesión y equipo JcJ.

- **Tier 0.** Cada clase tiene un conjunto de ocho piezas que cae en la Cumbre de Roca Negra Inferior y Superior, Scholomance y Stratholme (Method, 28 de noviembre).
- **Tier 0.5.** Una larga cadena de misiones mejora el conjunto. Según Method empieza a nivel 58 cuando tienes los brazales del Tier 0, con Deliana en Forjaz o Mokvar en Orgrimmar, pide honorable con el Alba Argenta para las últimas partes y cuesta unos 600-700 de oro y de 12 a 20 horas. Forever añade pasos propios: Executor Asharell, en una cueva de las Estepas Ardientes, para grupos de cinco o más, y el Bloodkelp de los naga élite de la isla de Alcaz. Termina con Lord Valthalak en la Cumbre de Roca Negra Superior. Completarla es un desafío de legado oficial, "Lord Valthalak Laid to Rest", que desde el hotfix del 25 de noviembre se concede bien.
- **Nuestro consejo, no de Blizzard:** valora el Tier 0.5 según tu clase y tu tiempo. Para muchas especializaciones los objetos de las Undermine Reals y algún botín de mazmorra mejoran antes.
- **El Aguante vale más desde el 1 de diciembre:** cada punto da 15 de salud en lugar de 10.
- **Índice de golpe, encantamientos y resistencias** importan más que un nivel de objeto de más: según los desarrolladores, los encuentros de banda de Forever premian a quien se prepara.

## La sintonización de Onyxia {#llave-onyxia}

De las tres bandas que abren el 9 de diciembre, solo la **Guarida de Onyxia** tiene sintonización: cada miembro de la banda necesita el **Drakefire Amulet** en las bolsas (no hace falta equiparlo). La cadena pide varias vueltas a mazmorras, así que conviene empezarla ya.

**Alianza**, según la lista de Blizzard: "Dragonkin Menace" de Helendis Riverhorn en las Estepas Ardientes; las seis misiones "The True Masters"; "Marshal Windsor" en las Profundidades de Roca Negra; "Abandoned Hope"; "A Crumpled Up Note" (un objeto que cae en las Profundidades); "A Shred of Hope" (Golem Lord Argelmach y General Angerforge); "Jail Break!"; "Stormwind Rendezvous"; "The Great Masquerade" en Ventormenta; "The Dragon's Eye" del alto señor Bolvar Fordragon; y por último "Drakefire Amulet", con la sangre del campeón del Vuelo Negro que suelta el general Drakkisath en la Cumbre de Roca Negra Superior.

**Horda**, según las guías de jugadores: "Warlord's Command" del señor de la guerra Goretooth en Kargath, en las Tierras Inhóspitas, desde el nivel 55; tres jefes de la Cumbre de Roca Negra Inferior; Eitrigg y Thrall en Orgrimmar; Rexxar en Desolace; Myranda the Hag en las Tierras de la Peste del Oeste; el dragón Emberstrife en el Marjal Revolcafango y los cuatro dragones del Test of Skulls; y después el general Drakkisath en la Cumbre Superior, como la Alianza.

Las dos cadenas terminan en la Cumbre de Roca Negra Superior: consigue el **Seal of Ascension** por el camino.

## Las bandas del 9 de diciembre {#bandas}

El 9 de diciembre de 2026 abrieron tres bandas de nivel 60; las tres se reinician cada semana (miércoles a las 05:00 CET en Europa, martes a las 07:00 PST en Norteamérica). Las tácticas de los jefes están en las guías de las [Cavernas del Túmulo](/es/guides/wow-forever-barrow-deeps-raid-guide), la [Cima Hyjal](/es/guides/wow-forever-hyjal-summit-raid-guide) y la [Guarida de Onyxia](/es/guides/wow-forever-onyxia-lair-guide). El resto de la sección es lo que se sabía antes de la apertura.

| Banda | Jugadores | Jefes | Dónde | Acceso |
|---|---|---|---|---|
| Cavernas del Túmulo (Barrow Deeps) | 10 | 8 | Dentro del Monte Hyjal, con entradas desde el Monte Hyjal, Cuna del Invierno y el Bastión Faucenegra | Sin sintonización; una puerta pide el Brooch of the Wardens |
| Cima Hyjal (Hyjal Summit) | 20 | 13 | La cima del Monte Hyjal, cerca de Nordrassil | Sin sintonización |
| Guarida de Onyxia | 40 | 1 | Marjal Revolcafango | Drakefire Amulet |

- **Cavernas del Túmulo**, la prisión que retuvo a Illidan durante 10.000 años. En su vídeo del 1 de diciembre Blizzard explica que una puerta enorme cerca del inicio cierra la parte más profunda: cada uno de los cinco primeros jefes suelta un fragmento, los fragmentos rehacen el **Brooch of the Wardens** y el broche solo se puede reforjar con suficiente reputación con **los Watchers**. Blizzard no ha dicho cuánta, ni si un broche basta para abrir la puerta a toda la banda ([nuestro artículo](/es/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged)).
- **Cima Hyjal** empieza con un guardián antiguo y después deja elegir entre varios caminos en superficie y bajo tierra; el vídeo señala al **Wild King** como enemigo.
- **Guarida de Onyxia** vuelve como el combate fijo de 40 jugadores en tres fases "tal y como lo recuerdas". Blizzard aconseja prepararse con **resistencia al fuego**.

Lo que dijeron los desarrolladores en entrevistas (Mein-MMO en octubre; MrGM, Crix y Joardee en noviembre, según los resúmenes de Wowhead), todavía no en un artículo oficial:

- **Una sola dificultad** por banda. La referencia es un combate típico de Naxxramas; una hermandad media debería completar la progresión en dos o tres semanas.
- **El Tier 1 está repartido entre las tres bandas**: para el conjunto completo hacen falta las tres. Las bandas de 10 y de 20 dan el mismo nivel de objeto.
- **Objetos raros "de caza"**, jefes ocultos y fases secretas; un **bastón legendario** ligado a Hyjal.
- **Sin reino de pruebas (PTR) para las bandas**, y el botín sigue oculto hasta que alguien lo encuentra.

Según ConquestCapped, la Cima Hyjal y las Cavernas del Túmulo alimentan también el **Tier 1 de profesión**: las recetas vienen de los Guardians of Hyjal, el material de desencantar objetos de banda, y se puede llevar una pieza fabricada (dos con el Rousing Seed Pod, en venerado).

### Prepararse para la noche de banda {#preparacion-banda}

- **Los beneficios de mundo se quedan en la puerta de la banda.** Desde el 23 de noviembre vuelven a resistir las pantallas de carga, pero Blizzard confirma que se pierden al entrar en una banda ([nuestro artículo](/es/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman)).
- **Consumibles:** lleva más de un juego por noche; comida y pociones son un 25% más fuertes desde el 1 de diciembre.
- **Resistencia al fuego** para Onyxia.
- **Beneficios de banda:** en los grupos de 10 los tótems del chamán llegan a toda la banda y cada beneficio dura una hora, así que hacen falta menos copias de la misma clase. Los detalles están en nuestro [artículo sobre las entrevistas de las bandas](/es/news/raids-december-9-developer-interviews).
- **Reputación con los Watchers:** empieza en cuanto Blizzard diga cómo.

## Las reputaciones a nivel 60 {#reputaciones}

Las reputaciones son la parte más lenta del endgame: elige las que le den algo a tu personaje.

| Facción | Dónde | Para qué a nivel 60 | Fuente |
|---|---|---|---|
| The Watchers (nueva) | Cavernas del Túmulo | Necesaria para reforjar el Brooch of the Wardens; anillos en cada rango | Broche: oficial; anillos: guías de jugadores |
| Guardians of Hyjal (nueva) | Monte Hyjal | Recetas del Tier 1 de profesión; Rousing Seed Pod en venerado | Guías de jugadores |
| Barkskin Burrow (nueva) | Monte Hyjal, Frondavil | 19 misiones para los niveles 57-59 | Guías de jugadores |
| Alba Argenta | Tierras de la Peste, Stratholme, Scholomance | Honorable hace falta para el Tier 0.5; sube mientras buscas equipo | Guías de jugadores |
| Bastión Fauces de Madera | Frondavil, Cuna del Invierno | Recetas, Defender of the Timbermaw en exaltado | Guías de jugadores |
| Guardia Pico Tormenta / Clan Lobo Gélido | Valle de Alterac | Recompensas épicas en venerado, como el Don Julio's Band | Guías de jugadores |
| Darkspear Raiders / Theramore Expeditionary Force | Islas Lanza Negra | Equipo, consumibles, un tabardo en exaltado | Oficial |
| Azeroth Commerce Authority / Durotar Supply and Logistics | Montañas Crestagrana, Los Baldíos | Recetas nuevas de profesión con el Merchant's Favor | Guías de jugadores |
| Tu capital | Tu ciudad | 10% de descuento en el adiestramiento de equitación en honorable | Guías de jugadores |

**El Valle de Alterac cambió el 25 de noviembre.** Blizzard redujo la reputación y el honor por matar al general enemigo y los subió por torres, cementerios, minas, PNJ enemigos y sobre todo tenientes; el bono de "partida larga" empieza ahora a los 20 minutos en lugar de 60, y los enemigos son más fuertes. Ir directo al general ya rinde poco ([nuestro artículo](/es/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).

## El JcJ a nivel 60 {#jcj}

La progresión JcJ de Forever tiene dos vías, y Blizzard la resume así: **los Rank Points deciden qué recompensas puedes tener, el honor es lo que gastas para conseguirlas.**

- **El honor** es una moneda que se gana en los campos de batalla y en el resto del JcJ. Blizzard igualó los ritmos, así que el Valle de Alterac ya no es la única cola que compensa.
- **Los Rank Points** suben tu rango, con un tope semanal. La fuente principal es el **Season's Journey**: una misión nueva por semana, y las semanas perdidas siguen disponibles. También dan Rank Points el campo de batalla semanal, las tareas diarias y semanales y los eventos del mundo como la **Arena Gurubashi**.
- **Recompensas por rango:** equipo raro en los rangos bajos; desde el **rango 8** (Knight-Captain o Legionnaire) se puede mejorar a épico; en el **rango 14** se desbloquean armas épicas que Blizzard pone a la altura de las de banda. Blizzard prevé que se llegue al rango máximo **hacia la semana 8 o 9**, a mitad de temporada.
- **Campos de batalla:** Garganta Grito de Guerra, Cuenca de Arathi, Valle de Alterac y las nuevas **Islas Lanza Negra**, 15 contra 15 para los niveles 30-60, con cuatro puntos de control y una bandera en el centro. Las misiones "The Battle for Alterac Valley" piden nivel 58.
- **Qué esperar:** desde el 1 de diciembre todos tienen más salud y los combates JcJ duran más; Blizzard anuncia más ajustes de equilibrio JcJ.

El sistema completo está en nuestro [artículo sobre los rangos JcJ](/es/news/pvp-ranks-honor-rank-points-seasons-journey-video), y las reglas de los reinos JcJ en la [guía de reglas de reino](/es/guides/wow-forever-rulesets).

## Los Legacy Points a nivel 60 {#legado}

Los Legacy Points valen para toda la cuenta (salvo Hardcore) y cada personaje puede gastar 16. En el lanzamiento hay 65 desafíos de legado. Los que se completan a nivel 60:

- **Mazmorras:** Master Spelunker pide el último jefe de cada mazmorra de la franja 46-60, las mismas que haces para el equipo. Desde el 13 de noviembre cuenta también Balnazzar en Stratholme.
- **Aventura:** "Lord Valthalak Laid to Rest", el final de la cadena del Tier 0.5.
- **Profesiones:** 18 desafíos; según las guías de jugadores cada profesión de fabricación da uno a 150, 225 y 300, y las de recolección ninguno.
- **JcJ:** 12 desafíos, de los rangos al exaltado con cada facción de campo de batalla, hasta tres tareas semanales de la temporada.
- **Bandas**, desde el 9 de diciembre: Onyxia, los 13 jefes de la Cima Hyjal y los 8 de las Cavernas del Túmulo.

Las recompensas anunciadas para el lanzamiento son el Replica Ironforge Air Rifle, el Spectral Bear Cub, el Spectral Bear Tabard y las Reins of the Spectral Bear. Subir un segundo personaje también da puntos que valen para todos. Más en nuestra [guía del sistema de legado](/es/guides/wow-forever-legacy-system).

## Oro y montura épica {#oro}

- **El precio.** Blizzard no lo ha publicado. Según las guías de jugadores, la equitación de oficial (Journeyman Riding) cuesta 1000 de oro más unos 200 por la montura, 1080 en total con el 10% de descuento en honorable con tu capital.
- **Paladines y brujos** pueden hacer sus cadenas de montura de clase. Desde el 25 de noviembre esas misiones dan la equitación de oficial; si las terminaste antes del arreglo, tu instructor te la enseña gratis ([nuestro artículo](/es/news/hotfixes-november-25-balance-druid-alterac-valley-riding)).
- **De dónde sale el oro:** misiones de nivel 48 o más, la bolsa semanal, objetos que se ligan al equiparse y materiales vendidos en la casa de subastas, profesiones de recolección y recetas raras. La vuelta del Tributo de La Masacre: Norte sigue funcionando, pero las pruebas de Wowhead muestran que el cofre trae menos objetos raros si se reinician jefes ([nuestro artículo](/es/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush)).
- **Lo que llegará:** los desarrolladores anunciaron una casa de subastas del mercado negro que retirará oro de la economía y un vendedor que pondrá techo al precio de recursos raros como el Loto Negro. Todavía sin fecha. Y nunca habrá monturas voladoras.

## Profesiones y Camping {#profesiones}

- **Llega a 300 antes de las bandas:** los mejores encantamientos, pociones y frascos están arriba del todo, y las profesiones de fabricación dan también Legacy Points.
- **Más de 600 recetas nuevas** pueden caer de enemigos, jefes y criaturas raras de las mazmorras, según los desarrolladores.
- **Merchant's Favor:** según las guías de jugadores, la Azeroth Commerce Authority (Alianza) y Durotar Supply and Logistics (Horda) venden recetas nuevas por esta moneda, que se gana llenando las Waylaid Crates.
- **Camping:** los objetos de campamento de nivel más alto caen en mazmorras y bandas. Cómo funcionan los campamentos y sus beneficios está en nuestra [guía de Camping y profesiones](/es/guides/wow-forever-camping-professions).

## Personajes alternativos y Hardcore {#alters}

- **Los alters** ganan Legacy Points que valen para toda la cuenta (salvo Hardcore), y son una buena forma de esperar a que tus amigos lleguen a 60.
- **Hardcore** todavía no está disponible: Blizzard dice que llegará después del lanzamiento, con 12 desafíos de legado propios. Detalles en la [guía de reglas de reino](/es/guides/wow-forever-rulesets).

## Por dónde empezar, según tu forma de jugar {#prioridades}

| Si… | Empieza por | Después |
|---|---|---|
| Quieres hacer las Cavernas del Túmulo o la Cima Hyjal | Objetos de las Undermine Reals, piezas del Tier 0, el Seal of Ascension | Consumibles, índice de golpe y encantamientos; reputación con los Watchers cuando se abra |
| Quieres Onyxia con tu hermandad | La sintonización de Onyxia y equipo con resistencia al fuego | La misión semanal y las Undermine Reals |
| Juegas sobre todo JcJ | La misión del Season's Journey cada semana y los campos de batalla | La reputación del Valle de Alterac y sus recompensas en venerado |
| Tienes poco tiempo | La misión semanal y dos o tres mazmorras por semana | Profesiones y oro para la montura épica |
| Coleccionas | Master Spelunker, profesiones a 300, la cadena del Tier 0.5 | Un personaje de otra clase |

## Qué viene después del 9 de diciembre {#despues}

- **Más o menos una actualización grande cada cuatro meses**, según los desarrolladores, cada una con una banda de 10 y una de 20 y misiones nuevas. Wowhead sitúa la próxima en la primavera de 2027.
- **El Núcleo de Magma volverá "reimaginado"**, pero no será lo primero, y no tiene fecha.
- **Una entrada PTR** apareció en el launcher de Battle.net el 30 de noviembre, todavía sin contenido ([nuestro artículo](/es/news/wow-forever-ptr-battle-net-launcher-next-content-update)).
- Las fechas confirmadas están en el [calendario](/es/calendar).

## Lo que todavía no sabemos {#pendiente}

- La hora de apertura de las bandas el 9 de diciembre.
- Cómo se gana la reputación con los Watchers, cuánta pide el broche y si un broche basta para toda la banda.
- El precio oficial de la montura épica y el tope oficial de las Undermine Reals (165 o 250).
- Los nombres de los jefes, el botín y los conjuntos completos del Tier 1.
- La duración de la temporada JcJ y los Rank Points de cada rango.
- Cuándo llegan Hardcore y el Núcleo de Magma.

Términos como Legacy Point o Rank Points están en el [glosario](/es/glossary), y más respuestas en las [preguntas frecuentes](/es/faq).`,
      faq: [
        {
          q: "¿Qué hago primero a nivel 60 en WoW Forever?",
          a: "Aprende los últimos rangos de tus habilidades, cambia a talentos y ventajas de legado de endgame, coge la misión semanal de Pix Xizzix en Bahía del Botín, empieza la sintonización de Onyxia y haz las mazmorras de nivel 60 para el equipo previo a la banda y las Tarnished Undermine Reals.",
        },
        {
          q: "¿Cuándo abren las bandas de WoW Forever?",
          a: "El miércoles 9 de diciembre de 2026: las Cavernas del Túmulo para 10 jugadores, la Cima Hyjal para 20 y la Guarida de Onyxia para 40. Blizzard prevé un reinicio semanal para las tres y no ha publicado la hora de apertura.",
        },
        {
          q: "¿Las Cavernas del Túmulo y la Cima Hyjal tienen sintonización?",
          a: "No se ha anunciado ninguna: solo la Guarida de Onyxia pide el Drakefire Amulet. Dentro de las Cavernas del Túmulo, eso sí, una puerta pide el Brooch of the Wardens, que se rehace con fragmentos de los cinco primeros jefes y solo se reforja con suficiente reputación con los Watchers.",
        },
        {
          q: "¿Las misiones dan oro a nivel 60 en WoW Forever?",
          a: "A nivel 60 las misiones ya no convierten la experiencia en oro, una decisión que Blizzard explicó el 10 de noviembre. Desde el hotfix de ese día casi todas las misiones de nivel 48 o más dan oro directamente, así que no hace falta guardarlas.",
        },
        {
          q: "¿De dónde salen las Tarnished Undermine Reals?",
          a: "De los jefes de mazmorra de nivel 55 o más, una vez al día por jefe, según Method. Se gastan con Pix Xizzix en Bahía del Botín en cinturones, capas, anillos, abalorios y reliquias de nivel 60. Scholomance y Stratholme lado vivo son las mejores.",
        },
        {
          q: "¿Cuánto cuesta la montura épica en WoW Forever?",
          a: "Blizzard no ha publicado el precio. Según las guías de jugadores, la equitación de oficial cuesta 1000 de oro más unos 200 por la montura, un 10% menos en honorable con tu capital. Paladines y brujos la consiguen con su misión de clase.",
        },
        {
          q: "¿Funcionan los beneficios de mundo en las bandas de WoW Forever?",
          a: "No. Desde el hotfix del 23 de noviembre los beneficios de mundo resisten las pantallas de carga y funcionan en el mundo y en las mazmorras, pero se pierden al entrar en una banda.",
        },
        {
          q: "¿Cuánto se tarda en llegar al rango JcJ 14?",
          a: "Blizzard prevé que se llegue al rango máximo hacia la semana 8 o 9, más o menos a mitad de temporada. Los Rank Points tienen un tope semanal y la fuente principal son las misiones del Season's Journey.",
        },
      ],
    },
  },
};
