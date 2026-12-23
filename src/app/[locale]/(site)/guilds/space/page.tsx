import type { Metadata } from "next";
import Link from "next/link";
import { SpaceClosed } from "@/components/raids/SpaceFrame";
import { SpaceCreate } from "@/components/raids/SpaceForms";
import { listMySpaces } from "@/lib/community/raidQueries";
import { spacePath } from "@/lib/community/raids";
import { guildLabels } from "@/lib/guildLabels";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";
import { currentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMeta(locale, "/guilds/space", raidLabels[locale].title, raidLabels[locale].intro, undefined, { noindex: true });
}

/** I miei Spazi Gilda e il modulo per crearne uno. */
export default async function SpacesPage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const L = raidLabels[locale];
  const { supabase, user } = await currentUser();
  if (!supabase) return <SpaceClosed locale={locale} status="disabled" disabledText={d.auth.disabled} />;
  if (!user) return <SpaceClosed locale={locale} status="login" disabledText={d.auth.disabled} />;
  const { spaces, unavailable } = await listMySpaces(supabase, user.id);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="kicker text-mint">{d.nav.guilds}</p>
      <h1 className="t-page mt-2">{L.title}</h1>
      <p className="mt-4 text-chalk-muted">{L.intro}</p>
      {unavailable ? (
        <p className="card-night mt-8 p-6 text-pale-muted">{L.unavailable}</p>
      ) : (
        <div className="mt-8 space-y-8">
          <section>
            <h2 className="t-section">{L.mine}</h2>
            {spaces.length ? (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {spaces.map((s) => (
                  <li key={s.id}>
                    <Link href={href(locale, spacePath(s.id))} className="guild-card" prefetch={false}>
                      <span className="guild-card-name">{s.name}</span>
                      <span className="guild-card-sub">
                        {guildLabels[locale].regions[s.region]} · {L.spaceRoles[s.role]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-pale-muted">{L.noneMine}</p>
            )}
          </section>
          <SpaceCreate locale={locale} labels={L} regions={guildLabels[locale].regions} />
        </div>
      )}
    </div>
  );
}
