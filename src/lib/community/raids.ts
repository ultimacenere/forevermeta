import type { GuildClass, GuildRegion, GuildRole } from "./guilds";
import type { GearItem } from "./raidCode";
import { partyValue, raidValue, type Raider } from "./raidBuffs";

/**
 * Regole dello Spazio Gilda (pre-alpha, 23/12/2026): incursioni, settimana di reset, doppi impegni, posti e composizione
 * automatica. Funzioni pure, usate dal server, dal browser e dai test; i permessi veri stanno in RLS (schema.sql, blocco
 * "SPAZIO GILDA").
 */
export const RAID_INSTANCES = {
  "barrow-deeps": { name: "Barrow Deeps", size: 10, tanks: 2, healers: 2 },
  "hyjal-summit": { name: "Hyjal Summit", size: 20, tanks: 2, healers: 5 },
  "onyxias-lair": { name: "Onyxia's Lair", size: 40, tanks: 3, healers: 10 },
} as const;
export type RaidInstance = keyof typeof RAID_INSTANCES;
export const RAID_INSTANCE_IDS = Object.keys(RAID_INSTANCES) as RaidInstance[];
export const isInstance = (v: unknown): v is RaidInstance => typeof v === "string" && Object.hasOwn(RAID_INSTANCES, v);

export const SPACE_ROLES = ["officer", "leader", "member"] as const;
export type SpaceRole = (typeof SPACE_ROLES)[number];
export const SPACES_PER_USER = 3;
export const SPACE_NAME = { min: 2, max: 24 } as const;
export const RAID_NOTE_MAX = 80;
export const BENCH_MAX = 20;

export type Character = { id: string; name: string; class: GuildClass; level: number; spec: number; role: GuildRole | null; items: GearItem[]; score: number; seenAt: string };
/** Un posto: gruppo 1-8, 0 = panchina. L'ordine nell'elenco è l'ordine nel gruppo. */
export type Slot = { c: string; g: number };
export type RaidRow = { id: string; instance: RaidInstance; startsAt: string; leaderId: string | null; note: string; slots: Slot[]; version: number };

export const groupsOf = (instance: RaidInstance) => RAID_INSTANCES[instance].size / 5;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: unknown): v is string => typeof v === "string" && UUID_RE.test(v);

/**
 * Posti validi: personaggi della gilda, una volta sola, gruppi esistenti, al massimo 5 per gruppo. Quello che non va si
 * toglie (un personaggio cancellato dal roster non blocca il raid). Senza `known` non controlla l'appartenenza.
 */
export function cleanSlots(raw: unknown, instance: RaidInstance, known?: ReadonlySet<string>): Slot[] {
  if (!Array.isArray(raw)) return [];
  const groups = groupsOf(instance);
  const seen = new Set<string>();
  const count = new Map<number, number>();
  const out: Slot[] = [];
  for (const s of raw) {
    const c = (s as Slot | null)?.c;
    const g = (s as Slot | null)?.g;
    if (!isUuid(c) || !Number.isInteger(g) || g! < 0 || g! > groups || seen.has(c) || (known && !known.has(c))) continue;
    const n = count.get(g!) ?? 0;
    if (n >= (g === 0 ? BENCH_MAX : 5)) continue;
    seen.add(c);
    count.set(g!, n + 1);
    out.push({ c, g: g! });
  }
  return out;
}

/**
 * Reset settimanale, in UTC: Americhe martedì 7:00 PST, Europa mercoledì 5:00 CET, Corea giovedì 8:00 KST, Taiwan
 * giovedì 7:00 CST (articolo Blizzard sull'apertura delle incursioni, news del 9/12/2026). Orari invernali: con l'ora
 * legale il reset di Europa e Americhe si potrebbe spostare di un'ora, da ricontrollare a marzo 2027.
 */
const RESET: Record<GuildRegion, { day: number; hour: number }> = { us: { day: 2, hour: 15 }, eu: { day: 3, hour: 4 }, kr: { day: 3, hour: 23 }, tw: { day: 3, hour: 23 } };
const WEEK = 7 * 24 * 3600 * 1000;

/** L'inizio (ms UTC) della settimana di raid in cui cade una data. */
export function raidWeek(at: string | number, region: GuildRegion): number {
  const t = typeof at === "number" ? at : Date.parse(at);
  const r = RESET[region];
  // 1/1/1970 era giovedì (giorno 4)
  const offset = (((r.day - 4 + 7) % 7) * 24 + r.hour) * 3600 * 1000;
  return Math.floor((t - offset) / WEEK) * WEEK + offset;
}
export const nextWeek = (week: number) => week + WEEK;

/** Doppi impegni: personaggio → altri raid della stessa incursione e settimana in cui è nei gruppi. Avvisa, non blocca. */
export function doubleBookings(raid: Pick<RaidRow, "id" | "instance" | "startsAt">, all: readonly RaidRow[], region: GuildRegion): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const week = raidWeek(raid.startsAt, region);
  for (const r of all) {
    if (r.id === raid.id || r.instance !== raid.instance || raidWeek(r.startsAt, region) !== week) continue;
    for (const s of r.slots) if (s.g > 0) out.set(s.c, [...(out.get(s.c) ?? []), r.id]);
  }
  return out;
}

/** Il ruolo da usare: quello scelto a mano, oppure DPS per le classi che fanno solo danni; altrimenti non si sa. */
export function effectiveRole(c: Pick<Character, "class" | "role">): GuildRole | null {
  return c.role ?? (["hunter", "mage", "rogue", "warlock"].includes(c.class) ? "dps" : null);
}

export function countRoles(chars: readonly Pick<Character, "class" | "role">[]) {
  const n = { tank: 0, healer: 0, dps: 0, unknown: 0 };
  for (const c of chars) n[effectiveRole(c) ?? "unknown"]++;
  return n;
}

/** Sposta un personaggio (g = null lo toglie). Se il gruppo è pieno e c'è `swapWith`, i due si scambiano di posto. */
export function moveCharacter(slots: readonly Slot[], c: string, g: number | null, swapWith?: string): Slot[] {
  const from = slots.find((s) => s.c === c);
  if (swapWith && swapWith !== c) {
    const i = slots.findIndex((s) => s.c === swapWith);
    if (i >= 0) {
      const target = slots[i];
      const next: Slot[] = [];
      for (const s of slots) {
        if (s.c === swapWith) next.push({ c, g: target.g });
        else if (s.c === c) next.push({ c: swapWith, g: from!.g });
        else next.push(s);
      }
      return next;
    }
  }
  if (from && from.g === g) return [...slots];
  const rest = slots.filter((s) => s.c !== c);
  if (g === null) return rest;
  if (rest.filter((s) => s.g === g).length >= (g === 0 ? BENCH_MAX : 5)) return [...slots];
  return [...rest, { c, g }];
}

export const TEAM_NAME = { min: 2, max: 40 } as const;
export const TEAM_MAX = 120;
/** Gradi di un team: dicono chi fa che cosa, non danno permessi sul sito. */
export const TEAM_RANKS = ["leader", "assist", "raider"] as const;
export type TeamRank = (typeof TEAM_RANKS)[number];
export type TeamMember = { c: string; r: TeamRank };
export type Team = { id: string; name: string; members: TeamMember[]; version: number };

/** Membri validi di un team: personaggi una volta sola, gradi conosciuti, al massimo TEAM_MAX. */
export function cleanTeam(raw: unknown): TeamMember[] {
  if (!Array.isArray(raw)) return [];
  const out = new Map<string, TeamMember>();
  for (const m of raw as (TeamMember | null)[]) {
    if (isUuid(m?.c) && TEAM_RANKS.includes(m.r) && !out.has(m.c) && out.size < TEAM_MAX) out.set(m.c, { c: m.c, r: m.r });
  }
  return [...out.values()];
}

export const SIGNUP_STATUSES = ["yes", "maybe", "no"] as const;
export type SignupStatus = (typeof SIGNUP_STATUSES)[number];
/** La risposta di un iscritto a un raid, con il personaggio che porterebbe (null = non l'ha detto). */
export type Signup = { user: string; status: SignupStatus; character: string | null };

/**
 * Parte da un team: prima la composizione automatica con i suoi personaggi, poi gli altri nei posti liberi e, finiti
 * quelli, in panchina. Chi ha risposto "no" resta fuori, chi è già messo non si sposta. `left` = chi non ci sta.
 */
export function placeTeam(input: Parameters<typeof autoCompose>[0] & { team: readonly TeamMember[]; declined: ReadonlySet<string> }): { slots: Slot[]; left: number } {
  const wanted = new Set(input.team.filter((m) => !input.declined.has(m.c)).map((m) => m.c));
  const placed = new Set(input.slots.map((s) => s.c));
  let slots = autoCompose({ ...input, characters: input.characters.filter((c) => wanted.has(c.id) || placed.has(c.id)) }).slots;
  let left = 0;
  const rank = new Map(input.team.map((m) => [m.c, TEAM_RANKS.indexOf(m.r)]));
  const rest = input.characters.filter((c) => wanted.has(c.id) && !slots.some((s) => s.c === c.id)).sort((a, b) => rank.get(a.id)! - rank.get(b.id)! || b.score - a.score);
  for (const c of rest) {
    const count = (g: number) => slots.filter((s) => s.g === g).length;
    const g = Array.from({ length: groupsOf(input.instance) }, (_, i) => i + 1).find((n) => count(n) < 5) ?? 0;
    if (g === 0 && count(0) >= BENCH_MAX) left++;
    else slots = [...slots, { c: c.id, g }];
  }
  return { slots, left };
}

export type AutoResult = { slots: Slot[]; missing: { tank: number; healer: number; dps: number }; noRole: number };

/**
 * Composizione automatica. Due passi, sempre con lo stesso risultato a parità di dati:
 * 1. chi: prima i tank, poi i guaritori, poi i DPS fino ai posti del raid. Fra i candidati vince chi somma il gear score
 *    (da 0 a 1 rispetto al migliore) e i buff per tutta l'incursione che ancora mancano; chi è già impegnato nella stessa
 *    incursione della settimana non si usa (nel gioco sarebbe bloccato fino al reset);
 * 2. dove: si scambiano i personaggi fra i gruppi finché i buff di gruppo non migliorano più (partyValue).
 * Chi è già in un gruppo resta dov'è, chi è in panchina non si tocca. Senza ruolo scelto (e classe che può fare più cose)
 * un personaggio non si usa: lo si conta e lo si dice.
 */
export function autoCompose(input: { instance: RaidInstance; characters: readonly Character[]; slots: readonly Slot[]; busy: ReadonlySet<string>; tanks: number; healers: number }): AutoResult {
  const { instance, busy } = input;
  const size = RAID_INSTANCES[instance].size;
  const groups = groupsOf(instance);
  const byId = new Map(input.characters.map((c) => [c.id, c]));
  const raider = (c: Character): Raider => ({ id: c.id, class: c.class, spec: c.spec, role: effectiveRole(c), score: c.score });

  const kept = input.slots.filter((s) => byId.has(s.c));
  const placed = new Set(kept.map((s) => s.c));
  const picked = kept.filter((s) => s.g > 0).map((s) => raider(byId.get(s.c)!));
  const pool = input.characters.filter((c) => !placed.has(c.id) && !busy.has(c.id) && c.level === 60);
  const noRole = pool.filter((c) => !effectiveRole(c)).length;
  const free = pool.filter((c) => effectiveRole(c)).map(raider);
  const top = Math.max(1, ...input.characters.map((c) => c.score));

  const fresh: Raider[] = [];
  const pick = (role: GuildRole, wanted: number) => {
    let left = Math.min(wanted - picked.filter((r) => r.role === role).length, size - picked.length);
    while (left > 0) {
      const base = raidValue(picked);
      let best: Raider | null = null;
      let bestValue = -Infinity;
      for (const r of free) {
        if (r.role !== role || picked.includes(r)) continue;
        const v = r.score / top + 0.5 * (raidValue([...picked, r]) - base);
        if (v > bestValue || (v === bestValue && best && r.id < best.id)) {
          best = r;
          bestValue = v;
        }
      }
      if (!best) break;
      picked.push(best);
      fresh.push(best);
      left--;
    }
    return Math.max(0, left);
  };
  const missingTank = pick("tank", input.tanks);
  const missingHealer = pick("healer", input.healers);
  // i posti di tank e guaritori che mancano restano vuoti: riempirli di DPS nasconderebbe il problema
  const dpsWanted = size - Math.max(input.tanks, picked.filter((r) => r.role === "tank").length) - Math.max(input.healers, picked.filter((r) => r.role === "healer").length);
  const missingDps = pick("dps", dpsWanted);

  // dove: posti liberi di ogni gruppo, riempiti a giro e poi scambiati (anche con i posti rimasti vuoti)
  const fixed: Raider[][] = Array.from({ length: groups }, () => []);
  for (const s of kept) if (s.g > 0) fixed[s.g - 1]?.push(raider(byId.get(s.c)!));
  const cells: { g: number; r: Raider | null }[] = [];
  for (let row = 0; row < 5; row++) for (let g = 0; g < groups; g++) if (fixed[g].length <= row) cells.push({ g, r: null });
  fresh.forEach((r, i) => {
    if (cells[i]) cells[i].r = r;
  });
  const valueOf = (g: number) => partyValue([...fixed[g], ...cells.filter((x) => x.g === g && x.r).map((x) => x.r!)]);
  const values = Array.from({ length: groups }, (_, g) => valueOf(g));
  for (let round = 0; round < 20; round++) {
    let improved = false;
    for (let i = 0; i < cells.length; i++) {
      for (let j = i + 1; j < cells.length; j++) {
        const a = cells[i];
        const b = cells[j];
        if (a.g === b.g || (!a.r && !b.r)) continue;
        [a.r, b.r] = [b.r, a.r];
        const va = valueOf(a.g);
        const vb = valueOf(b.g);
        if (va + vb > values[a.g] + values[b.g] + 1e-9) {
          values[a.g] = va;
          values[b.g] = vb;
          improved = true;
        } else [a.r, b.r] = [b.r, a.r];
      }
    }
    if (!improved) break;
  }
  return {
    slots: [...kept, ...cells.filter((x) => x.r).map((x) => ({ c: x.r!.id, g: x.g + 1 }))],
    missing: { tank: missingTank, healer: missingHealer, dps: missingDps },
    noRole,
  };
}

/** L'errore di PostgREST quando le tabelle dello Spazio Gilda non ci sono ancora (migrazione non applicata). */
export function raidTablesMissing(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return ["42P01", "42703", "PGRST202", "PGRST204", "PGRST205"].includes(error.code ?? "");
}

/** I giorni da mostrare per un mese (0-11): settimane intere da lunedì a domenica, nel fuso di chi guarda. */
export function monthDays(year: number, month: number): Date[] {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const weeks = Math.ceil((lead + new Date(year, month + 1, 0).getDate()) / 7);
  return Array.from({ length: weeks * 7 }, (_, i) => new Date(year, month, 1 - lead + i));
}

export const spacePath = (id: string, tab: "" | "/raids" | "/teams" | "/roster" | "/members" = "") => `/guilds/space/${id}${tab}`;
/** Il nome del raid è nella colonna `note` (dal 24/12/2026: prima era una nota); senza, vale quello dell'incursione. */
export const raidTitle = (r: Pick<RaidRow, "note" | "instance">) => r.note || RAID_INSTANCES[r.instance].name;
export const raidPath = (space: string, raid: string) => `/guilds/space/${space}/raid/${raid}`;
