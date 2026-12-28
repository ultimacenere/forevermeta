import type { Metadata } from "next";
import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { RaidCalendar } from "@/components/raids/RaidCalendar";
import { RaidForm } from "@/components/raids/RaidForm";
import { SpaceClosed, SpaceFrame } from "@/components/raids/SpaceFrame";
import { listRaids, listSignups, openSpace } from "@/lib/community/raidQueries";
import { RAID_INSTANCES, raidPath, raidTitle } from "@/lib/community/raids";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLocale } from "@/lib/page";
import { fillText, raidLabels, signupLine } from "@/lib/raidLabels";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; space: string }>;

const CALENDAR_DAYS = 120;
/** Un raid resta "il prossimo" fino a tre ore dopo l'inizio: chi arriva tardi lo trova ancora in cima. */
const STILL_ON = 3 * 3600 * 1000;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const L = raidLabels[locale];
  return pageMeta(locale, "/guilds/space", `${L.tabs.home} · ${L.title}`, L.intro, undefined, { noindex: true });
}

/** La home della gilda: il prossimo raid e il calendario di tutti i raid creati. */
export default async function SpaceHome({ params }: { params: Params }) {
  const { locale, dict: d } = await resolveLocale(params);
  const access = await openSpace((await params).space);
  if (access.status !== "ok") return <SpaceClosed locale={locale} status={access.status} disabledText={d.auth.disabled} />;
  const { db, space } = access;
  const L = raidLabels[locale];
  const now = new Date().getTime();
  const raids = await listRaids(db, space.id, space.region, now, CALENDAR_DAYS);
  const next = raids.find((r) => Date.parse(r.startsAt) > now - STILL_ON);
  const signups = next ? await listSignups(db, space, [next.id]) : null;
  const names = new Map(space.members.map((m) => [m.id, m.name]));
  return (
    <SpaceFrame locale={locale} space={space} tab="home">
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        {next ? (
          <Link href={href(locale, raidPath(space.id, next.id))} className="guild-card" prefetch={false}>
            <span className="kicker text-mint">{L.home.next}</span>
            <span className="guild-card-name">{raidTitle(next)}</span>
            <LocalTime iso={next.startsAt} locale={locale} utcLabel="UTC" className="text-sm text-chalk" />
            <span className="guild-card-sub">
              {next.note ? `${RAID_INSTANCES[next.instance].name} · ` : ""}
              {L.raids.leader}: {(next.leaderId && names.get(next.leaderId)) || L.raids.noLeader} · {fillText(L.raids.seats, { n: next.slots.filter((x) => x.g > 0).length, size: RAID_INSTANCES[next.instance].size })}
            </span>
            {signups ? <span className="guild-card-sub">{signupLine(L, signups.get(next.id) ?? [], space.userId, Date.parse(next.startsAt) > now)}</span> : null}
          </Link>
        ) : (
          <p className="card-night p-6 text-pale-muted">{L.raids.empty}</p>
        )}
        {space.role === "officer" ? <RaidForm locale={locale} labels={L} spaceId={space.id} members={space.members} officer /> : null}
      </div>
      <RaidCalendar locale={locale} labels={L.home} raids={raids.map((r) => ({ id: r.id, title: raidTitle(r), instance: r.instance, startsAt: r.startsAt, href: href(locale, raidPath(space.id, r.id)) }))} />
    </SpaceFrame>
  );
}
