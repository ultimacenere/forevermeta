import type { Metadata } from "next";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { TeamsView } from "@/components/raids/TeamsView";
import { classLooks } from "@/lib/community/raidLook";
import { listCharacters, listTeams, openSpace } from "@/lib/community/raidQueries";
import { pageMeta, resolveLocale } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.teams} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** I team della gilda: elenchi di personaggi da cui partire per comporre un raid. */
export default async function TeamsPage({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const access = await openSpace((await params).space);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  const L = raidLabels[locale];
  const [teams, characters] = await Promise.all([listTeams(db, space.id), listCharacters(db, space.id)]);
  return (
    <SpaceFrame locale={locale} space={space} tab="teams">
      {teams ? (
        <TeamsView labels={L} spaceId={space.id} teams={teams} people={characters.map((c) => ({ id: c.id, name: c.name, class: c.class, level: c.level, score: c.score }))} classes={classLooks(locale)} canEdit={space.role === "officer"} />
      ) : (
        <p className="card-night p-6 text-pale-muted">{L.teams.inactive}</p>
      )}
    </SpaceFrame>
  );
}
