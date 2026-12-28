import type { Db } from "@/lib/supabase/public";
import { currentUser } from "@/lib/supabase/server";
import type { GuildClass, GuildRegion, GuildRole } from "./guilds";
import { gearScore } from "./gearScore";
import type { GearItem } from "./raidCode";
import { cleanDebrief, type Debrief } from "./raidDebrief";
import { SIGNUP_STATUSES, cleanSlots, cleanTeam, isInstance, isUuid, nextWeek, raidTablesMissing, raidWeek, type Character, type RaidInstance, type RaidRow, type Signup, type SignupStatus, type SpaceRole, type Team } from "./raids";

/**
 * Letture dello Spazio Gilda (23/12/2026), sempre con la sessione di chi guarda: che cosa vede lo decide RLS. Finché la
 * migrazione non è applicata le tabelle non ci sono e la pagina dice "non ancora attivo"; ogni altro errore si lancia.
 */
type Err = { code?: string; message: string } | null;

function check(what: string, error: Err) {
  if (error) throw new Error(`[spazio gilda] ${what}: ${error.message}`);
}

export type Member = { id: string; name: string; role: SpaceRole };
export type Space = { id: string; name: string; region: GuildRegion; owner: string; role: SpaceRole; userId: string; members: Member[] };
export type SpaceAccess = { status: "disabled" | "login" | "unavailable" | "none" } | { status: "ok"; db: Db; space: Space };

/** I miei spazi, con il ruolo. */
export async function listMySpaces(db: Db, userId: string): Promise<{ spaces: { id: string; name: string; region: GuildRegion; role: SpaceRole }[]; unavailable: boolean }> {
  const mine = await db.from("guild_space_members").select("space_id, role").eq("user_id", userId);
  if (raidTablesMissing(mine.error)) return { spaces: [], unavailable: true };
  check("miei spazi", mine.error);
  const roles = new Map((mine.data ?? []).map((m) => [m.space_id, m.role as SpaceRole]));
  if (!roles.size) return { spaces: [], unavailable: false };
  const { data, error } = await db.from("guild_spaces").select("id, name, region").in("id", [...roles.keys()]).order("name");
  check("spazi", error);
  return { spaces: (data ?? []).map((s) => ({ id: s.id, name: s.name, region: s.region as GuildRegion, role: roles.get(s.id)! })), unavailable: false };
}

/** Lo spazio con i membri, se chi guarda ne fa parte ("none" anche se non esiste: non si dice quale dei due). */
export async function openSpace(id: string): Promise<SpaceAccess> {
  const { supabase: db, user } = await currentUser();
  if (!db) return { status: "disabled" };
  if (!user) return { status: "login" };
  if (!isUuid(id)) return { status: "none" };
  const [s, m] = await Promise.all([db.from("guild_spaces").select("id, name, region, owner").eq("id", id).maybeSingle(), db.from("guild_space_members").select("user_id, role").eq("space_id", id).order("created_at").limit(1000)]);
  if (raidTablesMissing(s.error)) return { status: "unavailable" };
  check("spazio", s.error);
  check("membri", m.error);
  const role = m.data?.find((x) => x.user_id === user.id)?.role as SpaceRole | undefined;
  if (!s.data || !role) return { status: "none" };
  const names = new Map<string, string>();
  const ids = (m.data ?? []).map((x) => x.user_id);
  for (let i = 0; i < ids.length; i += 150) {
    const p = await db.from("profiles").select("id, display_name, username").in("id", ids.slice(i, i + 150));
    check("profili", p.error);
    for (const x of p.data ?? []) names.set(x.id, x.display_name || x.username || "?");
  }
  const members = (m.data ?? []).map((x) => ({ id: x.user_id, name: names.get(x.user_id) ?? "?", role: x.role as SpaceRole }));
  return { status: "ok", db, space: { id: s.data.id, name: s.data.name, region: s.data.region as GuildRegion, owner: s.data.owner, role, userId: user.id, members } };
}

/** Il roster, dal gear score più alto. Supabase restituisce al massimo 1000 righe per volta. */
export async function listCharacters(db: Db, space: string): Promise<Character[]> {
  const out: Character[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from("guild_characters").select("id, name, class, level, spec, role, items, seen_at").eq("space_id", space).order("id").range(from, from + 999);
    check("roster", error);
    for (const c of data ?? []) {
      const items = (Array.isArray(c.items) ? c.items : []) as GearItem[];
      out.push({ id: c.id, name: c.name, class: c.class as GuildClass, level: c.level, spec: c.spec, role: c.role as GuildRole | null, items, score: gearScore(items), seenAt: c.seen_at });
    }
    if ((data ?? []).length < 1000) break;
  }
  return out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

const RAID_SELECT = "id, instance, starts_at, leader_id, note, slots, version";
type RawRaid = { id: string; instance: string; starts_at: string; leader_id: string | null; note: string; slots: unknown; version: number };

const toRaid = (r: RawRaid): RaidRow[] =>
  isInstance(r.instance) ? [{ id: r.id, instance: r.instance as RaidInstance, startsAt: r.starts_at, leaderId: r.leader_id, note: r.note, slots: cleanSlots(r.slots, r.instance), version: r.version }] : [];

/** I raid da `days` giorni prima di questa settimana in poi, in ordine di data. */
export async function listRaids(db: Db, space: string, region: GuildRegion, now: number = Date.now(), days = 14): Promise<RaidRow[]> {
  const from = raidWeek(now, region) - days * 24 * 3600 * 1000;
  const { data, error } = await db.from("guild_raids").select(RAID_SELECT).eq("space_id", space).gte("starts_at", new Date(from).toISOString()).order("starts_at").limit(300);
  check("raid", error);
  return (data ?? []).flatMap(toRaid);
}

/** Un raid con gli altri della stessa settimana (per i doppi impegni). */
export async function getRaid(db: Db, space: string, id: string, region: GuildRegion): Promise<{ raid: RaidRow; week: RaidRow[] } | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await db.from("guild_raids").select(RAID_SELECT).eq("id", id).eq("space_id", space).maybeSingle();
  check("raid", error);
  const raid = data ? toRaid(data)[0] : undefined;
  if (!raid) return null;
  const week = raidWeek(raid.startsAt, region);
  const others = await db.from("guild_raids").select(RAID_SELECT).eq("space_id", space).gte("starts_at", new Date(week).toISOString()).lt("starts_at", new Date(nextWeek(week)).toISOString()).order("starts_at").limit(300);
  check("settimana", others.error);
  return { raid, week: (others.data ?? []).flatMap(toRaid) };
}

/** Il debriefing di un raid. Finché la colonna non c'è (migrazione del 24/12/2026) la pagina ne fa a meno. */
export async function getDebrief(db: Db, raid: string): Promise<{ active: boolean; debrief: Debrief | null }> {
  const { data, error } = await db.from("guild_raids").select("debrief").eq("id", raid).maybeSingle();
  if (error?.code === "42703") return { active: false, debrief: null };
  check("debriefing", error);
  return { active: true, debrief: cleanDebrief(data?.debrief) };
}

/** I team dello spazio in ordine di nome; null finché la migrazione del 28/12/2026 non è applicata. */
export async function listTeams(db: Db, space: string): Promise<Team[] | null> {
  const { data, error } = await db.from("guild_teams").select("id, name, members, version").eq("space_id", space).order("name");
  if (raidTablesMissing(error)) return null;
  check("team", error);
  return (data ?? []).map((t) => ({ id: t.id, name: t.name, members: cleanTeam(t.members), version: t.version }));
}

/** Le risposte ai raid dati, per raid, solo di chi è ancora nello spazio; null finché la migrazione non è applicata. */
export async function listSignups(db: Db, space: Space, raids: readonly string[]): Promise<Map<string, Signup[]> | null> {
  const out = new Map<string, Signup[]>();
  const here = new Set(space.members.map((m) => m.id));
  for (let i = 0; i < raids.length; i += 50) {
    const ids = raids.slice(i, i + 50);
    // PostgREST dà al massimo 1000 righe per volta
    for (let from = 0; ; from += 1000) {
      const { data, error } = await db.from("guild_raid_signups").select("raid_id, user_id, status, character_id").in("raid_id", ids).order("raid_id").order("user_id").range(from, from + 999);
      if (raidTablesMissing(error)) return null;
      check("iscrizioni", error);
      for (const s of data ?? []) {
        if (!here.has(s.user_id) || !SIGNUP_STATUSES.includes(s.status as SignupStatus)) continue;
        out.set(s.raid_id, [...(out.get(s.raid_id) ?? []), { user: s.user_id, status: s.status as SignupStatus, character: s.character_id }]);
      }
      if ((data ?? []).length < 1000) break;
    }
  }
  return out;
}

/** I personaggi delle mie ultime risposte, dal più recente: il primo che sta in questo roster si propone già scritto. */
export async function myLastCharacters(db: Db, userId: string): Promise<string[]> {
  const { data, error } = await db.from("guild_raid_signups").select("character_id").eq("user_id", userId).order("updated_at", { ascending: false }).limit(20);
  if (raidTablesMissing(error)) return [];
  check("mie iscrizioni", error);
  return (data ?? []).flatMap((s) => (s.character_id ? [s.character_id] : []));
}

/** Il codice d'invito (solo gli officer lo ricevono). */
export async function getInvite(db: Db, space: string): Promise<string | null> {
  const { data, error } = await db.from("guild_space_invites").select("token").eq("space_id", space).maybeSingle();
  check("invito", error);
  return data?.token ?? null;
}
