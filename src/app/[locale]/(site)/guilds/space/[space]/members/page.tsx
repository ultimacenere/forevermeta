import type { Metadata } from "next";
import { MembersView } from "@/components/raids/MembersView";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { getInvite, openSpace } from "@/lib/community/raidQueries";
import { pageMeta, resolveLocale } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.members} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** Chi è nello spazio, ruoli e link d'invito. */
export default async function MembersPage({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const access = await openSpace((await params).space);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  return (
    <SpaceFrame locale={locale} space={space} tab="members">
      <MembersView locale={locale} labels={raidLabels[locale]} space={space} invite={space.role === "officer" ? await getInvite(db, space.id) : null} />
    </SpaceFrame>
  );
}
