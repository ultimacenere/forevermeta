"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore, useTransition } from "react";
import { LoginWithReturn } from "@/components/builds/BuildExtras";
import { createSpace, joinSpace, type RaidError } from "@/lib/community/raidActions";
import { GUILD_REGIONS, type GuildRegion } from "@/lib/community/guilds";
import { SPACE_NAME, spacePath } from "@/lib/community/raids";
import { href, type Locale } from "@/lib/i18n";
import type { RaidLabels } from "@/lib/raidLabels";

export const INPUT = "mt-1 w-full rounded-lg border border-felt-line bg-night-2 px-3 py-2 text-chalk";

/** Crea uno spazio: nome e regione, nient'altro. */
export function SpaceCreate({ locale, labels: L, regions }: { locale: Locale; labels: RaidLabels; regions: Record<GuildRegion, string> }) {
  const [name, setName] = useState("");
  const [region, setRegion] = useState<GuildRegion>("eu");
  const [error, setError] = useState<RaidError | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <form
      className="card-night space-y-4 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await createSpace(name, region);
          if (r.ok) router.push(href(locale, spacePath(r.id, "/roster")));
          else setError(r.error);
        });
      }}
    >
      <h2 className="t-section">{L.create.title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-pale">
          {L.create.name}
          <input className={INPUT} value={name} onChange={(e) => setName(e.target.value)} minLength={SPACE_NAME.min} maxLength={SPACE_NAME.max} required autoComplete="off" />
        </label>
        <label className="block text-sm text-pale">
          {L.create.region}
          <select className={INPUT} value={region} onChange={(e) => setRegion(e.target.value as GuildRegion)}>
            {GUILD_REGIONS.map((r) => (
              <option key={r} value={r}>
                {regions[r]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? <p className="alert-bad" role="alert">{L.errors[error]}</p> : null}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? L.saving : L.create.submit}
      </button>
    </form>
  );
}

const TOKEN_RE = /^[0-9a-f]{32}$/;
const TOKEN_KEY = "fm-guild-invite";

/**
 * Il codice dell'invito: quello dopo il "#", oppure l'ultimo aperto in questo browser (il link d'accesso via email apre una scheda nuova). Il "#" si perde con il tasto
 * "Accedi" dell'header e con il cambio di lingua (24/12/2026: un link buono risultava "non più valido" dopo l'accesso).
 */
function readToken(): string {
  const hash = window.location.hash.slice(1).trim().toLowerCase();
  try {
    if (TOKEN_RE.test(hash)) window.localStorage.setItem(TOKEN_KEY, hash);
    else if (!hash) return window.localStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    // memoria del browser bloccata: resta il codice nell'indirizzo
  }
  return hash;
}

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/**
 * Entrare con il link d'invito. Il codice sta dopo il "#": non arriva al server, ai log né alle statistiche. Si entra solo
 * con il clic, mai aprendo la pagina.
 */
export function SpaceJoin({ locale, labels: L, loggedIn }: { locale: Locale; labels: RaidLabels; loggedIn: boolean }) {
  const token = useSyncExternalStore(subscribe, readToken, () => null);
  const [error, setError] = useState<RaidError | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  if (token === null) return null;
  if (!TOKEN_RE.test(token)) return <p className="alert-bad">{L.join.incomplete}</p>;
  if (!loggedIn) {
    return (
      <div className="card-night p-6">
        <p className="mb-4 text-chalk">{L.loginNeeded}</p>
        <LoginWithReturn loginPath={href(locale, "/login")} label={L.login} />
      </div>
    );
  }
  return (
    <div className="card-night space-y-4 p-6">
      <p className="text-chalk">{L.join.text}</p>
      {error ? <p className="alert-bad" role="alert">{L.errors[error]}</p> : null}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="btn btn-primary"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await joinSpace(token);
              if (r.ok) router.push(href(locale, spacePath(r.id)));
              else setError(r.error);
            })
          }
        >
          {pending ? L.saving : L.join.submit}
        </button>
        <Link href={href(locale, "/guilds/space")} className="btn btn-ghost" prefetch={false}>
          {L.cancel}
        </Link>
      </div>
    </div>
  );
}

/** Conferma in pagina: il primo clic chiede, il secondo fa. */
export function ConfirmButton({ label, ask, yes, no, className = "btn btn-danger px-3 py-1.5 text-xs", disabled, onConfirm }: { label: string; ask: string; yes: string; no: string; className?: string; disabled?: boolean; onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button type="button" className={className} disabled={disabled} onClick={() => setOpen(true)}>
        {label}
      </button>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm text-chalk" role="group" aria-label={ask}>
      {ask}
      <button
        type="button"
        className="btn btn-danger-solid px-3 py-1.5 text-xs"
        disabled={disabled}
        onClick={() => {
          setOpen(false);
          onConfirm();
        }}
      >
        {yes}
      </button>
      <button type="button" className="btn btn-ghost px-3 py-1.5 text-xs" onClick={() => setOpen(false)}>
        {no}
      </button>
    </span>
  );
}
