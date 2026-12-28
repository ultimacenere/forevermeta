// Spazio Gilda (23/12/2026): codice sito ↔ addon, gear score, buff, settimana, composizione automatica. `npm test`.
import * as nodeModule from "node:module";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { describe, test } from "node:test";
import assert from "node:assert/strict";

type Resolved = { url: string; format?: string | null; shortCircuit?: boolean };
type ResolveHook = (specifier: string, context: object, next: (specifier: string, context?: object) => Resolved) => Resolved;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };
registerHooks({
  resolve(specifier, context, next) {
    if (/^\.\.?\//.test(specifier) && !/\.(?:[cm]?[jt]sx?|json)$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        // non è un modulo .ts
      }
    }
    return next(specifier, context);
  },
});

const { codeChecksum, decodeRoster, encodeComp, openCode, parseItems, wrapCode } = await import("./raidCode");
const { gearScore } = await import("./gearScore");
const { RAID_BUFFS, brings, coverage, partyValue } = await import("./raidBuffs");
const { autoCompose, cleanTeam, placeTeam, cleanSlots, doubleBookings, monthDays, moveCharacter, raidTitle, raidWeek } = await import("./raids");
const { DEBRIEF_COLUMNS, cleanDebrief, decodeDebrief, parseDebriefText } = await import("./raidDebrief");
type Character = import("./raids").Character;
type Slot = import("./raids").Slot;

const NOW = Date.parse("2026-12-23T12:00:00Z");
const inflate = (b: Uint8Array) => new Uint8Array(inflateRawSync(b));
const pack = (text: string) => wrapCode("R", "d", deflateRawSync(Buffer.from(text, "utf8")).toString("base64"));
const at = NOW / 1000 - 3600;
const TEXT = [`R1|${at}|Crocevia|Uno Prova`, `Uno Prova|warrior|60|3|${at}|1:100:0:60:3;16:200:1900:65:4:2`, `Élan Åström|priest|58|0|${at}|`].join("\n");

describe("codice", () => {
  test("il controllo è quello dell'addon (Adler-32)", () => assert.equal(codeChecksum("Wikipedia"), "11e60398"));

  test("roster compresso: nomi accentati, arma a due mani, oggetti vuoti", () => {
    const r = decodeRoster(pack(TEXT), inflate, NOW);
    assert.ok(r.ok);
    assert.equal(r.roster.guild, "Crocevia");
    assert.deepEqual(r.roster.entries.map((e) => e.name), ["Uno Prova", "Élan Åström"]);
    assert.deepEqual(r.roster.entries[0].items[1], { slot: 16, id: 200, enchant: 1900, ilvl: 65, quality: 4, twoHand: true });
    assert.equal(r.roster.entries[1].items.length, 0);
  });

  test("a capo e spazi aggiunti dall'incolla non contano; tagliato, rovinato, sbagliato si distinguono", () => {
    const code = pack(TEXT);
    assert.ok(decodeRoster(` ${code.slice(0, 40)}\n${code.slice(40)} `, inflate, NOW).ok);
    const err = (s: string) => {
      const r = decodeRoster(s, inflate, NOW);
      return r.ok ? "ok" : r.error;
    };
    assert.equal(err(""), "empty");
    assert.equal(err("ciao"), "notACode");
    assert.equal(err(code.slice(0, -10)), "cut");
    assert.equal(err(code.slice(0, -4) + (code.endsWith("AAAA") ? "BBBB" : "AAAA")), "damaged");
    assert.equal(err(code.replace("FMG1", "FMG2")), "version");
    assert.equal(err(encodeComp({ id: "a1-b2", name: "", instance: "barrow-deeps", size: 10, startsAt: "2026-12-23T20:00:00Z", leader: "", slots: [] })), "wrongKind");
    assert.equal(err(pack("R1|1|x|y\nrotto")), "noRows");
  });

  test("righe rotte saltate e contate, nome doppio: vince il dato più recente, niente date future", () => {
    const r = decodeRoster(pack([`R1|${at}|G|E`, `Due Volte|mage|59|0|${at - 100}|`, `due volte|mage|60|0|${at}|`, "Senza Classe|knight|60|0|1|", `Domani Presto|rogue|60|0|${at + 999999}|`].join("\n")), inflate, NOW);
    assert.ok(r.ok);
    assert.equal(r.roster.skipped, 1);
    assert.equal(r.roster.entries.length, 2);
    assert.equal(r.roster.entries[0].level, 60);
    assert.equal(r.roster.entries[1].seenAt, new Date(NOW).toISOString());
  });

  test("nomi e icone degli oggetti: righe in fondo, una per oggetto; quelle rotte non fanno danni", () => {
    const r = decodeRoster(pack([TEXT, "=100|133640|Hooded Cowl", "=200|0|", "=x|1|Niente", "=300|5|<b>"].join("\n")), inflate, NOW);
    assert.ok(r.ok);
    assert.equal(r.roster.skipped, 0);
    assert.deepEqual(r.roster.entries[0].items, [
      { slot: 1, id: 100, enchant: 0, ilvl: 60, quality: 3, name: "Hooded Cowl", icon: 133640 },
      { slot: 16, id: 200, enchant: 1900, ilvl: 65, quality: 4, twoHand: true },
    ]);
  });

  test("oggetti: camicia, slot inventati e id mancanti fuori", () => {
    assert.deepEqual(parseItems("4:1:0:1:1;19:5:0:1:1;1:0:0:60:3;2:7::60:3;xx").map((i) => i.slot), [2]);
  });

  test("composizione: si riapre, il testo è quello atteso", () => {
    const code = encodeComp({ id: "a1-b2", name: "Barrow | Natale", instance: "barrow-deeps", size: 10, startsAt: "2026-12-23T20:00:00Z", leader: "Élan Åström", slots: [{ group: 1, role: "tank", name: "Uno Prova" }, { group: 0, role: null, name: "Élan Åström" }] });
    const o = openCode(code, "C");
    assert.ok(o.ok && o.mode === "p");
    assert.equal(Buffer.from(o.body, "base64").toString("utf8"), "C2|barrow-deeps|10|1798056000|Élan Åström|a1-b2|Barrow   Natale\n1|t|Uno Prova\n0|-|Élan Åström");
  });
});

describe("debriefing", () => {
  const TEXT = ["D1|1798056000|Hyjal Summit|Uno Prova", "=Uno Prova|mage", "=Élan Bianchi|priest", "+a|180|1798056000|", "1:180:55300:0:10:1:0:0", "2:100:0:9000:0:0:2:1", "+k|100|1798056100|Rage Winterchill", "1:100:50000:0:0:0:0:0"].join("\n");
  const code = (t: string) => wrapCode("D", "d", deflateRawSync(Buffer.from(t)).toString("base64"));

  test("dal codice alla tabella", () => {
    const r = decodeDebrief(code(TEXT), (b) => inflateRawSync(b));
    assert.ok(r.ok);
    assert.deepEqual(r.debrief.people[1], { name: "Élan Bianchi", class: "priest" });
    assert.deepEqual(r.debrief.fights.map((f) => [f.kind, f.name, f.rows.length]), [["a", "", 2], ["k", "Rage Winterchill", 1]]);
    assert.equal(DEBRIEF_COLUMNS.hps(r.debrief.fights[0].rows[1]), 90);
    assert.equal(DEBRIEF_COLUMNS.dps([0, 0, 5, 0, 0, 0, 0, 0]), 0);
    assert.deepEqual(cleanDebrief(JSON.parse(JSON.stringify(r.debrief))), r.debrief);
  });

  test("codici sbagliati e dati manomessi", () => {
    const bad = (t: string) => {
      const r = parseDebriefText(t);
      return r.ok ? "ok" : r.error;
    };
    assert.equal(bad(TEXT.replace("D1|", "D2|")), "version");
    assert.equal(bad("D1|1|x|y"), "noRows");
    assert.equal(bad(TEXT.replace("2:100:", "3:100:")), "damaged");
    assert.equal(bad(TEXT.replace("2:100:", "1:100:")), "damaged");
    assert.equal(bad(TEXT.replace("|priest", "|knight")), "damaged");
    assert.equal(bad(TEXT.replace("+a|", "+k|")), "damaged");
    const wrong = decodeDebrief(wrapCode("R", "p", "AAAA"), (b) => b);
    assert.ok(!wrong.ok && wrong.error === "wrongKind");
    for (const v of [null, 5, {}, { people: [], fights: [] }]) assert.equal(cleanDebrief(v), null);
  });
});

test("calendario: settimane intere da lunedì, tutto il mese dentro; il nome del raid", () => {
  for (let m = 0; m < 24; m++) {
    const days = monthDays(2026, m);
    assert.equal(days.length % 7, 0);
    assert.equal(days[0].getDay(), 1);
    assert.equal(days.filter((d) => d.getMonth() === m % 12).length, new Date(2026, m + 1, 0).getDate());
  }
  assert.equal(raidTitle({ note: "", instance: "hyjal-summit" }), "Hyjal Summit");
  assert.equal(raidTitle({ note: "Gruppo A", instance: "hyjal-summit" }), "Gruppo A");
});

test("gear score: cresce con livello e qualità, l'arma a due mani vale due mani", () => {
  const it = (over: object) => ({ slot: 16, id: 1, enchant: 0, ilvl: 60, quality: 3, ...over });
  assert.equal(gearScore([]), 0);
  assert.ok(gearScore([it({ quality: 4 })]) > gearScore([it({})]));
  assert.ok(gearScore([it({ ilvl: 61 })]) > gearScore([it({})]));
  assert.equal(gearScore([it({ twoHand: true })]), gearScore([it({}), it({ slot: 17 })]));
});

let seq = 0;
const char = (cls: Character["class"], role: Character["role"], spec = 0, score = 500): Character => {
  seq++;
  return { id: `00000000-0000-4000-8000-${String(seq).padStart(12, "0")}`, name: `P ${seq}`, class: cls, level: 60, spec, role, items: [], score, seenAt: "" };
};
const raiders = (cs: Character[]) => cs.map((c) => ({ id: c.id, class: c.class, spec: c.spec, role: c.role, score: c.score }));

describe("buff", () => {
  test("id unici", () => assert.equal(new Set(RAID_BUFFS.map((b) => b.id)).size, RAID_BUFFS.length));
  test("un talento con l'albero ignoto è un forse", () => {
    const lotp = RAID_BUFFS.find((b) => b.id === "leader-of-the-pack")!;
    assert.equal(brings({ class: "druid", spec: 0 }, lotp), "maybe");
    assert.equal(brings({ class: "druid", spec: 2 }, lotp), "yes");
    assert.equal(brings({ class: "druid", spec: 3 }, lotp), "no");
  });
  test("due Paladini coprono due benedizioni su tre", () => {
    const c = coverage(raiders([char("paladin", "healer"), char("paladin", "dps")]), "raid").choices.find((x) => x.choice === "blessing")!;
    assert.deepEqual([c.covered, c.buffs.length], [2, 3]);
  });
});

test("settimana di raid: cambia al reset della regione", () => {
  assert.equal(new Date(raidWeek("2026-12-23T12:00:00Z", "eu")).toISOString(), "2026-12-23T04:00:00.000Z");
  assert.equal(new Date(raidWeek("2026-12-23T03:59:00Z", "eu")).toISOString(), "2026-12-16T04:00:00.000Z");
  assert.equal(new Date(raidWeek("2026-12-23T12:00:00Z", "us")).toISOString(), "2026-12-22T15:00:00.000Z");
});

test("doppio impegno: stessa incursione e settimana, la panchina non conta", () => {
  const [a, b] = [char("mage", null).id, char("mage", null).id];
  const raid = (id: string, instance: "barrow-deeps" | "hyjal-summit", startsAt: string, slots: Slot[]) => ({ id, instance, startsAt, leaderId: null, note: "", slots, version: 1 });
  const me = raid("1", "barrow-deeps", "2026-12-23T20:00:00Z", []);
  const d = doubleBookings(me, [me, raid("2", "barrow-deeps", "2026-12-26T20:00:00Z", [{ c: a, g: 1 }, { c: b, g: 0 }]), raid("3", "hyjal-summit", "2026-12-24T20:00:00Z", [{ c: b, g: 1 }]), raid("4", "barrow-deeps", "2026-12-31T20:00:00Z", [{ c: b, g: 1 }])], "eu");
  assert.deepEqual([...d], [[a, ["2"]]]);
});

test("posti: doppioni, gruppi inesistenti, sesti ed estranei fuori; spostare e scambiare", () => {
  const ids = Array.from({ length: 7 }, () => char("mage", null).id);
  const raw = [...ids.slice(0, 6).map((c) => ({ c, g: 1 })), { c: ids[0], g: 2 }, { c: ids[6], g: 3 }, null, { c: "x", g: 1 }];
  assert.equal(cleanSlots(raw, "barrow-deeps").length, 5);
  assert.equal(cleanSlots(raw, "barrow-deeps", new Set([ids[1]])).length, 1);
  const full = cleanSlots(raw, "barrow-deeps");
  assert.deepEqual(moveCharacter(full, ids[6], 1), full, "gruppo pieno: niente cambia");
  const swapped = moveCharacter([...full, { c: ids[6], g: 2 }], ids[6], 1, ids[0]);
  assert.equal(swapped.find((s) => s.c === ids[6])!.g, 1);
  assert.equal(swapped.find((s) => s.c === ids[0])!.g, 2);
  const replaced = moveCharacter(full, ids[6], 1, ids[0]);
  assert.ok(!replaced.some((s) => s.c === ids[0]), "chi viene da fuori prende il posto");
});

describe("composizione automatica", () => {
  const guild = () => [
    ...Array.from({ length: 4 }, (_, i) => char("warrior", "tank", 3, 600 + i)),
    char("priest", "healer", 2), char("priest", "healer", 2), char("shaman", "healer", 3), char("paladin", "healer", 1), char("druid", "healer", 3), char("paladin", "healer", 1),
    ...Array.from({ length: 8 }, (_, i) => char("rogue", null, 1, 700 + i)),
    ...Array.from({ length: 6 }, () => char("mage", null, 3, 650)),
    char("shaman", "dps", 2), char("druid", "dps", 2), char("hunter", null, 2), char("warlock", null, 1), char("priest", "dps", 3), char("warrior", null),
  ];
  const run = (over: Partial<Parameters<typeof autoCompose>[0]> = {}) => {
    const characters = over.characters ?? guild();
    return { characters, r: autoCompose({ instance: "hyjal-summit", characters, slots: [], busy: new Set(), tanks: 2, healers: 5, ...over, }) };
  };

  test("riempie i posti con i ruoli chiesti, gruppi da 5, nessun doppione", () => {
    const { characters, r } = run();
    const roles = r.slots.map((s) => characters.find((c) => c.id === s.c)!.role ?? "dps");
    assert.equal(r.slots.length, 20);
    assert.equal(new Set(r.slots.map((s) => s.c)).size, 20);
    assert.equal(roles.filter((x) => x === "tank").length, 2);
    assert.equal(roles.filter((x) => x === "healer").length, 5);
    for (const g of [1, 2, 3, 4]) assert.equal(r.slots.filter((s) => s.g === g).length, 5);
    assert.equal(r.noRole, 1);
  });

  test("prende chi porta un buff che manca anche con meno gear score", () => {
    const { characters, r } = run();
    const classes = new Set(r.slots.map((s) => characters.find((c) => c.id === s.c)!.class));
    for (const c of ["hunter", "warlock", "shaman", "druid", "paladin", "priest", "mage"] as const) assert.ok(classes.has(c), c);
  });

  test("i gruppi valgono almeno quanto riempiti a caso", () => {
    const { characters, r } = run();
    const value = (slots: Slot[]) => [1, 2, 3, 4].reduce((n, g) => n + partyValue(raiders(slots.filter((s) => s.g === g).map((s) => characters.find((c) => c.id === s.c)!))), 0);
    const naive = [...r.slots].sort((a, b) => a.c.localeCompare(b.c)).map((s, i) => ({ c: s.c, g: Math.floor(i / 5) + 1 }));
    assert.ok(value(r.slots) > value(naive));
  });

  test("chi è già messo resta dov'è, la panchina non si tocca, chi è impegnato non si usa", () => {
    const characters = guild();
    const [t1, t2, t3] = characters;
    const r = autoCompose({ instance: "barrow-deeps", characters, slots: [{ c: t1.id, g: 2 }, { c: t3.id, g: 0 }], busy: new Set([characters[3].id]), tanks: 2, healers: 2 });
    const of = (id: string) => r.slots.find((s) => s.c === id)?.g;
    assert.equal(of(t1.id), 2);
    assert.equal(of(t3.id), 0);
    assert.ok(of(t2.id));
    assert.equal(of(characters[3].id), undefined);
    assert.equal(r.slots.filter((s) => s.g > 0).length, 10);
  });

  test("se mancano tank o guaritori lo dice e lascia il posto vuoto; stesso risultato ogni volta", () => {
    const characters = guild().filter((c) => c.role !== "tank");
    const a = autoCompose({ instance: "barrow-deeps", characters, slots: [], busy: new Set(), tanks: 2, healers: 2 });
    assert.deepEqual(a.missing, { tank: 2, healer: 0, dps: 0 });
    assert.equal(a.slots.length, 8);
    assert.deepEqual(a, autoCompose({ instance: "barrow-deeps", characters, slots: [], busy: new Set(), tanks: 2, healers: 2 }));
  });

  test("40 posti in tempi da clic", () => {
    const characters = [...guild(), ...guild(), ...guild()];
    const t = performance.now();
    const r = autoCompose({ instance: "onyxias-lair", characters, slots: [], busy: new Set(), tanks: 3, healers: 10 });
    assert.equal(r.slots.length, 40);
    assert.ok(performance.now() - t < 3000);
  });
});

describe("team", () => {
  const uid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
  const person = (n: number, cls: Character["class"], role: Character["role"], extra: Partial<Character> = {}): Character => ({ id: uid(n), name: `P${n}`, class: cls, level: 60, spec: 0, role, items: [], score: 100 + n, seenAt: "2026-12-28T00:00:00Z", ...extra });
  const people = [person(1, "warrior", "tank"), person(2, "warrior", "tank"), person(3, "priest", "healer"), person(4, "priest", "healer"), ...Array.from({ length: 9 }, (_, i) => person(5 + i, "mage", null)), person(14, "druid", null), person(15, "rogue", null)];
  const team = people.slice(0, 14).map((p, i) => ({ c: p.id, r: i ? ("raider" as const) : ("leader" as const) }));
  const base = { instance: "barrow-deeps" as const, characters: people, slots: [] as Slot[], busy: new Set<string>(), tanks: 2, healers: 2, team, declined: new Set<string>() };

  test("membri validi: niente doppioni, gradi inventati o id rotti", () => {
    assert.deepEqual(cleanTeam([team[0], team[0], { c: uid(2), r: "re" }, { c: "x", r: "raider" }, null, team[1]]), [team[0], team[1]]);
    assert.deepEqual(cleanTeam("no"), []);
    assert.equal(cleanTeam(Array.from({ length: 200 }, (_, i) => ({ c: uid(i), r: "raider" }))).length, 120);
  });

  test("tutto il team: dieci nei gruppi, gli altri in panchina, nessuno di fuori", () => {
    const { slots, left } = placeTeam(base);
    assert.equal(left, 0);
    assert.equal(slots.filter((s) => s.g > 0).length, 10);
    assert.deepEqual(slots.map((s) => s.c).sort(), team.map((m) => m.c));
    for (const n of [1, 2, 3, 4]) assert.ok(slots.find((s) => s.c === uid(n))!.g > 0, "tank e guaritori nei gruppi");
    for (const g of [1, 2]) assert.equal(slots.filter((s) => s.g === g).length, 5);
  });

  test("chi ha detto no resta fuori, chi è già messo non si sposta", () => {
    const slots = [{ c: uid(15), g: 2 }, { c: uid(5), g: 0 }];
    const r = placeTeam({ ...base, slots, declined: new Set([uid(1), uid(6)]) });
    assert.ok(!r.slots.some((s) => s.c === uid(1) || s.c === uid(6)));
    assert.deepEqual(r.slots.slice(0, 2), slots);
  });
});
