import { classes } from "@/lib/data/classes";
import { TALENT_ICON_BASE } from "@/lib/data/talents";
import { guildLabels } from "@/lib/guildLabels";
import type { Locale } from "@/lib/i18n";
import type { GuildClass } from "./guilds";

/** Nome, colore e alberi di ogni classe per le schermate dello Spazio Gilda: calcolati sul server, passati ai client. */
export type ClassLook = { name: string; ink: string; icon: string; trees: string[] };

export function classLooks(locale: Locale): Record<GuildClass, ClassLook> {
  return Object.fromEntries(classes.map((c) => [c.id, { name: guildLabels[locale].classes[c.id as GuildClass], ink: c.ink, icon: `${TALENT_ICON_BASE}${c.icon}.jpg`, trees: c.trees.map((t) => t.name) }])) as Record<GuildClass, ClassLook>;
}
