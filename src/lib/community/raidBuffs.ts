import type { GuildClass, GuildRole } from "./guilds";

/**
 * Che cosa porta ogni personaggio al raid e chi ne beneficia (richiesta di Dav, 23/12/2026: vista dei buff per il raid
 * leader e composizione automatica).
 *
 * Fonti della portata (gruppo o tutta l'incursione), rilette il 23/12/2026:
 * - Blizzard, note di sviluppo della beta: Trueshot Aura e i totem Strength of Earth, Grace of Air, Windfury e Flametongue
 *   valgono per tutta l'incursione; video "Class Utility For Groups" (23/11/2026): Battle Shout per tutta l'incursione;
 * - testi dei talenti del client (src/lib/data/talents): Leader of the Pack e Moonkin Form "party or raid members",
 *   Vampiric Embrace, Dark Inspiration e Mana Tide Totem solo il gruppo;
 * - il resto (Gift of the Wild, preghiere, Arcane Brilliance, benedizioni, aure, Mana Spring, Blood Pact, maledizioni) è
 *   confrontato con una guida della community aggiornata al 18/12/2026: `checked: false` finché non lo proviamo in gioco.
 * I nomi restano in inglese: sono quelli del client. Non è l'elenco completo, sono i contributi che spostano una
 * composizione.
 */
export type BuffReach = "raid" | "party";
export type BuffKind = "buff" | "debuff" | "utility";

/** Contributi che lo stesso personaggio non può tenere insieme: ne sceglie uno per volta. */
export type ChoiceId = "blessing" | "air" | "aura" | "curse";

export type RaidBuff = {
  id: string;
  name: string;
  class: GuildClass;
  /** albero richiesto (1-3), se è un talento di fondo a un albero */
  spec?: number;
  reach: BuffReach;
  kind: BuffKind;
  choice?: ChoiceId;
  checked: boolean;
};

export const RAID_BUFFS: readonly RaidBuff[] = [
  { id: "battle-shout", name: "Battle Shout", class: "warrior", reach: "raid", kind: "buff", checked: true },
  { id: "sunder-armor", name: "Sunder Armor", class: "warrior", reach: "raid", kind: "debuff", checked: true },
  { id: "gift-of-the-wild", name: "Gift of the Wild", class: "druid", reach: "raid", kind: "buff", checked: false },
  { id: "leader-of-the-pack", name: "Leader of the Pack", class: "druid", spec: 2, reach: "raid", kind: "buff", checked: true },
  { id: "moonkin-aura", name: "Moonkin Form", class: "druid", spec: 1, reach: "raid", kind: "buff", checked: true },
  { id: "rebirth", name: "Rebirth", class: "druid", reach: "raid", kind: "utility", checked: true },
  { id: "innervate", name: "Innervate", class: "druid", reach: "raid", kind: "utility", checked: true },
  { id: "fortitude", name: "Prayer of Fortitude", class: "priest", reach: "raid", kind: "buff", checked: false },
  { id: "spirit", name: "Prayer of Spirit", class: "priest", reach: "raid", kind: "buff", checked: false },
  { id: "fear-ward", name: "Fear Ward", class: "priest", reach: "raid", kind: "utility", checked: true },
  { id: "vampiric-embrace", name: "Vampiric Embrace", class: "priest", spec: 3, reach: "party", kind: "buff", checked: true },
  { id: "dark-inspiration", name: "Dark Inspiration", class: "priest", spec: 3, reach: "party", kind: "buff", checked: true },
  { id: "arcane-brilliance", name: "Arcane Brilliance", class: "mage", reach: "raid", kind: "buff", checked: false },
  { id: "trueshot-aura", name: "Trueshot Aura", class: "hunter", spec: 2, reach: "raid", kind: "buff", checked: true },
  { id: "strength-of-earth", name: "Strength of Earth Totem", class: "shaman", reach: "raid", kind: "buff", checked: true },
  { id: "windfury", name: "Windfury Totem", class: "shaman", reach: "raid", kind: "buff", choice: "air", checked: true },
  { id: "grace-of-air", name: "Grace of Air Totem", class: "shaman", reach: "raid", kind: "buff", choice: "air", checked: true },
  { id: "mana-spring", name: "Mana Spring Totem", class: "shaman", reach: "party", kind: "buff", checked: false },
  { id: "mana-tide", name: "Mana Tide Totem", class: "shaman", spec: 3, reach: "party", kind: "buff", checked: true },
  { id: "tremor", name: "Tremor Totem", class: "shaman", reach: "party", kind: "utility", checked: false },
  { id: "kings", name: "Blessing of Kings", class: "paladin", reach: "raid", kind: "buff", choice: "blessing", checked: false },
  { id: "might", name: "Blessing of Might", class: "paladin", reach: "raid", kind: "buff", choice: "blessing", checked: false },
  { id: "wisdom", name: "Blessing of Wisdom", class: "paladin", reach: "raid", kind: "buff", choice: "blessing", checked: false },
  { id: "devotion", name: "Devotion Aura", class: "paladin", reach: "party", kind: "buff", choice: "aura", checked: false },
  { id: "concentration", name: "Concentration Aura", class: "paladin", reach: "party", kind: "buff", choice: "aura", checked: false },
  { id: "retribution", name: "Retribution Aura", class: "paladin", reach: "party", kind: "buff", choice: "aura", checked: false },
  { id: "elements", name: "Curse of the Elements", class: "warlock", reach: "raid", kind: "debuff", choice: "curse", checked: false },
  { id: "recklessness", name: "Curse of Recklessness", class: "warlock", reach: "raid", kind: "debuff", choice: "curse", checked: false },
  { id: "blood-pact", name: "Blood Pact", class: "warlock", reach: "party", kind: "buff", checked: false },
  { id: "soulstone", name: "Soulstone", class: "warlock", reach: "raid", kind: "utility", checked: true },
  { id: "expose-armor", name: "Expose Armor", class: "rogue", reach: "raid", kind: "debuff", checked: true },
];

/** Quello che serve sapere di un personaggio per i buff e per la composizione. */
export type Raider = { id: string; class: GuildClass; spec: number; role: GuildRole | null; score: number };

/** Il contributo c'è, forse (è un talento e l'albero non si conosce) o no. */
export function brings(c: Pick<Raider, "class" | "spec">, b: RaidBuff): "yes" | "maybe" | "no" {
  if (b.class !== c.class) return "no";
  if (!b.spec || b.spec === c.spec) return "yes";
  return c.spec === 0 ? "maybe" : "no";
}

export function buffsOf(c: Pick<Raider, "class" | "spec">): { buff: RaidBuff; maybe: boolean }[] {
  const out: { buff: RaidBuff; maybe: boolean }[] = [];
  for (const buff of RAID_BUFFS) {
    const b = brings(c, buff);
    if (b !== "no") out.push({ buff, maybe: b === "maybe" });
  }
  return out;
}

export type Coverage = {
  /** contributi senza scelta: chi li porta (sicuri) e se qualcuno li porta forse */
  single: { buff: RaidBuff; by: string[]; maybe: boolean }[];
  /** contributi a scelta: ogni personaggio ne copre uno solo */
  choices: { choice: ChoiceId; buffs: RaidBuff[]; by: string[]; covered: number }[];
};

/** Che cosa copre un insieme di personaggi (tutto il raid con reach "raid", un gruppo con "party"). */
export function coverage(members: readonly Raider[], reach: BuffReach): Coverage {
  const single: Coverage["single"] = [];
  const choices = new Map<ChoiceId, Coverage["choices"][number]>();
  for (const buff of RAID_BUFFS) {
    if (buff.reach !== reach) continue;
    const by: string[] = [];
    let maybe = false;
    for (const m of members) {
      const b = brings(m, buff);
      if (b === "yes") by.push(m.id);
      else if (b === "maybe") maybe = true;
    }
    if (!buff.choice) {
      single.push({ buff, by, maybe: maybe && !by.length });
      continue;
    }
    const c = choices.get(buff.choice) ?? { choice: buff.choice, buffs: [], by, covered: 0 };
    c.buffs.push(buff);
    c.covered = Math.min(c.buffs.length, by.length);
    choices.set(buff.choice, c);
  }
  return { single, choices: [...choices.values()] };
}

/** Come combatte il personaggio, per sapere quali buff di gruppo gli servono. */
export type Archetype = "tank" | "healer" | "melee" | "ranged" | "caster";

export function archetype(c: Pick<Raider, "class" | "spec" | "role">): Archetype {
  if (c.role === "tank") return "tank";
  if (c.role === "healer") return "healer";
  switch (c.class) {
    case "hunter":
      return "ranged";
    case "mage":
    case "warlock":
    case "priest":
      return "caster";
    case "shaman":
      return c.spec === 2 ? "melee" : "caster";
    case "druid":
      return c.spec === 2 ? "melee" : "caster";
    default:
      return "melee";
  }
}

/**
 * Quanto vale un buff di gruppo per chi lo riceve: pesi nostri, da correggere con chi guida i raid. Dicono solo dove
 * mettere chi porta il buff (il tank vicino a Devotion Aura, i guaritori vicino ai totem del mana), non quanto è forte.
 */
const PARTY_VALUE: Record<string, Partial<Record<Archetype, number>>> = {
  devotion: { tank: 3, melee: 0.5, healer: 0.3, caster: 0.3, ranged: 0.3 },
  concentration: { healer: 1.5, caster: 1.2 },
  retribution: { tank: 1.2, melee: 0.2 },
  "mana-spring": { healer: 2, caster: 1.4, ranged: 0.6 },
  "mana-tide": { healer: 2, caster: 1, ranged: 0.4 },
  tremor: { tank: 1.5, healer: 0.4 },
  "blood-pact": { tank: 2.5, melee: 0.5, healer: 0.4, caster: 0.4, ranged: 0.4 },
  "vampiric-embrace": { tank: 0.6, melee: 0.8, healer: 0.5, caster: 0.6, ranged: 0.5 },
  "dark-inspiration": { healer: 1.8, caster: 1 },
};

/** Il valore dei buff di gruppo dentro un gruppo: ognuno conta una volta, le aure quante sono i Paladini. */
export function partyValue(members: readonly Raider[]): number {
  if (!members.length) return 0;
  const cov = coverage(members, "party");
  const kinds = members.map(archetype);
  const value = (id: string) => kinds.reduce((sum, k) => sum + (PARTY_VALUE[id]?.[k] ?? 0), 0);
  let total = 0;
  for (const s of cov.single) if (s.by.length) total += value(s.buff.id);
  for (const c of cov.choices) {
    const best = c.buffs.map((b) => value(b.id)).sort((a, b) => b - a);
    for (let i = 0; i < c.covered; i++) total += best[i];
  }
  return total;
}

/** Contributi per tutta l'incursione coperti da un insieme di personaggi (i debuff contano, le utilità la metà). */
export function raidValue(members: readonly Raider[]): number {
  const cov = coverage(members, "raid");
  let total = 0;
  for (const s of cov.single) if (s.by.length) total += s.buff.kind === "utility" ? 0.5 : 1;
  for (const c of cov.choices) total += c.covered;
  return total;
}
