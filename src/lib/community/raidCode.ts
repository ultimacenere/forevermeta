/**
 * Il codice che sito e addon si scambiano con copia e incolla (Spazio Gilda, 23/12/2026).
 *
 *   FMG1.<tipo>.<modo>.<lunghezza>.<controllo>.<corpo>
 *
 * - tipo: R = roster (addon → sito), C = composizione di un raid (sito → addon), D = debriefing (addon → sito, il testo
 *   è descritto in raidDebrief.ts);
 * - modo: d = Deflate + base64 (nel gioco C_EncodingUtil.CompressString, poi EncodeBase64), p = solo base64;
 * - lunghezza del corpo in caratteri e controllo (due somme modulo 65521, 8 cifre hex) sul corpo: un incolla tagliato a
 *   metà si riconosce e si dice, invece di importare metà gilda. È lo stesso controllo provato in gioco il 23/12/2026.
 *
 * Il testo è UTF-8, una riga per personaggio, campi separati da "|" (mai presente nei nomi):
 *
 *   R1|<data unix>|<gilda>|<chi esporta>
 *   <nome>|<classe>|<livello>|<albero 0-3>|<data unix dei dati>|<slot:id:incantamento:ilvl:qualità[:2];…>
 *
 *   =<id oggetto>|<numero dell'icona, 0 = non si sa>|<nome nella lingua di chi esporta>   (dall'addon 0.2.0, in fondo)
 *
 *   C2|<incursione>|<posti>|<data unix>|<raid leader>|<id del raid>|<nome del raid>
 *   <gruppo 1-8, 0 = panchina>|<ruolo t|h|d|->|<nome>
 *
 * Il ":2" in fondo a un oggetto dice arma a due mani. L'albero è quello con più punti (0 = non si sa).
 * Nessun import di Node: la decompressione la passa chi chiama (raidActions.ts sul server), così il codice della
 * composizione si scrive nel browser.
 */
import type { GuildClass, GuildRole } from "./guilds";

const CLASSES: readonly string[] = ["druid", "hunter", "mage", "paladin", "priest", "rogue", "shaman", "warlock", "warrior"];

/** Gli slot dell'equipaggiamento nel gioco, senza camicia (4) e tabarro (19). */
export const GEAR_SLOTS = [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const;

/** Un codice più lungo di così non viene da una gilda vera (791 membri al completo = 127.240 caratteri nella prova). */
export const CODE_MAX_CHARS = 600_000;
/** Tetto al testo decompresso: ferma i codici fatti apposta per gonfiarsi. */
export const CODE_MAX_BYTES = 3_000_000;
export const CODE_MAX_ROWS = 1500;

export type GearItem = {
  slot: number;
  id: number;
  enchant: number;
  ilvl: number;
  /** 0 grigio, 1 bianco, 2 verde, 3 blu, 4 viola, 5 arancio */
  quality: number;
  twoHand?: boolean;
  /** nome e numero dell'icona come li dà il client di chi ha esportato (addon 0.2.0 in poi) */
  name?: string;
  icon?: number;
};

export type RosterEntry = {
  name: string;
  class: GuildClass;
  level: number;
  /** albero di talenti con più punti, 1-3; 0 = non si sa */
  spec: number;
  /** ISO: a quando risalgono i dati */
  seenAt: string;
  items: GearItem[];
};

export type RosterCode = { guild: string; exporter: string; exportedAt: string; entries: RosterEntry[]; skipped: number };
export type CodeError = "empty" | "notACode" | "wrongKind" | "version" | "cut" | "damaged" | "tooBig" | "noRows";

export type CompCode = {
  id: string;
  name: string;
  instance: string;
  size: number;
  startsAt: string;
  leader: string;
  slots: { group: number; role: GuildRole | null; name: string }[];
};

export function codeChecksum(s: string): string {
  let a = 1;
  let b = 0;
  for (let i = 0; i < s.length; i++) {
    a = (a + s.charCodeAt(i)) % 65521;
    b = (b + a) % 65521;
  }
  return b.toString(16).padStart(4, "0") + a.toString(16).padStart(4, "0");
}

export type CodeKind = "R" | "C" | "D";

export function wrapCode(kind: CodeKind, mode: "d" | "p", body: string): string {
  return `FMG1.${kind}.${mode}.${body.length}.${codeChecksum(body)}.${body}`;
}

/** Apre la busta: spazi e a capo aggiunti da chat ed editor non contano. */
export function openCode(text: string, kind: CodeKind): { ok: true; mode: "d" | "p"; body: string } | { ok: false; error: CodeError } {
  const s = text.replace(/\s+/g, "");
  if (!s) return { ok: false, error: "empty" };
  if (s.length > CODE_MAX_CHARS) return { ok: false, error: "tooBig" };
  const v = /^FMG(\d+)\./.exec(s);
  if (!v) return { ok: false, error: "notACode" };
  if (v[1] !== "1") return { ok: false, error: "version" };
  const m = /^FMG1\.([A-Z])\.([a-z])\.(\d{1,7})\.([0-9a-f]{8})\.([A-Za-z0-9+/=]*)$/.exec(s);
  if (!m) return { ok: false, error: "damaged" };
  if (m[1] !== kind) return { ok: false, error: "wrongKind" };
  if (m[2] !== "d" && m[2] !== "p") return { ok: false, error: "version" };
  const len = Number(m[3]);
  if (m[5].length < len) return { ok: false, error: "cut" };
  if (m[5].length !== len || codeChecksum(m[5]) !== m[4]) return { ok: false, error: "damaged" };
  return { ok: true, mode: m[2], body: m[5] };
}

const NAME_BAD = /[|;\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/;

/** Un nome del gioco: nome e cognome, anche con lettere accentate; null se non lo è. */
export function cleanCharacterName(raw: string): string | null {
  const s = raw.normalize("NFC").trim().replace(/ {2,}/g, " ");
  return s.length >= 2 && s.length <= 48 && !NAME_BAD.test(s) ? s : null;
}

/** La chiave con cui due esportazioni riconoscono lo stesso personaggio. */
export const characterKey = (name: string) => name.normalize("NFC").toLowerCase();

function int(raw: string | undefined, min: number, max: number): number | null {
  if (raw === undefined || !/^\d{1,12}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= min && n <= max ? n : null;
}

/** Una data del client: mai nel futuro (un orologio avanti vincerebbe per sempre sui dati veri). */
function seen(raw: string | undefined, now: number): string {
  const n = int(raw, 1_700_000_000, 9_999_999_999);
  return new Date(n === null ? now : Math.min(n * 1000, now)).toISOString();
}

export function parseItems(raw: string): GearItem[] {
  const bySlot = new Map<number, GearItem>();
  for (const part of raw.split(";")) {
    if (!part) continue;
    const f = part.split(":");
    const slot = int(f[0], 1, 18);
    const id = int(f[1], 1, 9_999_999);
    const ilvl = int(f[3], 0, 999);
    if (slot === null || slot === 4 || id === null || ilvl === null) continue;
    bySlot.set(slot, { slot, id, enchant: int(f[2] || "0", 0, 9_999_999) ?? 0, ilvl, quality: int(f[4], 0, 5) ?? 1, ...(f[5] === "2" ? { twoHand: true } : {}) });
  }
  return [...bySlot.values()].sort((a, b) => a.slot - b.slot);
}

/** Il nome di un oggetto: una riga di testo breve, o niente. */
function itemName(raw: string | undefined): string | undefined {
  const s = (raw ?? "").normalize("NFC").trim();
  return s && s.length <= 80 && !/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/.test(s) ? s : undefined;
}

/** Il testo di un codice roster. Le righe illeggibili si contano e si saltano; di un nome doppio resta il dato più recente. */
export function parseRosterText(text: string, now: number = Date.now()): { ok: true; roster: RosterCode } | { ok: false; error: CodeError } {
  const lines = text.split(/\r?\n/);
  const head = lines[0].split("|");
  if (head[0] !== "R1") return { ok: false, error: /^R\d+$/.test(head[0]) ? "version" : "damaged" };
  const byKey = new Map<string, RosterEntry>();
  const dict = new Map<number, Pick<GearItem, "name" | "icon">>();
  let skipped = 0;
  for (const line of lines.slice(1)) {
    if (!line) continue;
    if (line.startsWith("=")) {
      const [id, icon, name] = line.slice(1).split("|");
      const n = int(id, 1, 9_999_999);
      const pic = int(icon, 1, 999_999_999);
      const label = itemName(name);
      if (n !== null) dict.set(n, { ...(label ? { name: label } : {}), ...(pic ? { icon: pic } : {}) });
      continue;
    }
    const f = line.split("|");
    const name = cleanCharacterName(f[0]);
    const cls = f[1];
    const level = int(f[2], 1, 60);
    if (!name || !CLASSES.includes(cls) || level === null) {
      skipped++;
      continue;
    }
    const entry: RosterEntry = { name, class: cls as GuildClass, level, spec: int(f[3], 0, 3) ?? 0, seenAt: seen(f[4], now), items: parseItems(f[5] ?? "") };
    const old = byKey.get(characterKey(name));
    if (!old || old.seenAt < entry.seenAt) byKey.set(characterKey(name), entry);
    if (byKey.size > CODE_MAX_ROWS) return { ok: false, error: "tooBig" };
  }
  if (!byKey.size) return { ok: false, error: "noRows" };
  if (dict.size) for (const e of byKey.values()) e.items = e.items.map((i) => ({ ...i, ...dict.get(i.id) }));
  return { ok: true, roster: { guild: cleanCharacterName(head[2] ?? "") ?? "", exporter: cleanCharacterName(head[3] ?? "") ?? "", exportedAt: seen(head[1], now), entries: [...byKey.values()], skipped } };
}

/** Il testo dentro un codice. `inflate` decomprime (sul server zlib) e lancia se i byte non sono Deflate o sono troppi. */
export function codeText(code: string, kind: CodeKind, inflate: (bytes: Uint8Array) => Uint8Array): { ok: true; text: string } | { ok: false; error: CodeError } {
  const opened = openCode(code, kind);
  if (!opened.ok) return opened;
  try {
    const bytes = b64ToBytes(opened.body);
    return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(opened.mode === "d" ? inflate(bytes) : bytes) };
  } catch {
    return { ok: false, error: "damaged" };
  }
}

const b64ToBytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

/** Legge un codice roster. */
export function decodeRoster(code: string, inflate: (bytes: Uint8Array) => Uint8Array, now?: number): { ok: true; roster: RosterCode } | { ok: false; error: CodeError } {
  const r = codeText(code, "R", inflate);
  return r.ok ? parseRosterText(r.text, now) : r;
}

const unix = (iso: string) => Math.floor(Date.parse(iso) / 1000);
const field = (s: string) => s.replace(/[|\r\n]/g, " ").trim();
const ROLE_LETTER: Record<GuildRole, string> = { tank: "t", healer: "h", dps: "d" };

/**
 * La composizione da incollare nell'addon: non compressa (40 righe), così l'addon la legge con il solo base64. C2 dal
 * 24/12/2026 (addon 0.4.0): id e nome del raid, così un raid spostato di giorno resta lo stesso; prima C1.
 */
export function encodeComp(c: CompCode): string {
  const lines = [`C2|${field(c.instance)}|${c.size}|${unix(c.startsAt)}|${field(c.leader)}|${field(c.id)}|${field(c.name)}`, ...c.slots.map((s) => `${s.group}|${s.role ? ROLE_LETTER[s.role] : "-"}|${field(s.name)}`)];
  let bin = "";
  for (const b of new TextEncoder().encode(lines.join("\n"))) bin += String.fromCharCode(b);
  return wrapCode("C", "p", btoa(bin));
}
