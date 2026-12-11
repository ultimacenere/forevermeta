import type { GuideEntry } from "./guides";
import { guide as whatIs } from "./guideTexts/what-is-wow-forever";
import { guide as releaseDate } from "./guideTexts/wow-forever-release-date";
import { guide as rulesets } from "./guideTexts/wow-forever-rulesets";
import { guide as racesClasses } from "./guideTexts/wow-forever-races-classes";
import { guide as legacy } from "./guideTexts/wow-forever-legacy-system";
import { guide as camping } from "./guideTexts/wow-forever-camping-professions";
import { guide as editions } from "./guideTexts/wow-forever-editions-prices";
import { guide as world } from "./guideTexts/wow-forever-zones-dungeons-raids";
import { guide as addons } from "./guideTexts/wow-forever-addons-interface";
import { guide as level60 } from "./guideTexts/wow-forever-level-60-endgame";
import { guide as barrowDeeps } from "./guideTexts/wow-forever-barrow-deeps-raid-guide";
import { guide as hyjalSummit } from "./guideTexts/wow-forever-hyjal-summit-raid-guide";
import { guide as onyxia } from "./guideTexts/wow-forever-onyxia-lair-guide";

/** Le guide di ForeverMeta, una per file in guideTexts/, in inglese, italiano e spagnolo, ognuna con le sue fonti ufficiali. */
/** Le copertine dal pacco ufficiale Blizzard (src/lib/media.ts), una diversa per guida. */
export const guideEntries: GuideEntry[] = [
  { ...whatIs, media: "whatIs" },
  { ...releaseDate, media: "releaseDate" },
  { ...rulesets, media: "rulesets" },
  { ...racesClasses, media: "racesClasses" },
  { ...legacy, media: "legacy" },
  { ...camping, media: "camping" },
  { ...editions, media: "editions" },
  { ...world, media: "zones" },
  { ...addons, media: "addons" },
  { ...level60, media: "level60" },
  { ...barrowDeeps, media: "guideBarrowDeeps" },
  { ...hyjalSummit, media: "guideHyjalSummit" },
  { ...onyxia, media: "guideOnyxia" },
];
