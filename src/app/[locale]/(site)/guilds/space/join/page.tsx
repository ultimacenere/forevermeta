import type { Metadata } from "next";
import { SpaceClosed } from "@/components/raids/SpaceFrame";
import { SpaceJoin } from "@/components/raids/SpaceForms";
import { pageMeta, resolveLocale, type LocaleParams } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";
import { currentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  return pageMeta(locale, "/guilds/space/join", raidLabels[locale].join.title, raidLabels[locale].intro, undefined, { noindex: true });
}

/** Il link d'invito: /guilds/space/join#<codice>. Il codice lo legge solo il browser. */
export default async function JoinSpacePage({ params }: { params: LocaleParams }) {
  const { locale, dict: d } = await resolveLocale(params);
  const L = raidLabels[locale];
  const { supabase, user } = await currentUser();
  if (!supabase) return <SpaceClosed locale={locale} status="disabled" disabledText={d.auth.disabled} />;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="t-page">{L.join.title}</h1>
      <div className="mt-6">
        <SpaceJoin locale={locale} labels={L} loggedIn={Boolean(user)} />
      </div>
    </div>
  );
}
