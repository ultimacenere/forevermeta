"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { GuildClass } from "@/lib/community/guilds";
import type { ClassLook } from "@/lib/community/raidLook";
import { createTeam, deleteTeam, saveTeam, type RaidError } from "@/lib/community/raidActions";
import { TEAM_MAX, TEAM_NAME, TEAM_RANKS, type Character, type Team, type TeamMember, type TeamRank } from "@/lib/community/raids";
import { fillText, type RaidLabels } from "@/lib/raidLabels";
import { ConfirmButton, INPUT } from "./SpaceForms";

type Person = Pick<Character, "id" | "name" | "class" | "level" | "score">;
type Shared = { labels: RaidLabels; people: Person[]; classes: Record<GuildClass, ClassLook>; canEdit: boolean };

/** I team della gilda. Li gestiscono gli officer; gli altri li guardano. */
export function TeamsView({ spaceId, teams, ...shared }: Shared & { spaceId: string; teams: Team[] }) {
  const { labels: L, canEdit } = shared;
  const [name, setName] = useState("");
  const [error, setError] = useState<RaidError | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <div className="space-y-6">
      <p className="max-w-3xl text-sm text-pale">{L.teams.intro}</p>
      {canEdit ? (
        <form
          className="card-night flex flex-wrap items-end gap-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            start(async () => {
              const r = await createTeam(spaceId, name);
              setError(r.ok ? null : r.error);
              if (!r.ok) return;
              setName("");
              router.refresh();
            });
          }}
        >
          <label className="min-w-0 flex-[1_1_14rem] text-sm text-pale">
            {L.teams.name}
            <input className={INPUT} value={name} onChange={(e) => setName(e.target.value)} minLength={TEAM_NAME.min} maxLength={TEAM_NAME.max} placeholder={L.teams.nameHint} required autoComplete="off" />
          </label>
          <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? L.saving : L.teams.create}
          </button>
          {error ? <p className="alert-bad w-full" role="alert">{L.errors[error]}</p> : null}
        </form>
      ) : null}
      {teams.length ? (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {/* la versione nella chiave: dopo un salvataggio, o se la cambia un altro, il riquadro riparte dai dati nuovi */}
          {teams.map((t) => (
            <TeamCard key={`${t.id}:${t.version}`} team={t} {...shared} />
          ))}
        </div>
      ) : (
        <p className="card-night p-6 text-pale-muted">{L.teams.empty}</p>
      )}
    </div>
  );
}

function TeamCard({ team, labels: L, people, classes, canEdit }: Shared & { team: Team }) {
  const byId = new Map(people.map((p) => [p.id, p]));
  const initial = team.members.filter((m) => byId.has(m.c));
  const [members, setMembers] = useState<TeamMember[]>(initial);
  const [name, setName] = useState(team.name);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<RaidError | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const T = L.teams;
  const dirty = name !== team.name || JSON.stringify(members) !== JSON.stringify(initial);
  const inTeam = new Set(members.map((m) => m.c));
  const q = query.trim().toLowerCase();
  const found = q ? people.filter((p) => !inTeam.has(p.id) && p.name.toLowerCase().includes(q)).slice(0, 8) : [];
  const sorted = [...members].sort((a, b) => TEAM_RANKS.indexOf(a.r) - TEAM_RANKS.indexOf(b.r) || byId.get(a.c)!.name.localeCompare(byId.get(b.c)!.name));
  const run = (job: () => Promise<{ ok: true } | { ok: false; error: RaidError }>) =>
    start(async () => {
      const r = await job();
      setError(r.ok ? null : r.error);
      if (r.ok) router.refresh();
    });
  return (
    <section className="card-night p-5" aria-label={team.name}>
      <div className="flex flex-wrap items-center gap-3">
        {canEdit ? (
          <input className="rd-select min-w-0 flex-1 text-base font-bold" aria-label={T.name} value={name} maxLength={TEAM_NAME.max} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        ) : (
          <h2 className="t-section flex-1">{team.name}</h2>
        )}
        <span className="text-sm text-pale-muted tabular-nums">{fillText(L.roster.count, { n: members.length })}</span>
      </div>
      {members.length ? null : <p className="mt-3 text-sm text-pale-muted">{T.noMembers}</p>}
      <ul className="mt-3 divide-y divide-felt-line">
        {sorted.map((m) => {
          const p = byId.get(m.c)!;
          return (
            <li key={m.c} className="flex flex-wrap items-center gap-2 py-2">
              <span className="min-w-0 flex-1 break-words font-bold" style={{ color: classes[p.class].ink }}>
                {p.name}
              </span>
              {canEdit ? (
                <>
                  <select className="rd-select" aria-label={`${T.rank}: ${p.name}`} value={m.r} onChange={(e) => setMembers(members.map((x) => (x.c === m.c ? { ...x, r: e.target.value as TeamRank } : x)))}>
                    {TEAM_RANKS.map((r) => (
                      <option key={r} value={r}>
                        {T.ranks[r]}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-ghost px-3 py-1.5 text-xs" aria-label={`${L.members.remove}: ${p.name}`} onClick={() => setMembers(members.filter((x) => x.c !== m.c))}>
                    {L.members.remove}
                  </button>
                </>
              ) : (
                <span className="text-sm text-pale-muted">{T.ranks[m.r]}</span>
              )}
            </li>
          );
        })}
      </ul>
      {canEdit ? (
        <div className="mt-4 space-y-3">
          <label className="block text-sm text-pale">
            {T.add}
            <input type="search" className={INPUT} value={query} placeholder={L.roster.search} onChange={(e) => setQuery(e.target.value)} disabled={members.length >= TEAM_MAX} />
          </label>
          {q ? (
            <div className="flex flex-wrap gap-2">
              {found.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="btn btn-choice px-3 py-1.5 text-xs"
                  onClick={() => {
                    setMembers([...members, { c: p.id, r: "raider" }]);
                    setQuery("");
                  }}
                >
                  + {p.name}
                  {p.level < 60 ? ` (${p.level})` : ""}
                </button>
              ))}
              {found.length ? null : <span className="text-sm text-pale-muted">{L.roster.noMatch}</span>}
            </div>
          ) : null}
          {error ? <p className="alert-bad" role="alert">{L.errors[error]}</p> : null}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary" disabled={pending || !dirty} onClick={() => run(() => saveTeam(team.id, team.version, name, members))}>
              {pending ? L.saving : T.save}
            </button>
            {dirty ? <span className="text-sm text-gold">{L.comp.unsaved}</span> : null}
            <span className="ml-auto">
              <ConfirmButton label={T.delete} ask={T.deleteAsk} yes={L.confirm} no={L.cancel} disabled={pending} onConfirm={() => run(() => deleteTeam(team.id))} />
            </span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
