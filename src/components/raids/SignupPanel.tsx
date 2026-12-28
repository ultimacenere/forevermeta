"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { GuildClass } from "@/lib/community/guilds";
import type { ClassLook } from "@/lib/community/raidLook";
import { answerRaid, removeSignup, type RaidError, type RaidResult } from "@/lib/community/raidActions";
import { SIGNUP_STATUSES, type Character, type Signup, type SignupStatus } from "@/lib/community/raids";
import { fillText, type RaidLabels } from "@/lib/raidLabels";

/**
 * Le risposte a un raid: la mia (ci sono, forse, no) con il personaggio che porterei, e quelle di tutti. Si risponde fino
 * all'inizio. Chi compone il raid può togliere una risposta, per esempio se qualcuno ha preso il personaggio di un altro.
 */
export function SignupPanel({ labels: L, raidId, userId, open, canEdit, signups, names, people, lastCharacter, classes }: { labels: RaidLabels; raidId: string; userId: string; open: boolean; canEdit: boolean; signups: Signup[]; names: Record<string, string>; people: Pick<Character, "id" | "name" | "class">[]; lastCharacter: string | null; classes: Record<GuildClass, ClassLook> }) {
  const S = L.signup;
  const byId = new Map(people.map((p) => [p.id, p]));
  const mine = signups.find((s) => s.user === userId);
  const [character, setCharacter] = useState(byId.get((mine ? mine.character : lastCharacter) ?? "")?.name ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const run = (job: () => Promise<RaidResult>) =>
    start(async () => {
      const r = await job();
      setError(r.ok ? null : L.errors[r.error satisfies RaidError]);
      if (r.ok) router.refresh();
    });
  const typed = character.trim().toLowerCase();
  const chosen = people.find((p) => p.name.toLowerCase() === typed);
  const answer = (status: SignupStatus) => {
    if (typed && !chosen) return setError(S.unknown);
    run(() => answerRaid(raidId, status, chosen?.id ?? null));
  };
  const changed = mine !== undefined && (chosen?.id ?? null) !== mine.character;
  return (
    <section className="card-night mt-6 p-5" aria-label={S.title}>
      <h2 className="t-section">{S.title}</h2>
      {open ? (
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <label className="min-w-0 flex-[1_1_14rem] text-sm text-pale">
            {S.character}
            <input className="mt-1 w-full rounded-lg border border-felt-line bg-night-2 px-3 py-2 text-chalk" list="rd-signup-people" value={character} placeholder={L.roster.search} onChange={(e) => setCharacter(e.target.value)} autoComplete="off" />
            <datalist id="rd-signup-people">
              {people.map((p) => (
                <option key={p.id} value={p.name} />
              ))}
            </datalist>
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label={S.mine}>
            {SIGNUP_STATUSES.map((s) => (
              <button key={s} type="button" className={`btn ${mine?.status === s ? "btn-primary" : "btn-choice"}`} aria-pressed={mine?.status === s} disabled={pending} onClick={() => answer(s)}>
                {S.answers[s]}
              </button>
            ))}
          </div>
          <p className="w-full text-xs text-pale-muted">{changed ? S.changed : S.hint}</p>
        </div>
      ) : (
        <p className="mt-2 text-sm text-pale-muted">{S.closed}</p>
      )}
      {error ? <p className="alert-bad mt-3" role="alert">{error}</p> : null}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {SIGNUP_STATUSES.map((status) => {
          const list = signups.filter((s) => s.status === status);
          return (
            <div key={status} className="rd-signups" data-status={status}>
              <h3>
                {S.lists[status]} <span className="tabular-nums">({list.length})</span>
              </h3>
              <ul>
                {list.map((s) => {
                  const p = byId.get(s.character ?? "");
                  return (
                    <li key={s.user}>
                      <span className="min-w-0 flex-1 break-words">
                        {p ? <strong style={{ color: classes[p.class].ink }}>{p.name}</strong> : <em>{S.noCharacter}</em>}
                        <small>{names[s.user]}</small>
                      </span>
                      {canEdit || (open && s.user === userId) ? (
                        <button type="button" className="btn btn-ghost px-2 py-1 text-xs" aria-label={fillText(S.removeOf, { name: names[s.user] })} disabled={pending} onClick={() => run(() => removeSignup(raidId, s.user))}>
                          {L.members.remove}
                        </button>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
