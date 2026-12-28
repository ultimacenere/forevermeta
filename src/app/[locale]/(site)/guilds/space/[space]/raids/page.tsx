import type { Metadata } from "next";
import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { RaidForm } from "@/components/raids/RaidForm";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { listRaids, listSignups, openSpace } from "@/lib/community/raidQueries";
import { RAID_INSTANCES, nextWeek, raidPath, raidTitle, raidWeek } from "@/lib/community/raids";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale } from "@/lib/page";
import { fillText, raidLabels, signupLine } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.raids} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** I raid dello spazio, divisi per settimana di reset. */
export default async function RaidsPage({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const access = await openSpace((await params).space);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  const L = raidLabels[locale];
  const now = new Date().getTime();
  const raids = await listRaids(db, space.id, space.region, now);
  const signups = await listSignups(db, space, raids.map((r) => r.id));
  const week = raidWeek(now, space.region);
  const next = nextWeek(week);
  const of = (from: number, to: number) => raids.filter((r) => Date.parse(r.startsAt) >= from && Date.parse(r.startsAt) < to);
  const sections = [
    { title: L.raids.thisWeek, list: of(week, next) },
    { title: L.raids.nextWeek, list: of(next, nextWeek(next)) },
    { title: L.raids.later, list: of(nextWeek(next), Infinity) },
    { title: L.raids.past, list: of(0, week).reverse() },
  ].filter((s) => s.list.length);
  const names = new Map(space.members.map((m) => [m.id, m.name]));
  return (
    <SpaceFrame locale={locale} space={space} tab="raids">
      {space.role === "officer" ? <RaidForm locale={locale} labels={L} spaceId={space.id} members={space.members} officer /> : null}
      {sections.length ? null : <p className="card-night mt-6 p-6 text-pale-muted">{L.raids.empty}</p>}
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="t-section">{s.title}</h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {s.list.map((r) => (
              <li key={r.id}>
                <Link href={href(locale, raidPath(space.id, r.id))} className="guild-card" prefetch={false}>
                  <span className="guild-card-name">{raidTitle(r)}</span>
                  <LocalTime iso={r.startsAt} locale={locale} utcLabel="UTC" className="text-sm text-chalk" />
                  <span className="guild-card-sub">
                    {r.note ? `${RAID_INSTANCES[r.instance].name} · ` : ""}
                    {L.raids.leader}: {(r.leaderId && names.get(r.leaderId)) || L.raids.noLeader}
                    <br />
                    {fillText(L.raids.seats, { n: r.slots.filter((x) => x.g > 0).length, size: RAID_INSTANCES[r.instance].size })}
                  </span>
                  {signups ? <span className="guild-card-sub">{signupLine(L, signups.get(r.id) ?? [], space.userId, Date.parse(r.startsAt) > now)}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-6 text-xs text-pale-muted">{L.raids.weekNote}</p>
    </SpaceFrame>
  );
}
