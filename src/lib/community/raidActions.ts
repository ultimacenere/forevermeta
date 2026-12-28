"use server";

import { inflateRawSync, inflateSync } from "node:zlib";
import { currentUser } from "@/lib/supabase/server";
import { GUILD_REGIONS, GUILD_ROLES, cleanLine, pickMany } from "./guilds";
import { CODE_MAX_BYTES, CODE_MAX_CHARS, characterKey, decodeRoster, type CodeError, type GearItem } from "./raidCode";
import { DEBRIEF_MAX, decodeDebrief, type Debrief } from "./raidDebrief";
import { RAID_NOTE_MAX, SIGNUP_STATUSES, SPACE_NAME, SPACE_ROLES, TEAM_NAME, cleanSlots, cleanTeam, isInstance, isUuid, raidTablesMissing, type Slot, type TeamMember } from "./raids";

/**
 * Server Action dello Spazio Gilda (23/12/2026). Qui si controllano forma e lunghezze; CHI può scrivere lo decidono RLS e
 * i trigger (schema.sql, "SPAZIO GILDA"): un update respinto da RLS non dà errore, non tocca righe, e si legge così.
 */
export type RaidError = "disabled" | "notLoggedIn" | "invalid" | "forbidden" | "unavailable" | "limit" | "conflict" | "badInvite" | "raidStarted" | "characterTaken" | "db" | `code_${CodeError}`;
export type RaidResult<T = object> = ({ ok: true } & T) | { ok: false; error: RaidError };

const fail = (error: RaidError): { ok: false; error: RaidError } => ({ ok: false, error });

async function session() {
  const { supabase, user } = await currentUser();
  if (!supabase) return { error: fail("disabled") } as const;
  if (!user) return { error: fail("notLoggedIn") } as const;
  return { db: supabase } as const;
}

function dbError(error: { code?: string; message: string }) {
  if (raidTablesMissing(error)) return fail("unavailable");
  if (error.message.includes("guild space limit")) return fail("limit");
  if (error.message.includes("raid started")) return fail("raidStarted");
  if (error.code === "23505" && error.message.includes("guild_raid_signups")) return fail("characterTaken");
  if (error.code === "42501") return fail("forbidden");
  if (error.code === "23514" || error.code === "22P02") return fail("invalid");
  console.error("[spazio gilda]", error.code, error.message);
  return fail("db");
}

/** Esito di un update o delete con `select("id")`: nessuna riga = RLS l'ha respinto (o la riga non c'è più). */
function touched(r: { data: unknown[] | null; error: { code?: string; message: string } | null }): RaidResult {
  if (r.error) return dbError(r.error);
  return r.data?.length ? { ok: true } : fail("forbidden");
}

export async function createSpace(name: string, region: string): Promise<RaidResult<{ id: string }>> {
  const s = await session();
  if (s.error) return s.error;
  const clean = cleanLine(name, SPACE_NAME.max);
  const [r] = pickMany([region], GUILD_REGIONS);
  if (clean.length < SPACE_NAME.min || !r) return fail("invalid");
  const { data, error } = await s.db.rpc("create_guild_space", { p_name: clean, p_region: r });
  if (error) return dbError(error);
  return { ok: true, id: data };
}

export async function deleteSpace(id: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id)) return fail("invalid");
  return touched(await s.db.from("guild_spaces").delete().eq("id", id).select("id"));
}

export async function joinSpace(token: string): Promise<RaidResult<{ id: string }>> {
  const s = await session();
  if (s.error) return s.error;
  if (typeof token !== "string" || !/^[0-9a-f]{32}$/.test(token)) return fail("badInvite");
  const { data, error } = await s.db.rpc("join_guild_space", { p_token: token });
  if (error) return dbError(error);
  return data ? { ok: true, id: data } : fail("badInvite");
}

export async function resetInvite(space: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(space)) return fail("invalid");
  const { error } = await s.db.rpc("reset_guild_invite", { p_space: space });
  return error ? dbError(error) : { ok: true };
}

export async function setMemberRole(space: string, user: string, role: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  const [r] = pickMany([role], SPACE_ROLES);
  if (!isUuid(space) || !isUuid(user) || !r) return fail("invalid");
  return touched(await s.db.from("guild_space_members").update({ role: r }).eq("space_id", space).eq("user_id", user).select("user_id"));
}

/** Toglie un membro; con il proprio id, si esce dallo spazio. */
export async function removeMember(space: string, user: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(space) || !isUuid(user)) return fail("invalid");
  // senza select: chi esce da solo non può più rileggere la riga che ha tolto
  const { error, count } = await s.db.from("guild_space_members").delete({ count: "exact" }).eq("space_id", space).eq("user_id", user);
  if (error) return dbError(error);
  return count ? { ok: true } : fail("forbidden");
}

/** Deflate come lo scrive il gioco (grezzo); zlib con intestazione per sicurezza. Oltre il tetto zlib lancia. */
function inflate(bytes: Uint8Array): Uint8Array {
  const opts = { maxOutputLength: CODE_MAX_BYTES };
  try {
    return inflateRawSync(bytes, opts);
  } catch {
    return inflateSync(bytes, opts);
  }
}

/** Il database accetta 4000 byte di oggetti per personaggio: con nomi lunghissimi si tengono gli oggetti, non i nomi. */
const fitItems = (items: GearItem[]) => (Buffer.byteLength(JSON.stringify(items)) > 3500 ? items.map((i) => ({ ...i, name: undefined })) : items);

export async function importRoster(space: string, code: string): Promise<RaidResult<{ total: number; changed: number; skipped: number; guild: string }>> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(space) || typeof code !== "string") return fail("invalid");
  if (code.length > CODE_MAX_CHARS * 1.2) return fail("code_tooBig");
  const r = decodeRoster(code, inflate);
  if (!r.ok) return fail(`code_${r.error}`);
  const rows = r.roster.entries.map((e) => ({ name: e.name, name_key: characterKey(e.name), class: e.class, level: e.level, spec: e.spec, items: fitItems(e.items), seen_at: e.seenAt }));
  const { data, error } = await s.db.rpc("import_guild_characters", { p_space: space, p_rows: rows });
  if (error) return dbError(error);
  return { ok: true, total: rows.length, changed: data, skipped: r.roster.skipped, guild: r.roster.guild };
}

export async function setCharacter(id: string, patch: { role?: string | null; spec?: number }): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id)) return fail("invalid");
  const clean: { role?: string | null; spec?: number } = {};
  if (patch.role !== undefined) clean.role = patch.role === null ? null : (pickMany([patch.role], GUILD_ROLES)[0] ?? null);
  if (patch.spec !== undefined) {
    if (![0, 1, 2, 3].includes(patch.spec)) return fail("invalid");
    clean.spec = patch.spec;
  }
  if (!Object.keys(clean).length) return fail("invalid");
  return touched(await s.db.from("guild_characters").update(clean).eq("id", id).select("id"));
}

export async function removeCharacter(id: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id)) return fail("invalid");
  return touched(await s.db.from("guild_characters").delete().eq("id", id).select("id"));
}

export async function createTeam(space: string, name: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  const clean = cleanLine(name, TEAM_NAME.max);
  if (!isUuid(space) || clean.length < TEAM_NAME.min) return fail("invalid");
  const { error } = await s.db.from("guild_teams").insert({ space_id: space, name: clean });
  return error ? dbError(error) : { ok: true };
}

/** Nome e membri, solo se nessuno ha salvato il team dopo che lo si è letto (`version`). */
export async function saveTeam(id: string, version: number, name: string, members: TeamMember[]): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  const clean = cleanLine(name, TEAM_NAME.max);
  if (!isUuid(id) || !Number.isInteger(version) || clean.length < TEAM_NAME.min) return fail("invalid");
  const { data, error } = await s.db.from("guild_teams").update({ name: clean, members: cleanTeam(members) }).eq("id", id).eq("version", version).select("id");
  if (error) return dbError(error);
  if (data?.length) return { ok: true };
  const now = await s.db.from("guild_teams").select("version").eq("id", id).maybeSingle();
  return fail(now.data && now.data.version !== version ? "conflict" : "forbidden");
}

export async function deleteTeam(id: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id)) return fail("invalid");
  return touched(await s.db.from("guild_teams").delete().eq("id", id).select("id"));
}

/** La mia risposta a un raid, con il personaggio che porterei (null = non lo dico). */
export async function answerRaid(raid: string, status: string, character: string | null): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  const [answer] = pickMany([status], SIGNUP_STATUSES);
  if (!isUuid(raid) || !answer || (character !== null && !isUuid(character))) return fail("invalid");
  const { error } = await s.db.rpc("answer_guild_raid", { p_raid: raid, p_status: answer, p_character: character });
  return error ? dbError(error) : { ok: true };
}

/** Toglie una risposta: la propria, o quella di chiunque per chi può modificare il raid. */
export async function removeSignup(raid: string, user: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(raid) || !isUuid(user)) return fail("invalid");
  return touched(await s.db.from("guild_raid_signups").delete().eq("raid_id", raid).eq("user_id", user).select("user_id"));
}

export type RaidInput = { instance: string; startsAt: string; leaderId: string | null; note: string };

function checkRaid(input: RaidInput) {
  const t = Date.parse(input.startsAt);
  // da due anni fa a due anni avanti: fuori da qui è un errore di battitura
  if (!Number.isFinite(t) || Math.abs(t - Date.now()) > 730 * 24 * 3600 * 1000) return null;
  if (input.leaderId !== null && !isUuid(input.leaderId)) return null;
  return { starts_at: new Date(t).toISOString(), leader_id: input.leaderId, note: cleanLine(input.note, RAID_NOTE_MAX) };
}

export async function createRaid(space: string, input: RaidInput): Promise<RaidResult<{ id: string }>> {
  const s = await session();
  if (s.error) return s.error;
  const row = checkRaid(input);
  if (!isUuid(space) || !row || !isInstance(input.instance)) return fail("invalid");
  const { data, error } = await s.db
    .from("guild_raids")
    .insert({ ...row, space_id: space, instance: input.instance })
    .select("id")
    .single();
  if (error) return dbError(error);
  return { ok: true, id: data.id };
}

/** Giorno, ora, nome e raid leader (l'incursione non si cambia: i posti sono diversi). */
export async function updateRaid(id: string, input: Omit<RaidInput, "instance">): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  const row = checkRaid({ ...input, instance: "" });
  if (!isUuid(id) || !row) return fail("invalid");
  return touched(await s.db.from("guild_raids").update(row).eq("id", id).select("id"));
}

export async function deleteRaid(id: string): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id)) return fail("invalid");
  return touched(await s.db.from("guild_raids").delete().eq("id", id).select("id"));
}

/** Il debriefing incollato dall'addon; codice vuoto = si toglie. Sostituisce quello che c'era. */
export async function saveDebrief(id: string, code: string | null): Promise<RaidResult> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id) || (code !== null && typeof code !== "string")) return fail("invalid");
  let debrief: Debrief | null = null;
  if (code !== null) {
    if (code.length > CODE_MAX_CHARS * 1.2) return fail("code_tooBig");
    const r = decodeDebrief(code, inflate);
    if (!r.ok) return fail(`code_${r.error}`);
    if (Buffer.byteLength(JSON.stringify(r.debrief)) > DEBRIEF_MAX.bytes) return fail("code_tooBig");
    debrief = r.debrief;
  }
  return touched(await s.db.from("guild_raids").update({ debrief }).eq("id", id).select("id"));
}

/** Salva la composizione solo se nessuno l'ha cambiata dopo che la si è letta (`version`). */
export async function saveSlots(id: string, version: number, slots: Slot[]): Promise<RaidResult<{ version: number }>> {
  const s = await session();
  if (s.error) return s.error;
  if (!isUuid(id) || !Number.isInteger(version)) return fail("invalid");
  const raid = await s.db.from("guild_raids").select("instance, version").eq("id", id).maybeSingle();
  if (raid.error) return dbError(raid.error);
  if (!raid.data || !isInstance(raid.data.instance)) return fail("forbidden");
  if (raid.data.version !== version) return fail("conflict");
  const { data, error } = await s.db.from("guild_raids").update({ slots: cleanSlots(slots, raid.data.instance) }).eq("id", id).eq("version", version).select("version");
  if (error) return dbError(error);
  if (data?.length) return { ok: true, version: data[0].version };
  const again = await s.db.from("guild_raids").select("version").eq("id", id).maybeSingle();
  return fail(again.data && again.data.version !== version ? "conflict" : "forbidden");
}
