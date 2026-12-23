"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createRaid, deleteRaid, updateRaid, type RaidError } from "@/lib/community/raidActions";
import type { Member } from "@/lib/community/raidQueries";
import { RAID_INSTANCES, RAID_INSTANCE_IDS, RAID_NOTE_MAX, raidPath, spacePath, type RaidRow } from "@/lib/community/raids";
import { href, type Locale } from "@/lib/i18n";
import type { RaidLabels } from "@/lib/raidLabels";
import { ConfirmButton, INPUT } from "./SpaceForms";

/** Data per <input type="datetime-local"> nel fuso di chi guarda. */
function localInput(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Stasera alle 21, o domani se sono già passate. */
function defaultWhen(): string {
  const d = new Date();
  if (d.getHours() >= 21) d.setDate(d.getDate() + 1);
  d.setHours(21, 0, 0, 0);
  return localInput(d);
}

/**
 * Crea un raid o ne modifica i dettagli. Si apre solo con un clic, quindi le date si calcolano sempre nel browser. Il raid
 * leader lo cambia solo un officer.
 */
export function RaidForm({ locale, labels: L, spaceId, members, raid, officer }: { locale: Locale; labels: RaidLabels; spaceId: string; members: Member[]; raid?: RaidRow; officer: boolean }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<RaidError | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const W = L.raids;
  if (!open) {
    return (
      <button type="button" className={`btn ${raid ? "btn-ghost" : "btn-primary"}`} onClick={() => setOpen(true)}>
        {raid ? W.edit : W.new}
      </button>
    );
  }
  const submit = (fd: FormData) =>
    start(async () => {
      const when = new Date(String(fd.get("when")));
      const input = { startsAt: Number.isNaN(when.getTime()) ? "" : when.toISOString(), leaderId: officer ? String(fd.get("leader") || "") || null : (raid?.leaderId ?? null), note: String(fd.get("note") ?? "") };
      if (raid) {
        const r = await updateRaid(raid.id, input);
        if (!r.ok) return setError(r.error);
        setOpen(false);
        router.refresh();
      } else {
        const r = await createRaid(spaceId, { ...input, instance: String(fd.get("instance")) });
        if (!r.ok) return setError(r.error);
        router.push(href(locale, raidPath(spaceId, r.id)));
      }
    });
  return (
    <form
      className="card-night w-full space-y-4 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(new FormData(e.currentTarget));
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {raid ? null : (
          <label className="block text-sm text-pale">
            {W.instance}
            <select name="instance" className={INPUT} defaultValue={RAID_INSTANCE_IDS[0]}>
              {RAID_INSTANCE_IDS.map((i) => (
                <option key={i} value={i}>
                  {RAID_INSTANCES[i].name} ({RAID_INSTANCES[i].size})
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="block text-sm text-pale">
          {W.when}
          <input type="datetime-local" name="when" className={INPUT} required defaultValue={raid ? localInput(new Date(raid.startsAt)) : defaultWhen()} />
        </label>
        {officer ? (
          <label className="block text-sm text-pale">
            {W.leader}
            <select name="leader" className={INPUT} defaultValue={raid?.leaderId ?? ""}>
              <option value="">{W.noLeader}</option>
              {members
                .filter((m) => m.role !== "member")
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
            </select>
          </label>
        ) : null}
        <label className="block text-sm text-pale">
          {W.note}
          <input name="note" className={INPUT} maxLength={RAID_NOTE_MAX} placeholder={W.noteHint} defaultValue={raid?.note ?? ""} autoComplete="off" />
        </label>
      </div>
      {error ? <p className="alert-bad" role="alert">{L.errors[error]}</p> : null}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? L.saving : raid ? W.save : W.submit}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
          {L.cancel}
        </button>
        {raid && officer ? (
          <ConfirmButton
            label={W.delete}
            ask={W.deleteAsk}
            yes={L.confirm}
            no={L.cancel}
            className="btn btn-danger ml-auto"
            disabled={pending}
            onConfirm={() =>
              start(async () => {
                const r = await deleteRaid(raid.id);
                if (r.ok) router.push(href(locale, spacePath(spaceId)));
                else setError(r.error);
              })
            }
          />
        ) : null}
      </div>
    </form>
  );
}
