"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteSpace, removeMember, resetInvite, setMemberRole, type RaidError, type RaidResult } from "@/lib/community/raidActions";
import type { Space } from "@/lib/community/raidQueries";
import { SPACE_ROLES } from "@/lib/community/raids";
import { href, type Locale } from "@/lib/i18n";
import { fillText, type RaidLabels } from "@/lib/raidLabels";
import { useMounted } from "@/lib/useMounted";
import { ConfirmButton, INPUT } from "./SpaceForms";

/** Membri: link d'invito, ruoli, uscita, eliminazione dello spazio (solo chi l'ha creato). */
export function MembersView({ locale, labels: L, space, invite }: { locale: Locale; labels: RaidLabels; space: Space; invite: string | null }) {
  const [error, setError] = useState<RaidError | null>(null);
  const [copied, setCopied] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();
  const mounted = useMounted();
  const M = L.members;
  const officer = space.role === "officer";
  const run = (job: () => Promise<RaidResult>, then?: () => void) =>
    start(async () => {
      const r = await job();
      setError(r.ok ? null : r.error);
      if (r.ok && then) then();
      else router.refresh();
    });
  const leave = () => router.push(href(locale, "/guilds/space"));
  const link = mounted && invite ? `${window.location.origin}${href(locale, "/guilds/space/join")}#${invite}` : "";
  return (
    <div className="space-y-6">
      {error ? <p className="alert-bad" role="alert">{L.errors[error]}</p> : null}
      {officer && invite ? (
        <section className="card-night p-5">
          <h2 className="t-section">{M.invite}</h2>
          <p className="mt-1 text-sm text-pale-muted">{M.inviteHint}</p>
          <input className={`${INPUT} text-sm`} readOnly value={link} aria-label={M.invite} onFocus={(e) => e.target.select()} />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(link);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2500);
                } catch {
                  window.prompt(M.copy, link);
                }
              }}
            >
              {copied ? M.copied : M.copy}
            </button>
            <ConfirmButton label={M.reset} ask={M.resetHint} yes={M.reset} no={L.cancel} className="btn btn-ghost" disabled={pending} onConfirm={() => run(() => resetInvite(space.id))} />
          </div>
        </section>
      ) : null}
      <section className="card-night p-5">
        <h2 className="t-section">{M.list}</h2>
        <p className="mt-1 text-sm text-pale-muted">{M.rolesHelp}</p>
        <ul className="mt-3 divide-y divide-felt-line">
          {space.members.map((m) => {
            const owner = m.id === space.owner;
            return (
              <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className="min-w-0 flex-1 break-words text-chalk">
                  {m.name}
                  {owner ? <span className="ml-2 text-xs text-pale-muted">{M.owner}</span> : null}
                </span>
                {officer && !owner ? (
                  <select className="rd-select" aria-label={`${L.roster.role}: ${m.name}`} value={m.role} disabled={pending} onChange={(e) => run(() => setMemberRole(space.id, m.id, e.target.value))}>
                    {SPACE_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {L.spaceRoles[r]}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="text-sm text-pale-muted">{L.spaceRoles[m.role]}</span>
                )}
                {!owner && m.id === space.userId ? <ConfirmButton label={M.leave} ask={M.leaveAsk} yes={M.yes} no={L.cancel} disabled={pending} onConfirm={() => run(() => removeMember(space.id, m.id), leave)} /> : null}
                {officer && !owner && m.id !== space.userId ? <ConfirmButton label={M.remove} ask={fillText(M.removeAsk, { name: m.name })} yes={M.yes} no={L.cancel} disabled={pending} onConfirm={() => run(() => removeMember(space.id, m.id))} /> : null}
              </li>
            );
          })}
        </ul>
      </section>
      {space.owner === space.userId ? <ConfirmButton label={M.deleteSpace} ask={M.deleteAsk} yes={L.confirm} no={L.cancel} className="btn btn-danger" disabled={pending} onConfirm={() => run(() => deleteSpace(space.id), leave)} /> : null}
    </div>
  );
}
