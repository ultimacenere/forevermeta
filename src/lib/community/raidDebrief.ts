/**
 * Il debriefing di un raid (24/12/2026): danni, cure e il resto di ogni partecipante, letti dall'addon a fine
 * combattimento dal contatore del gioco (Debrief.lua) e incollati sulla pagina del raid. Testo del codice "D":
 *
 *   D1|<data unix>|<luogo>|<chi esporta>
 *   =<nome>|<classe>                                       una riga per persona, numerate da 1
 *   +<a|k|w>|<secondi>|<data unix>|<nome>                  apre un blocco: a tutta la serata, k boss ucciso, w non riuscito
 *   <persona>:<secondi>:<danni>:<cure>:<subiti>:<interruzioni>:<dissolvi>:<morti>
 *
 * Nel database va lo stesso contenuto in JSON (guild_raids.debrief), riletto con cleanDebrief: chi scrive potrebbe non
 * essere passato dal sito.
 */
import type { GuildClass } from "./guilds";
import { cleanCharacterName, codeText, type CodeError } from "./raidCode";

export const DEBRIEF_MAX = { people: 80, fights: 31, bytes: 150_000 } as const;
const CLASSES: readonly string[] = ["druid", "hunter", "mage", "paladin", "priest", "rogue", "shaman", "warlock", "warrior"];

/** persona (posizione in `people`), secondi in combattimento, danni, cure, subiti, interruzioni, dissolvi, morti */
export type DebriefRow = [number, number, number, number, number, number, number, number];
export type DebriefFight = { kind: "a" | "k" | "w"; sec: number; at: string; name: string; rows: DebriefRow[] };
export type Debrief = { zone: string; by: string; from: string; people: { name: string; class: GuildClass }[]; fights: DebriefFight[] };

const num = (v: unknown, max: number): number | null => {
  const n = typeof v === "number" ? v : typeof v === "string" && /^\d{1,13}$/.test(v) ? Number(v) : NaN;
  return Number.isInteger(n) && n >= 0 && n <= max ? n : null;
};
const label = (v: unknown) =>
  typeof v === "string"
    ? v
        .normalize("NFC")
        .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>|]/g, " ")
        .trim()
        .slice(0, 60)
    : "";
const LIMITS = [86_400, 1e12, 1e12, 1e12, 100_000, 100_000, 10_000];

function cleanRow(raw: readonly unknown[], people: number): DebriefRow | null {
  if (raw.length !== 8) return null;
  const who = num(raw[0], people - 1);
  const rest = raw.slice(1).map((v, i) => num(v, LIMITS[i]));
  return who === null || rest.includes(null) ? null : ([who, ...rest] as DebriefRow);
}

/** Un debriefing valido o null: tutta la serata per prima, almeno una persona, nessuno due volte nello stesso blocco. */
export function cleanDebrief(raw: unknown): Debrief | null {
  const d = raw as Partial<Debrief> | null;
  if (!d || typeof d !== "object" || !Array.isArray(d.people) || !Array.isArray(d.fights)) return null;
  if (!d.people.length || d.people.length > DEBRIEF_MAX.people || !d.fights.length || d.fights.length > DEBRIEF_MAX.fights) return null;
  const from = Date.parse(String(d.from));
  if (!Number.isFinite(from)) return null;
  const people: Debrief["people"] = [];
  for (const p of d.people) {
    const name = typeof p?.name === "string" ? cleanCharacterName(p.name) : null;
    if (!name || !CLASSES.includes(p.class)) return null;
    people.push({ name, class: p.class });
  }
  const fights: DebriefFight[] = [];
  for (const [i, f] of d.fights.entries()) {
    const sec = num(f?.sec, 86_400);
    const at = Date.parse(String(f?.at));
    if (!f || !["a", "k", "w"].includes(f.kind) || (f.kind === "a") !== (i === 0) || sec === null || !Number.isFinite(at) || !Array.isArray(f.rows)) return null;
    const rows = f.rows.map((r) => (Array.isArray(r) ? cleanRow(r, people.length) : null));
    if (rows.some((r) => !r) || new Set(rows.map((r) => r![0])).size !== rows.length) return null;
    fights.push({ kind: f.kind, sec, at: new Date(at).toISOString(), name: label(f.name), rows: rows as DebriefRow[] });
  }
  return { zone: label(d.zone), by: label(d.by), from: new Date(from).toISOString(), people, fights };
}

export function parseDebriefText(text: string): { ok: true; debrief: Debrief } | { ok: false; error: CodeError } {
  const lines = text.split(/\r?\n/);
  const head = lines[0].split("|");
  if (head[0] !== "D1") return { ok: false, error: /^D\d+$/.test(head[0]) ? "version" : "damaged" };
  const iso = (v: string | undefined) => {
    const n = num(v, 9_999_999_999);
    return n === null ? "" : new Date(n * 1000).toISOString();
  };
  const people: unknown[] = [];
  const fights: { kind: string; sec: string; at: string; name: string; rows: unknown[] }[] = [];
  for (const line of lines.slice(1)) {
    if (!line) continue;
    const f = line.slice(1).split("|");
    if (line[0] === "=") people.push({ name: f[0], class: f[1] });
    else if (line[0] === "+") fights.push({ kind: f[0], sec: f[1], at: iso(f[2]), name: f[3] ?? "", rows: [] });
    else {
      const cells = line.split(":");
      fights.at(-1)?.rows.push([Number(cells[0]) - 1, ...cells.slice(1)]);
    }
  }
  if (!people.length) return { ok: false, error: "noRows" };
  const debrief = cleanDebrief({ zone: head[2], by: head[3], from: iso(head[1]), people, fights });
  return debrief ? { ok: true, debrief } : { ok: false, error: "damaged" };
}

export function decodeDebrief(code: string, inflate: (bytes: Uint8Array) => Uint8Array): { ok: true; debrief: Debrief } | { ok: false; error: CodeError } {
  const r = codeText(code, "D", inflate);
  return r.ok ? parseDebriefText(r.text) : r;
}

/** Le colonne della tabella, con il valore di una riga. DPS e HPS sui secondi dei combattimenti in cui la persona c'era. */
export const DEBRIEF_COLUMNS = {
  damage: (r: DebriefRow) => r[2],
  dps: (r: DebriefRow) => (r[1] ? r[2] / r[1] : 0),
  healing: (r: DebriefRow) => r[3],
  hps: (r: DebriefRow) => (r[1] ? r[3] / r[1] : 0),
  taken: (r: DebriefRow) => r[4],
  interrupts: (r: DebriefRow) => r[5],
  dispels: (r: DebriefRow) => r[6],
  deaths: (r: DebriefRow) => r[7],
} as const;
export type DebriefColumn = keyof typeof DEBRIEF_COLUMNS;
