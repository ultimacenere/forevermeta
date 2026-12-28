"use client";

import { useEffect, useState, useTransition, type DragEvent } from "react";
import type { GuildClass, GuildRole } from "@/lib/community/guilds";
import { buffsOf, coverage, type Raider, type RaidBuff } from "@/lib/community/raidBuffs";
import { encodeComp } from "@/lib/community/raidCode";
import type { ClassLook } from "@/lib/community/raidLook";
import { saveSlots, type RaidError } from "@/lib/community/raidActions";
import { RAID_INSTANCES, autoCompose, countRoles, effectiveRole, groupsOf, moveCharacter, placeTeam, type Character, type RaidRow, type Signup, type Slot, type Team } from "@/lib/community/raids";
import { fillText, type RaidLabels } from "@/lib/raidLabels";

const shortBuff = (b: RaidBuff) => b.name.replace(/^(Prayer|Blessing|Curse) of (the )?/, "").replace(/ (Totem|Aura)$/, "");
const DRAG = "text/plain";

/**
 * Composizione di un raid: disponibili, gruppi da 5, panchina. Trascinando con il mouse, oppure toccando prima il
 * personaggio e poi il gruppo (telefono e tastiera), anche dalla barra fissa in basso con i numeri dei gruppi. Accanto, i buff che il raid ha già e quelli che mancano; sotto ogni
 * gruppo, i buff di gruppo. Si salva con il tasto: finché non si salva nessun altro vede le modifiche.
 */
export function CompEditor({ labels: L, raid, characters, teams, signups, booked, raidNames, leader, canEdit, classes, roles }: { labels: RaidLabels; raid: RaidRow; characters: Omit<Character, "items">[]; teams: Team[]; signups: Signup[]; booked: [string, string[]][]; raidNames: Record<string, string>; leader: string; canEdit: boolean; classes: Record<GuildClass, ClassLook>; roles: Record<GuildRole, string> }) {
  const C = L.comp;
  const inst = RAID_INSTANCES[raid.instance];
  const byId = new Map(characters.map((c) => [c.id, c]));
  const initial = raid.slots.filter((s) => byId.has(s.c));

  const [slots, setSlots] = useState<Slot[]>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [version, setVersion] = useState(raid.version);
  const [previous, setPrevious] = useState<Slot[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [showBuffs, setShowBuffs] = useState(true);
  const [all, setAll] = useState(false);
  const [query, setQuery] = useState("");
  const [cls, setCls] = useState("");
  const [from, setFrom] = useState(""); // da chi scegliere: "" tutti, "yes" chi c'è, "maybe" anche i forse, o l'id di un team
  const [tanks, setTanks] = useState<number>(inst.tanks);
  const [healers, setHealers] = useState<number>(inst.healers);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [pending, start] = useTransition();

  const dirty = JSON.stringify(slots) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const busy = new Map(booked);
  const raider = (c: Omit<Character, "items">): Raider => ({ id: c.id, class: c.class, spec: c.spec, role: effectiveRole(c), score: c.score });
  const inGroup = (g: number) => slots.filter((s) => s.g === g).map((s) => byId.get(s.c)!);
  const main = slots.filter((s) => s.g > 0).map((s) => byId.get(s.c)!);
  const placed = new Set(slots.map((s) => s.c));
  const q = query.trim().toLowerCase();
  const answers = new Map(signups.flatMap((s) => (s.character ? [[s.character, s.status] as const] : [])));
  const team = teams.find((t) => t.id === from);
  const teamIds = new Set(team?.members.map((m) => m.c));
  const inPool = (id: string) => (team ? teamIds.has(id) : from === "yes" ? answers.get(id) === "yes" : from === "maybe" ? ["yes", "maybe"].includes(answers.get(id) ?? "") : true);
  const available = characters.filter((c) => !placed.has(c.id) && inPool(c.id) && (all || c.level === 60) && (!cls || c.class === cls) && (!q || c.name.toLowerCase().includes(q)));
  const counts = countRoles(main);
  const cov = coverage(main.map(raider), "raid");
  const bookedHere = main.filter((c) => busy.has(c.id)).length;

  const apply = (next: Slot[]) => {
    if (JSON.stringify(next) === JSON.stringify(slots)) return;
    setPrevious(slots);
    setSlots(next);
    setNote(null);
  };
  const place = (id: string, g: number | null, swapWith?: string) => {
    if (!canEdit || !byId.has(id)) return;
    apply(moveCharacter(slots, id, g, swapWith));
    setSelected(null);
  };
  /** Tocco su un personaggio: seleziona; se ce n'è già uno selezionato e questo è in un gruppo, li scambia. */
  const tap = (id: string) => {
    if (!canEdit) return;
    const target = slots.find((s) => s.c === id);
    if (selected === id) setSelected(null);
    else if (selected && target) place(selected, target.g, id);
    else setSelected(id);
  };
  const drop = (g: number | null, swapWith?: string) => ({
    onDragOver: (e: DragEvent) => {
      if (canEdit) e.preventDefault();
    },
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const id = e.dataTransfer.getData(DRAG);
      if (id !== swapWith) place(id, g, swapWith);
    },
  });

  const full = (list: typeof characters): Character[] => list.map((c) => ({ ...c, items: [] }));
  /** Mette nel raid tutto il team scelto, tranne chi ha risposto no. */
  const addTeam = () => {
    const declined = new Set([...answers].filter(([, s]) => s === "no").map(([id]) => id));
    const r = placeTeam({ instance: raid.instance, characters: full(characters), slots, busy: new Set(busy.keys()), tanks, healers, team: team!.members, declined });
    apply(r.slots);
    setSelected(null);
    if (r.left) setNote({ ok: false, text: fillText(C.teamLeft, { n: r.left }) });
  };

  const auto = () => {
    const usable = characters.filter((c) => placed.has(c.id) || (inPool(c.id) && answers.get(c.id) !== "no"));
    const r = autoCompose({ instance: raid.instance, characters: full(usable), slots, busy: new Set(busy.keys()), tanks, healers });
    apply(r.slots);
    setSelected(null);
    const missing = (["tank", "healer", "dps"] as const).filter((k) => r.missing[k] > 0).map((k) => `${roles[k]} −${r.missing[k]}`);
    const text = [missing.length ? fillText(C.autoMissing, { list: missing.join(", ") }) : "", r.noRole ? fillText(C.autoNoRole, { n: r.noRole }) : ""].join(" ").trim();
    if (text) setNote({ ok: false, text });
  };

  const save = () =>
    start(async () => {
      const r = await saveSlots(raid.id, version, slots);
      if (r.ok) {
        setVersion(r.version);
        setSaved(JSON.stringify(slots));
        setNote({ ok: true, text: C.saved });
      } else setNote({ ok: false, text: L.errors[r.error satisfies RaidError] });
    });

  const copy = async () => {
    const code = encodeComp({ id: raid.id, name: raid.note, instance: raid.instance, size: inst.size, startsAt: raid.startsAt, leader, slots: [...slots].sort((a, b) => (a.g || 99) - (b.g || 99)).map((s) => ({ group: s.g, role: effectiveRole(byId.get(s.c)!), name: byId.get(s.c)!.name })) });
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(C.copy, code);
    }
  };

  const chip = (c: Omit<Character, "items">, g: number | null) => {
    const role = effectiveRole(c);
    const others = busy.get(c.id);
    const answer = answers.get(c.id);
    const brings = showBuffs ? buffsOf(c) : [];
    return (
      <button key={c.id} type="button" className="rd-chip" aria-pressed={canEdit ? selected === c.id : undefined} disabled={!canEdit} draggable={canEdit} onClick={() => tap(c.id)} onDragStart={(e) => { e.dataTransfer.setData(DRAG, c.id); e.dataTransfer.effectAllowed = "move"; }} {...(g === null ? {} : drop(g, c.id))}>
        <span className="rd-chip-head">
          <span className="rd-chip-name" style={{ color: classes[c.class].ink }}>
            {c.name}
          </span>
          <span className="rd-chip-score">{c.score || "–"}</span>
        </span>
        <span className="rd-chip-sub">
          {classes[c.class].name}
          {c.spec ? ` ${classes[c.class].trees[c.spec - 1]}` : ""} · {role ? roles[role] : L.roster.noRole}
          {c.level < 60 ? ` · ${L.roster.level} ${c.level}` : ""}
        </span>
        {answer ? (
          <span className="rd-chip-answer" data-status={answer}>
            {L.signup.answers[answer]}
          </span>
        ) : null}
        {others ? <span className="rd-chip-warn">⚠ {fillText(C.booked, { instance: inst.name, raids: others.map((r) => raidNames[r]).join(", ") })}</span> : null}
        {brings.length ? (
          <span className="rd-chip-buffs">
            {brings.map(({ buff, maybe }) => (
              <span key={buff.id} className={buff.reach === "party" ? "is-party" : undefined}>
                {shortBuff(buff)}
                {maybe ? "?" : ""}
              </span>
            ))}
          </span>
        ) : null}
      </button>
    );
  };

  const group = (g: number) => {
    const members = inGroup(g);
    const title = g ? fillText(C.group, { n: g }) : C.bench;
    const party = g ? coverage(members.map(raider), "party") : null;
    const active = party ? [...party.single.filter((s) => s.by.length).map((s) => shortBuff(s.buff)), ...party.choices.filter((c) => c.covered).map((c) => `${C.choices[c.choice]} (${c.covered}): ${c.buffs.map(shortBuff).join(" / ")}`)] : [];
    const canDrop = canEdit && selected !== null && slots.find((s) => s.c === selected)?.g !== g && (g === 0 || members.length < 5);
    return (
      <section key={g} className="rd-group" aria-label={title} {...drop(g)}>
        <header>
          <h3>{title}</h3>
          <span className="tabular-nums">{g ? `${members.length}/5` : members.length}</span>
        </header>
        {members.map((c) => chip(c, g))}
        {g ? Array.from({ length: 5 - members.length }, (_, i) => (i === 0 && canDrop ? null : <span key={i} className="rd-empty">{C.empty}</span>)) : null}
        {canDrop ? (
          <button type="button" className="rd-here" onClick={() => place(selected!, g)}>
            {C.moveHere}
          </button>
        ) : null}
        {active.length ? (
          <p className="rd-party">
            <strong>{C.partyBuffs}:</strong> {active.join(" · ")}
          </p>
        ) : null}
      </section>
    );
  };

  const people = (ids: string[]) => ids.map((id) => byId.get(id)?.name).join(", ");
  const status = (ok: boolean, maybe = false) => (ok ? "is-have" : maybe ? "is-maybe" : "is-miss");

  return (
    <div className="space-y-5">
      <p className="max-w-3xl text-sm text-pale">{canEdit ? C.help : C.readOnly}</p>
      <div className="rd-bar">
        <span className="font-semibold text-chalk tabular-nums">
          {main.length}/{inst.size}
        </span>
        <span className="text-sm text-pale tabular-nums">
          {roles.tank} {counts.tank} · {roles.healer} {counts.healer} · {roles.dps} {counts.dps}
          {counts.unknown ? ` · ${L.roster.noRole} ${counts.unknown}` : ""}
        </span>
        {canEdit ? (
          <button type="button" className="btn btn-primary" disabled={pending || !dirty} onClick={save}>
            {pending ? L.saving : C.save}
          </button>
        ) : null}
        <button type="button" className="btn btn-ghost" disabled={!slots.length} onClick={copy}>
          {copied ? C.copied : C.copy}
        </button>
        {canEdit ? (
          <button type="button" className="btn btn-choice" disabled={!previous} onClick={() => { setSlots(previous!); setPrevious(null); setNote(null); }}>
            {C.undo}
          </button>
        ) : null}
        {canEdit ? (
          <button type="button" className="btn btn-choice" disabled={!slots.length} onClick={() => { apply([]); setSelected(null); }}>
            {C.clear}
          </button>
        ) : null}
        {dirty ? <span className="text-sm text-gold">{C.unsaved}</span> : null}
        <label className="flex items-center gap-2 text-sm text-pale">
          <input type="checkbox" checked={showBuffs} onChange={(e) => setShowBuffs(e.target.checked)} />
          {C.showBuffs}
        </label>
      </div>
      {canEdit ? (
        <div className="rd-auto">
          {(
            [
              [roles.tank, tanks, setTanks],
              [roles.healer, healers, setHealers],
            ] as const
          ).map(([label, value, set]) => (
            <label key={label} className="flex items-center gap-2 text-sm text-pale">
              {label}
              <input type="number" className="rd-select w-16" min={0} max={inst.size} value={value} onChange={(e) => set(Math.min(inst.size, Math.max(0, Math.trunc(Number(e.target.value)) || 0)))} />
            </label>
          ))}
          {teams.length || signups.length ? (
            <label className="flex items-center gap-2 text-sm text-pale">
              {C.from}
              <select className="rd-select" value={from} onChange={(e) => setFrom(e.target.value)}>
                <option value="">{C.fromAll}</option>
                <option value="yes">{C.fromYes}</option>
                <option value="maybe">{C.fromMaybe}</option>
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {fillText(C.fromTeam, { name: t.name })}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {team ? (
            <button type="button" className="btn btn-primary" disabled={!team.members.length} onClick={addTeam}>
              {C.addTeam}
            </button>
          ) : null}
          <button type="button" className="btn btn-gold" onClick={auto}>
            {C.auto}
          </button>
          <p className="min-w-60 flex-1 text-xs text-pale-muted">{C.autoHint}</p>
        </div>
      ) : null}
      {note ? (
        <p className={note.ok ? "alert-good" : "alert-bad"} role="status">
          {note.text}
        </p>
      ) : null}
      {bookedHere ? <p className="text-sm text-gold">⚠ {fillText(C.bookedCount, { n: bookedHere, instance: inst.name })}</p> : null}

      <div className={`rd-layout ${canEdit ? "" : "is-readonly"}`}>
        {canEdit ? (
          <section className="rd-available" aria-label={C.available} {...drop(null)}>
            <h2 className="t-section">
              {C.available} <span className="text-sm text-pale-muted tabular-nums">({available.length})</span>
            </h2>
            <div className="my-3 grid gap-2">
              <input type="search" className="rd-select" placeholder={L.roster.search} aria-label={L.roster.search} value={query} onChange={(e) => setQuery(e.target.value)} />
              <select className="rd-select" aria-label={L.roster.class} value={cls} onChange={(e) => setCls(e.target.value)}>
                <option value="">{L.roster.allClasses}</option>
                {Object.entries(classes).map(([id, c]) => (
                  <option key={id} value={id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-xs text-pale">
                <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
                {C.all}
              </label>
            </div>
            <div className="rd-list">{available.length ? available.map((c) => chip(c, null)) : <p className="text-sm text-pale-muted">{characters.length ? L.roster.noMatch : L.roster.empty}</p>}</div>
          </section>
        ) : null}
        <div>
          <div className="rd-groups">{Array.from({ length: groupsOf(raid.instance) }, (_, i) => group(i + 1))}</div>
          <div className="mt-4">{group(0)}</div>
        </div>
        <aside className="card-night rd-cover">
          <h2 className="t-section">{C.raidBuffs}</h2>
          {(["buff", "debuff", "utility"] as const).map((kind) => (
            <div key={kind}>
              <h3>{C.kinds[kind]}</h3>
              <ul>
                {cov.single
                  .filter((s) => s.buff.kind === kind)
                  .map((s) => (
                    <li key={s.buff.id} className={status(s.by.length > 0, s.maybe)}>
                      <span>
                        {s.buff.name}
                        {s.buff.checked ? "" : "*"}
                      </span>
                      <small title={people(s.by)}>{s.by.length ? `${C.have} (${s.by.length})` : s.maybe ? C.maybe : C.miss}</small>
                    </li>
                  ))}
                {cov.choices
                  .filter((c) => c.buffs[0].kind === kind)
                  .map((c) => (
                    <li key={c.choice} className={status(c.covered === c.buffs.length, c.covered > 0)}>
                      <span>
                        {C.choices[c.choice]}
                        <em>{c.buffs.map((b) => shortBuff(b) + (b.checked ? "" : "*")).join(", ")}</em>
                      </span>
                      <small title={people(c.by)}>{c.covered ? fillText(C.of, { n: c.covered, total: c.buffs.length }) : C.miss}</small>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p>{C.choiceNote}</p>
          <p>{C.unchecked}</p>
        </aside>
      </div>
      {selected && byId.has(selected) ? (
        <div className="rd-selected" role="status">
          <span className="min-w-0 flex-[1_1_12rem] break-words">{fillText(C.selected, { name: byId.get(selected)!.name })}</span>
          {[...Array.from({ length: groupsOf(raid.instance) }, (_, i) => i + 1), 0]
            .filter((g) => slots.find((s) => s.c === selected)?.g !== g && (g === 0 || inGroup(g).length < 5))
            .map((g) => (
              <button key={g} type="button" className="btn btn-choice px-3 py-1.5 text-xs" aria-label={g ? fillText(C.group, { n: g }) : C.bench} onClick={() => place(selected, g)}>
                {g || C.bench}
              </button>
            ))}
          {placed.has(selected) ? (
            <button type="button" className="btn btn-danger px-3 py-1.5 text-xs" onClick={() => place(selected, null)}>
              {C.remove}
            </button>
          ) : null}
          <button type="button" className="btn btn-ghost px-3 py-1.5 text-xs" onClick={() => setSelected(null)}>
            {C.deselect}
          </button>
        </div>
      ) : null}
    </div>
  );
}
