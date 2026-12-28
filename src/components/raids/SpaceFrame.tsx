import Link from "next/link";
import type { ReactNode } from "react";
import { LoginWithReturn } from "@/components/builds/BuildExtras";
import type { Space, SpaceAccess } from "@/lib/community/raidQueries";
import { spacePath } from "@/lib/community/raids";
import { guildLabels } from "@/lib/guildLabels";
import { href, type Locale } from "@/lib/i18n";
import { raidLabels } from "@/lib/raidLabels";

/** Le schermate di chi non può aprire lo spazio: account spenti, accesso, non attivo, non ne fa parte. */
export function SpaceClosed({ locale, status, disabledText }: { locale: Locale; status: Exclude<SpaceAccess["status"], "ok">; disabledText: string }) {
  const L = raidLabels[locale];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="t-page">{L.title}</h1>
      <div className="card-night mt-6 p-6">
        <p className="text-chalk">{status === "disabled" ? disabledText : status === "login" ? L.loginNeeded : status === "unavailable" ? L.unavailable : L.none}</p>
        <div className="mt-4">
          {status === "login" ? (
            <LoginWithReturn loginPath={href(locale, "/login")} label={L.login} />
          ) : (
            <Link href={href(locale, "/guilds/space")} className="btn btn-ghost" prefetch={false}>
              {L.back}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/** Testata comune delle schermate di uno spazio: nome, mio ruolo, schede. */
export function SpaceFrame({ locale, space, tab, children }: { locale: Locale; space: Space; tab: "home" | "raids" | "teams" | "roster" | "members"; children: ReactNode }) {
  const L = raidLabels[locale];
  const tabs = [
    { id: "home", path: spacePath(space.id) },
    { id: "raids", path: spacePath(space.id, "/raids") },
    { id: "teams", path: spacePath(space.id, "/teams") },
    { id: "roster", path: spacePath(space.id, "/roster") },
    { id: "members", path: spacePath(space.id, "/members") },
  ] as const;
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link href={href(locale, "/guilds/space")} className="kicker text-mint" prefetch={false}>
        {L.title}
      </Link>
      <h1 className="t-page mt-2">{space.name}</h1>
      <p className="mt-1 text-sm text-pale-muted">
        {guildLabels[locale].regions[space.region]} · {L.spaceRoles[space.role]}
      </p>
      <nav className="rd-tabs" aria-label={space.name}>
        {tabs.map((t) => (
          <Link key={t.id} href={href(locale, t.path)} className="rd-tab" aria-current={t.id === tab ? "page" : undefined} prefetch={false}>
            {L.tabs[t.id]}
          </Link>
        ))}
      </nav>
      <div className="mt-6">{children}</div>
    </div>
  );
}
