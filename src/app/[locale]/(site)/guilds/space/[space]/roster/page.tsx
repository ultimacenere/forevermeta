import type { Metadata } from "next";
import { RosterView } from "@/components/raids/RosterView";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { classLooks } from "@/lib/community/raidLook";
import { listCharacters, openSpace } from "@/lib/community/raidQueries";
import { guildLabels } from "@/lib/guildLabels";
import { pageMeta, resolveLocale } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.roster} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** Roster dello spazio. */
export default async function RosterPage({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const access = await openSpace((await params).space);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  return (
    <SpaceFrame locale={locale} space={space} tab="roster">
      <RosterView locale={locale} labels={raidLabels[locale]} spaceId={space.id} spaceRole={space.role} characters={await listCharacters(db, space.id)} classes={classLooks(locale)} roles={guildLabels[locale].roles} />
    </SpaceFrame>
  );
}
