// Immagini del sito dal pacco ufficiale "World of Warcraft Forever Reveal" (Blizzard Press Center, archiviato su Drive in
// ForeverMeta\10_Materiale_Blizzard). Decisione di Pierluigi del 10/10/2026: "con le grafiche di wow, ho
// scaricato il pacchetto apposta, sfruttiamolo". Nel repository (pubblico) vanno solo versioni ridotte per il web, mai gli
// originali: WebP, 16:9 per le copertine, 21:9 per la testata, 1200×630 per i social. Credito "© Blizzard Entertainment,
// Inc." sotto ogni immagine nelle pagine. I loghi del pacco non si usano (mai nell'identità del sito).
// Uso: node scripts/media-from-press-kit.mjs [cartella del pacco]
import { mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const kit = process.argv[2] ?? "G:/Il mio Drive/ForeverMeta/10_Materiale_Blizzard/WoW_Forever_Reveal_2026-10-10";
const out = "public/media";
mkdirSync(out, { recursive: true });

const S = "World of Warcraft Forever Reveal Screenshots";
const C = "World of Warcraft Forever Launch Cinematic Stills";
const K = "World of Warcraft Forever Reveal Faction Key Art";

/** [file del pacco, nome nel sito, larghezza, altezza, posizione del ritaglio oppure rettangolo { left, top, width, height } nell'originale] */
const jobs = [
  // testata della home e immagine social di riserva
  [`${C}/WoW_Forever_Cinematic_Still_4.jpeg`, "hero-sky-isles.webp", 2400, 1000, "centre"],
  [`${K}/WoW_Forever_Announce_Key_Art_-_Alliance.jpg`, "og-forever.jpg", 1200, 630, "centre"],
  // copertine delle guide (16:9)
  [`${K}/WoW_Forever_Announce_Key_Art_-_Alliance.jpg`, "cover-what-is.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_1.jpeg`, "cover-release-date.webp", 1600, 900, "centre"],
  [`${K}/WoW_Forever_Announce_Key_Art_-_Horde.jpg`, "cover-rulesets.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Race_Class_NewCombos_054.png`, "cover-races-classes.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_6.jpeg`, "cover-legacy.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Camping_Players_063.jpg`, "cover-camping.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Skyborne_Customization_096.jpg`, "cover-editions.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Riverglades_037.jpg`, "cover-zones.webp", 1600, 900, "centre"],
  // copertine delle news
  [`${S}/WoW_Forever_Announce_Dungeon_Dalaran_073.jpg`, "news-dalaran.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_BG_DarkspearIslands_093.jpg`, "news-darkspear-pvp.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Skyborne_Customization_061.png`, "news-skyborne.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Dungeon_AlcazPrison_066.jpg`, "news-dungeon-leveling.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Race_Class_NewCombos_055.png`, "news-class-deep-dives.webp", 1600, 900, "centre"],
  // copertine della guida addon e delle news del 22-27/10, al posto di quelle tipografiche (28/10/2026)
  [`${S}/WoW_Forever_SCENIC_Announce_Skyborne_Customization_060.png`, "cover-addons.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_9.jpeg`, "news-name-reservation.webp", 1600, 900, "north"],
  [`${S}/WoW_Forever_SCENIC_Announce_Skyborne_Customization_062.png`, "news-name-reservation-times.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Dungeon_KrolDokStronghold_071.jpg`, "news-nine-dungeons.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_NewLighting_Orgrimmar_053.png`, "news-layering-orgrimmar.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_10.jpeg`, "news-racials-dwarf.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_12.jpeg`, "news-roleplay-pvp.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Mulgore_022.jpg`, "news-racials-mulgore.webp", 1600, 900, "centre"],
  // copertine delle news del 28/10-2/11 (2/11/2026)
  [`${C}/WoW_Forever_Cinematic_Still_8.jpeg`, "news-launch-times.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Zones_NewWater_006.jpg`, "news-podcast-tech.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_BG_DarkspearIslands_091.jpg`, "news-faction-locks.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_11.jpeg`, "news-class-hotfixes.webp", 1600, 900, "centre"],
  // copertine delle news del 2-5/11 (5/11/2026)
  [`${C}/WoW_Forever_Cinematic_Still_7.jpeg`, "news-dev-notes-nov-2.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Camping_Players_064.jpg`, "news-launch-day.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_NewLighting_Ashenvale_051.jpg`, "news-taldramir.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_5.jpeg`, "news-eve-guides.webp", 1600, 900, "centre"],
  // copertine delle news del 5/11 (6/11/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Dalaran_021.jpg`, "news-known-issues.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Zones_NewWater_009.jpg`, "news-day-two.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Dungeon_Lordaeron_046.png`, "news-lordaeron-quests.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_NewLighting_Darnassus_052.png`, "news-rulesets-video.webp", 1600, 900, "centre"],
  // copertine delle news del 6-11/11 (12/11/2026)
  [`${C}/WoW_Forever_Cinematic_Still_3.jpeg`, "news-class-tuning.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Dungeon_DrownedCity_062.jpg`, "news-dungeon-xp-gold.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Riverglades_035.jpg`, "news-faction-balance.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Raid_BarrowDeeps_077.jpg`, "news-raids-interviews.webp", 1600, 900, "centre"],
  [`${C}/WoW_Forever_Cinematic_Still_2.jpeg`, "news-first-week.webp", 1600, 900, "centre"],
  // copertine delle news del 12-19/11 (20/11/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Riverglades_039.jpg`, "news-record-numbers.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Dungeon_HallOfThanes_053.jpg`, "news-blackmaw-economy.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_042.jpg`, "news-hotfixes-nov-13-19.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Riverglades_040.jpg`, "news-podcasts-7-8.webp", 1600, 900, "centre"],
  // copertina della news sul fumetto Al'Aketh Rising (25/11/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_049.jpg`, "news-al-aketh-comic.webp", 1600, 900, "centre"],
  // copertina della news sugli hotfix del 25/11 (26/11/2026)
  [`${S}/WoW_Forever_SCENIC_Announce_NewLighting_Darkshore_049.jpg`, "news-hotfixes-nov-25.webp", 1600, 900, "centre"],
  // copertina della news sul video "Class Utility For Groups" (25/11/2026)
  [`${S}/WoW_Forever_Announce_Dungeon_Dalaran_074.jpg`, "news-class-utility-video.webp", 1600, 900, "centre"],
  // copertina della news sul video dei gradi PvP del 18/11 (20/11/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Skywatch_023.jpg`, "news-pvp-ranks-video.webp", 1600, 900, "centre"],
  // copertina della news sugli hotfix del 20/11 (21/11/2026)
  [`${S}/WoW_Forever_Announce_Dungeon_ShaperTerrace_068.jpg`, "news-hotfixes-nov-20.webp", 1600, 900, "centre"],
  // copertina della news sui World Buffs tolti alle schermate di caricamento (23/11/2026)
  [`${S}/WoW_Forever_Announce_Dungeon_ExcavationSite_055.jpg`, "news-world-buffs-bug.webp", 1600, 900, "centre"],
  // copertina della news sugli hotfix del 23/11 (24/11/2026)
  [`${S}/WoW_Forever_Announce_Dungeon_TimbermawHold_057.jpg`, "news-hotfixes-nov-23.webp", 1600, 900, "centre"],
  // copertina della news sulla cassa del Tribute di Dire Maul (29/11/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Shendralas_024.jpg`, "news-dire-maul-tribute.webp", 1600, 900, "centre"],
  // copertine delle news del 30/11: PTR nel launcher e nuovo executive producer di WoW (1/12/2026)
  [`${S}/WoW_Forever_SCENIC_Announce_NewLighting_TirisfalGlades_050.jpg`, "news-ptr-launcher.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Zones_NewWater_007.jpg`, "news-executive-producer.webp", 1600, 900, "centre"],
  // copertine delle news del 1/12: video sulle prime incursioni e hotfix del 1/12 (2/12/2026)
  [`${S}/WoW_Forever_Announce_Raid_BarrowDeeps_079.jpg`, "news-first-raids-video.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Dungeon_DrownedCity_064.jpg`, "news-hotfixes-dec-1.webp", 1600, 900, "centre"],
  // copertine delle news del 3/12: incursioni dal 9/12 (articolo Blizzard) e hotfix del 3/12 (4/12/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Hyjal_025.png`, "news-raids-go-live.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_SCENIC_Announce_Dungeon_Lordaeron_047.png`, "news-hotfixes-dec-3.webp", 1600, 900, "centre"],
  // copertine delle news del 3-4/12: bilanciamento delle classi del 4 e 7/12 e podcast 9 (5/12/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_045.jpg`, "news-class-tuning-dec-4.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Raid_BarrowDeeps_104.jpg`, "news-podcast-9.webp", 1600, 900, "centre"],
  // copertina della news sul teaser dell'incursione pirata (6/12/2026)
  [`${S}/WoW_Forever_Announce_Zones_NewWater_008.jpg`, "news-pirate-raid-teaser.webp", 1600, 900, "centre"],
  // copertine delle news del 7/12: hotfix, racconto The Road to Eternity, numeri 2026 e BlizzCon (8/12/2026)
  [`${S}/WoW_Forever_SCENIC_Announce_Dungeon_Lordaeron_048.png`, "news-hotfixes-dec-7.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Hyjal_032.jpg`, "news-road-to-eternity.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_046.jpg`, "news-numbers-2026.webp", 1600, 900, "centre"],
  // copertine delle news dell'8/12: hotfix e video Dungeon Dynamics (9/12/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_048.jpg`, "news-hotfixes-dec-8.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Raid_BarrowDeeps_082.jpg`, "news-dungeon-dynamics.webp", 1600, 900, "centre"],
  // copertine delle news del 9/12: incursioni aperte con world first e hotfix (10/12/2026)
  [`${S}/WoW_Camelot_Announce_Zones_Hyjal_030.jpg`, "news-raids-live.webp", 1600, 900, "centre"],
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_050.jpg`, "news-hotfixes-dec-9.webp", 1600, 900, "centre"],
  // copertine delle news del 10/12: incursioni più facili e podcast 10 (11/12/2026). Riverglades 037 è già la copertina
  // della guida alle zone: qui è un ritaglio stretto sul relitto, perché nel pacco non restano immagini mai usate
  [`${S}/WoW_Forever_Announce_Raid_BarrowDeeps_083.jpg`, "news-raid-nerfs-dec-10.webp", 1600, 900, { left: 560, top: 420, width: 2720, height: 1530 }],
  [`${S}/WoW_Camelot_Announce_Zones_Riverglades_037.jpg`, "news-podcast-10.webp", 1600, 900, { left: 1440, top: 250, width: 2400, height: 1350 }],
  // 11/12/2026, pacco stampa esaurito: copertine dalle immagini ufficiali degli articoli di Blizzard News (24303009,
  // 24320506 e 24315820), non presenti nel pacco; ridotte a 1600x900, webp qualità 78:
  //   cover-barrow-deeps.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/GDL98CW02PR11792099110823.png
  //   cover-hyjal-summit.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/3NTG3SPS5EZS1792099110937.png
  //   cover-onyxias-lair.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/yx/YXLZY2IB88LB1792099381075.png
  //   news-taldramir-stats.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/PFN0E6RTAMJ51792099112380.png
  //   news-dawn-waker.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/t2/T2J3BJNES7241793235431765.png
  //   news-missing-characters.webp <- https://bnetcmsus-a.akamaihd.net/cms/blog_thumbnail/dd/DDKT72QJD7Z31790054782460.png
  //   news-flow-of-combat.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/BANVIO5CEK0X1792099112431.png
  //   news-raid-loot-effects.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/8u/8U6EJ8RI8SG21793236601260.png
  // 12/12/2026, dagli articoli di Blizzard News 24315820 e 24320506, stessa lavorazione:
  //   news-class-tuning-dec-15.webp <- https://bnetcmsus-a.akamaihd.net/cms/blog_header/bx/BXPRPCQR5J551793833689036.png
  //   news-raid-loot-update.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/0PFJOX8114RC1792099112557.png
  //   news-hotfixes-dec-11.webp <- https://bnetcmsus-a.akamaihd.net/cms/blog_thumbnail/jx/JXKSYQXQKTYS1793163958913.png
  // 13/12/2026, dall'articolo di Blizzard News 24315820, stessa lavorazione:
  //   news-free-trial.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/CAZYRU21CWCS1789247718136.png
  // 15/12/2026, dagli articoli di Blizzard News 24307308 (Darkspear Islands) e 24315820, stessa lavorazione:
  //   news-pvp-gear-buff.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/OEQKQCABVSWQ1790890633800.png
  //   news-major-update-2027.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/0PARX4556YQK1790890632974.png
  //   news-hotfixes-dec-14.webp <- https://bnetcmsus-a.akamaihd.net/cms/blog_thumbnail/ow/OWXLE8T6SV3O1790901629869.png
  // 16/12/2026, dall'articolo di Blizzard News 24307308 (Darkspear Islands), stessa lavorazione:
  //   news-ptr-open.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/hb/HB0FMRJLQJJ61790892163000.png
  //   news-umbrinoth.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/0OXRPKHZ7ZO61790890632998.png
  //   news-hotfixes-dec-15.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/5t/5TXEOJ5Y6HZ41790891071324.png
  //   news-raid-nerfs-dec-16.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/M6A183KOMG3C1790890631357.png
  // 17/12/2026, dall'articolo di Blizzard News 24307308 (Darkspear Islands), stessa lavorazione:
  //   news-hardcore-february-4.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/ACEQ0QL9U5XK1790890634533.png
  //   news-hotfixes-dec-16.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/TRAY09FB1H781790890633163.png
  // 18/12/2026, dall'articolo di Blizzard News 24307308 (Darkspear Islands), stessa lavorazione:
  //   news-hotfixes-dec-17.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/ZNN3LKFSRROX1790890633927.png
  // 19/12/2026, dall'articolo di Blizzard News 24315820, immagine intera 1200x675 portata a 1600x900, webp qualità 78:
  //   news-hotfixes-dec-18.webp <- https://bnetcmsus-a.akamaihd.net/cms/blog_thumbnail/g6/G6IJWY72MKB61793736388095.png
  // 22/12/2026, copertine ufficiali mai usate finite: ritagli stretti di immagini usate solo per guide o testate, mai per una news
  // buff ai Maghi: la figura in veste rossa col bastone nell'illustrazione dell'Orda (l'intera è la copertina della guida ai set di regole)
  [`${K}/WoW_Forever_Announce_Key_Art_-_Horde.jpg`, "news-mage-tuning-dec-22.webp", 1600, 900, { left: 1830, top: 2070, width: 2800, height: 1575 }],
  // niente WoW Token né boost: il viandante con l'orso nella pianura (Still_1 intero è la copertina della guida alla data di uscita)
  [`${C}/WoW_Forever_Cinematic_Still_1.jpeg`, "news-no-wow-token-boost.webp", 1600, 900, { left: 100, top: 450, width: 1920, height: 1080 }],
  // 23/12/2026, hotfix del 22/12: il gruppo di avventurieri nell'illustrazione dell'Alleanza (l'intera è la copertina della guida "Che cos'è")
  [`${K}/WoW_Forever_Announce_Key_Art_-_Alliance.jpg`, "news-hotfixes-dec-22.webp", 1600, 900, { left: 1900, top: 1230, width: 4896, height: 2754 }],
  // 24/12/2026, dall'articolo di Blizzard News 24315750 (Winter Veil, sezione di Forever), 1200x675 portata a 1600x900, webp qualità 78:
  //   news-winter-veil.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/tl/TL528A381ZBM1797030923739.png
  // 27/12/2026, dall'articolo di Blizzard News 24307308 (Darkspear Islands), 1280x720 portata a 1600x900, webp qualità 78:
  //   news-population-alliance-horde.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/RG38F8CTEXDG1790890631374.png
  // 29/12/2026, dall'articolo di Blizzard News 24303862, 1920x1080 ridotta a 1600x900, webp qualità 78:
  //   news-associate-game-director.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/J4R9I8WZ7LGO1789247716880.png
  // 1/1/2027, webp qualità 78: dall'articolo di Blizzard News 24302071 (1920x1080)
  //   news-economy-hold.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/E6VGFXW46J6R1790055108210.png
  // 31/12/2026, webp qualità 78: dall'articolo di Blizzard News 24303862 (1920x1080)
  //   news-awards-2026.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/FKR0Q5VJWV9U1789247709326.png
  //   news-wuber-final.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/CB9ZES4LYT851789247719066.png
  // 30/12/2026, webp qualità 78: dall'articolo di Blizzard News 24303862 (1920x1080) e dal 24303009 (1280x720 portata a 1600x900):
  //   news-wuber-addon.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/X50U9W72N3NY1789247721299.png
  //   news-raid-dps-week-3.webp <- https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/AU3HQ3DRCZ2F1792099113103.png
  // 18/12/2026, ritaglio stretto del fuoco e della tenda (l'immagine intera è la copertina della guida agli accampamenti)
  [`${S}/WoW_Forever_SCENIC_Announce_Camping_Players_063.jpg`, "news-professions-campfire-video.webp", 1600, 900, { left: 0, top: 400, width: 2400, height: 1350 }],
  // copertina della guida al livello 60 (3/12/2026)
  [`${S}/WoW_Forever_Announce_Raid_Hyjal_086.jpg`, "cover-level-60.webp", 1600, 900, "centre"],
  // altre immagini per la home e le pagine
  [`${S}/WoW_Camelot_Announce_Zones_Zephras_047.jpg`, "zephras.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_Raid_Hyjal_085.jpg`, "hyjal.webp", 1600, 900, "centre"],
  [`${S}/WoW_Forever_Announce_BG_DarkspearIslands_090.jpg`, "darkspear.webp", 1600, 900, "centre"],
];

for (const [src, name, width, height, position] of jobs) {
  const path = join(kit, src);
  if (!existsSync(path)) {
    console.log(`manca: ${src}`);
    continue;
  }
  const img = typeof position === "string" ? sharp(path).resize({ width, height, fit: "cover", position }) : sharp(path).extract(position).resize({ width, height });
  const file = join(out, name);
  if (name.endsWith(".jpg")) await img.jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  else await img.webp({ quality: 78 }).toFile(file);
  console.log(`${name}`);
}
