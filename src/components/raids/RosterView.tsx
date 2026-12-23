"use client";

import { useRouter } from "next/navigation";
import { Fragment, useState, useTransition } from "react";
import { importRoster, removeCharacter, setCharacter, type RaidError } from "@/lib/community/raidActions";
import { GUILD_CLASSES, GUILD_ROLES, type GuildClass, type GuildRole } from "@/lib/community/guilds";
import type { Character, SpaceRole } from "@/lib/community/raids";
import type { ClassLook } from "@/lib/community/raidLook";
import { fillText, type RaidLabels } from "@/lib/raidLabels";
import { ConfirmButton, INPUT } from "./SpaceForms";

const QUALITY = ["#9d9d9d", "#ffffff", "#1eff00", "#4a9bff", "#c77dff", "#ff8000"];

/** Roster: codice dell'addon da incollare, elenco con filtri, ruolo e talenti a mano, equipaggiamento al clic. */
export function RosterView({ locale, labels: L, spaceId, spaceRole, characters, classes, roles }: { locale: string; labels: RaidLabels; spaceId: string; spaceRole: SpaceRole; characters: Character[]; classes: Record<GuildClass, ClassLook>; roles: Record<GuildRole, string> }) {
  const R = L.roster;
  const canEdit = spaceRole !== "member";
  const [code, setCode] = useState("");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [query, setQuery] = useState("");
  const [cls, setCls] = useState("");
  const [role, setRole] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const failed = (error: RaidError) => setNote({ ok: false, text: L.errors[error] });

  const submit = () =>
    start(async () => {
      const r = await importRoster(spaceId, code);
      if (!r.ok) return failed(r.error);
      setCode("");
      setNote({ ok: true, text: [fillText(R.imported, { changed: r.changed, total: r.total }), r.skipped ? fillText(R.skipped, { n: r.skipped }) : ""].join(" ").trim() });
      router.refresh();
    });
  const change = (id: string, patch: Parameters<typeof setCharacter>[1]) =>
    start(async () => {
      const r = await setCharacter(id, patch);
      if (r.ok) setNote(null);
      else failed(r.error);
      router.refresh();
    });

  const q = query.trim().toLowerCase();
  const shown = characters.filter((c) => (!q || c.name.toLowerCase().includes(q)) && (!cls || c.class === cls) && (!role || (role === "none" ? !c.role : c.role === role)));
  const day = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });

  return (
    <div className="space-y-6">
      {canEdit ? (
        <form
          className="card-night p-5"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <p className="text-sm text-pale">{R.intro}</p>
          <label className="mt-3 block text-sm text-pale">
            {R.paste}
            <textarea className={`${INPUT} h-24 font-mono text-xs`} value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoComplete="off" placeholder="FMG1.R.d.…" />
          </label>
          <button type="submit" className="btn btn-primary mt-3" disabled={pending || !code.trim()}>
            {pending ? L.saving : R.submit}
          </button>
        </form>
      ) : null}
      {note ? (
        <p className={note.ok ? "alert-good" : "alert-bad"} role="status">
          {note.text}
        </p>
      ) : null}
      {!characters.length ? (
        <p className="card-night p-6 text-pale-muted">{canEdit ? R.empty : R.emptyMember}</p>
      ) : (
        <section>
          <div className="flex flex-wrap items-center gap-3">
            <input type="search" className="rd-select min-w-48 flex-1 sm:flex-none" placeholder={R.search} aria-label={R.search} value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="rd-select" aria-label={R.class} value={cls} onChange={(e) => setCls(e.target.value)}>
              <option value="">{R.allClasses}</option>
              {GUILD_CLASSES.map((c) => (
                <option key={c} value={c}>
                  {classes[c].name}
                </option>
              ))}
            </select>
            <select className="rd-select" aria-label={R.role} value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">{R.allRoles}</option>
              {GUILD_ROLES.map((r) => (
                <option key={r} value={r}>
                  {roles[r]}
                </option>
              ))}
              <option value="none">{R.noRole}</option>
            </select>
            <span className="text-sm text-pale-muted">{fillText(R.count, { n: shown.length })}</span>
          </div>
          {!shown.length ? <p className="card-night mt-4 p-6 text-pale-muted">{R.noMatch}</p> : null}
          {shown.length ? (
            <table className="rd-roster mt-4">
              <thead>
                <tr>
                  <th scope="col">{R.name}</th>
                  <th scope="col">{R.level}</th>
                  <th scope="col">{R.spec}</th>
                  <th scope="col">{R.role}</th>
                  <th scope="col">{R.score}</th>
                  <th scope="col">{R.updated}</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((c) => (
                  <Fragment key={c.id}>
                    <tr>
                      <td>
                        <button type="button" className="rd-name" style={{ color: classes[c.class].ink }} aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>
                          {c.name}
                        </button>
                        <span className="block text-xs text-pale-muted">{classes[c.class].name}</span>
                      </td>
                      <td data-label={R.level}>{c.level}</td>
                      <td data-label={R.spec}>
                        {canEdit ? (
                          <select className="rd-select" aria-label={`${R.spec}: ${c.name}`} value={c.spec} disabled={pending} onChange={(e) => change(c.id, { spec: Number(e.target.value) })}>
                            <option value={0}>{R.specUnknown}</option>
                            {classes[c.class].trees.map((t, i) => (
                              <option key={t} value={i + 1}>
                                {t}
                              </option>
                            ))}
                          </select>
                        ) : (
                          (classes[c.class].trees[c.spec - 1] ?? R.specUnknown)
                        )}
                      </td>
                      <td data-label={R.role}>
                        {canEdit ? (
                          <select className="rd-select" aria-label={`${R.role}: ${c.name}`} value={c.role ?? ""} disabled={pending} onChange={(e) => change(c.id, { role: e.target.value || null })}>
                            <option value="">{R.noRole}</option>
                            {GUILD_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {roles[r]}
                              </option>
                            ))}
                          </select>
                        ) : c.role ? (
                          roles[c.role]
                        ) : (
                          R.noRole
                        )}
                      </td>
                      <td data-label={R.score} className="font-semibold tabular-nums">
                        {c.items.length ? c.score : "–"}
                      </td>
                      <td data-label={R.updated}>{c.items.length ? day.format(new Date(c.seenAt)) : "–"}</td>
                    </tr>
                    {open === c.id ? (
                      <tr className="rd-gear-row">
                        <td colSpan={6}>
                          <h3 className="text-sm font-semibold text-chalk">{fillText(R.gear, { name: c.name })}</h3>
                          {c.items.length ? (
                            <ul className="rd-gear">
                              {c.items.map((i) => (
                                <li key={i.slot}>
                                  <span className="text-pale-muted">{R.slots[i.slot]}</span>
                                  <a href={`https://www.wowhead.com/forever/item=${i.id}`} target="_blank" rel="noopener noreferrer nofollow" style={{ color: QUALITY[i.quality] }}>
                                    {fillText(R.item, { id: i.id })}
                                  </a>
                                  <span className="tabular-nums">
                                    ilvl {i.ilvl}
                                    {i.enchant ? ` · ${fillText(R.enchant, { id: i.enchant })}` : ""}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-1 text-sm text-pale-muted">{R.noGear}</p>
                          )}
                          {spaceRole === "officer" ? (
                            <div className="mt-3">
                              <ConfirmButton
                                label={R.remove}
                                ask={`${R.remove}: ${c.name}?`}
                                yes={L.confirm}
                                no={L.cancel}
                                disabled={pending}
                                onConfirm={() =>
                                  start(async () => {
                                    const r = await removeCharacter(c.id);
                                    if (!r.ok) failed(r.error);
                                    router.refresh();
                                  })
                                }
                              />
                            </div>
                          ) : null}
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                ))}
              </tbody>
            </table>
          ) : null}
          <p className="mt-3 text-xs text-pale-muted">{R.scoreNote}</p>
        </section>
      )}
    </div>
  );
}
