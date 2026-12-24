"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { GuildClass } from "@/lib/community/guilds";
import { saveDebrief } from "@/lib/community/raidActions";
import { DEBRIEF_COLUMNS, type Debrief, type DebriefColumn } from "@/lib/community/raidDebrief";
import type { ClassLook } from "@/lib/community/raidLook";
import type { Locale } from "@/lib/i18n";
import { fillText, type RaidLabels } from "@/lib/raidLabels";
import { ConfirmButton, INPUT } from "./SpaceForms";

const COLS = Object.keys(DEBRIEF_COLUMNS) as DebriefColumn[];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Il debriefing sotto la composizione: codice dell'addon da incollare, poi tutta la serata o un boss, colonne ordinabili. */
export function DebriefView({ locale, labels: L, raidId, debrief, canEdit, classes }: { locale: Locale; labels: RaidLabels; raidId: string; debrief: Debrief | null; canEdit: boolean; classes: Record<GuildClass, ClassLook> }) {
  const D = L.debrief;
  const [code, setCode] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fight, setFight] = useState(0);
  const [sort, setSort] = useState<DebriefColumn>("damage");
  const [pending, start] = useTransition();
  const router = useRouter();
  const save = (value: string | null) =>
    start(async () => {
      const r = await saveDebrief(raidId, value);
      if (!r.ok) return setError(L.errors[r.error]);
      setCode("");
      setError(null);
      setOpen(false);
      setFight(0);
      router.refresh();
    });

  const shown = debrief?.fights[fight] ?? debrief?.fights[0];
  const value = DEBRIEF_COLUMNS[sort];
  const rows = [...(shown?.rows ?? [])].sort((a, b) => value(b) - value(a) || a[0] - b[0]);
  const best = rows.length ? value(rows[0]) : 0;
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
  const show = (c: DebriefColumn, n: number) => (n >= 10_000 ? compact : number).format(c === "dps" || c === "hps" ? Math.round(n) : n);
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="t-section mr-auto">{D.title}</h2>
        {canEdit && debrief && !open ? (
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(true)}>
              {D.replace}
            </button>
            <ConfirmButton label={D.remove} ask={D.removeAsk} yes={L.confirm} no={L.cancel} className="btn btn-danger" disabled={pending} onConfirm={() => save(null)} />
          </>
        ) : null}
      </div>
      {canEdit && (open || !debrief) ? (
        <form
          className="card-night mt-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            save(code);
          }}
        >
          <p className="text-sm text-pale">{D.intro}</p>
          <label className="mt-3 block text-sm text-pale">
            {L.roster.paste}
            <textarea className={`${INPUT} h-24 font-mono text-xs`} value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoComplete="off" placeholder="FMG1.D.d.…" />
          </label>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="submit" className="btn btn-primary" disabled={pending || !code.trim()}>
              {pending ? L.saving : D.submit}
            </button>
            {debrief ? (
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                {L.cancel}
              </button>
            ) : null}
          </div>
        </form>
      ) : null}
      {error ? (
        <p className="alert-bad mt-3" role="alert">
          {error}
        </p>
      ) : null}
      {debrief && shown ? (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-pale-muted">
            <select className="rd-select" aria-label={D.fight} value={fight} onChange={(e) => setFight(Number(e.target.value))}>
              {debrief.fights.map((f, i) => (
                <option key={i} value={i}>
                  {f.kind === "a" ? D.all : `${f.name} (${f.kind === "k" ? D.kill : D.wipe}, ${clock(f.sec)})`}
                </option>
              ))}
            </select>
            <span>
              {debrief.zone} · {fillText(D.time, { t: clock(shown.sec) })} · {fillText(D.by, { name: debrief.by || "?" })}
            </span>
          </div>
          <div className="rd-debrief mt-3" tabIndex={0} role="region" aria-label={D.title}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{L.roster.name}</th>
                  {COLS.map((c) => (
                    <th key={c} scope="col" aria-sort={c === sort ? "descending" : undefined}>
                      <button type="button" onClick={() => setSort(c)}>
                        {D.columns[c]}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const p = debrief.people[r[0]];
                  return (
                    <tr key={r[0]}>
                      <th scope="row" style={{ color: classes[p.class].ink }}>
                        {p.name}
                        <span className="rd-debrief-bar" style={{ width: `${best > 0 ? (value(r) / best) * 100 : 0}%` }} aria-hidden />
                      </th>
                      {COLS.map((c) => (
                        <td key={c} data-sorted={c === sort || undefined}>
                          {show(c, DEBRIEF_COLUMNS[c](r))}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-pale-muted">{D.note}</p>
        </>
      ) : null}
    </section>
  );
}
