import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalTime } from "@/components/LocalTime";
import { CompEditor } from "@/components/raids/CompEditor";
import { RaidForm } from "@/components/raids/RaidForm";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { classLooks } from "@/lib/community/raidLook";
import { getRaid, listCharacters, openSpace } from "@/lib/community/raidQueries";
import { RAID_INSTANCES, doubleBookings } from "@/lib/community/raids";
import { guildLabels } from "@/lib/guildLabels";
import { pageMeta, resolveLocale } from "@/lib/page";
import { raidLabels } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string; raid: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.raids} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** Un raid: dettagli e composizione. La modificano gli officer e il suo raid leader; gli altri la guardano. */
export default async function RaidPage({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const { space: spaceId, raid: raidId } = await params;
  const access = await openSpace(spaceId);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  const [found, characters] = await Promise.all([getRaid(db, space.id, raidId, space.region), listCharacters(db, space.id)]);
  if (!found) notFound();
  const { raid, week } = found;
  const L = raidLabels[locale];
  const officer = space.role === "officer";
  const canEdit = officer || (space.role === "leader" && raid.leaderId === space.userId);
  const names = new Map(space.members.map((m) => [m.id, m.name]));
  const leader = (raid.leaderId && names.get(raid.leaderId)) || "";
  const day = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const raidNames = Object.fromEntries(week.map((r) => [r.id, [day.format(new Date(r.startsAt)), r.leaderId ? names.get(r.leaderId) : "", r.note].filter(Boolean).join(" · ")]));
  return (
    <SpaceFrame locale={locale} space={space} tab="raids">
      <h2 className="font-display text-2xl font-bold text-chalk">{RAID_INSTANCES[raid.instance].name}</h2>
      <p className="mt-1 text-sm text-pale">
        <LocalTime iso={raid.startsAt} locale={locale} utcLabel="UTC" /> · {L.raids.leader}: {leader || L.raids.noLeader}
        {raid.note ? ` · ${raid.note}` : ""}
      </p>
      {canEdit ? (
        <div className="mt-4">
          <RaidForm locale={locale} labels={L} spaceId={space.id} members={space.members} raid={raid} officer={officer} />
        </div>
      ) : null}
      <div className="mt-6">
        <CompEditor
          labels={L}
          raid={raid}
          characters={characters.map((c) => ({ id: c.id, name: c.name, class: c.class, level: c.level, spec: c.spec, role: c.role, score: c.score, seenAt: c.seenAt }))}
          booked={[...doubleBookings(raid, week, space.region)]}
          raidNames={raidNames}
          leader={leader}
          canEdit={canEdit}
          classes={classLooks(locale)}
          roles={guildLabels[locale].roles}
        />
      </div>
    </SpaceFrame>
  );
}
