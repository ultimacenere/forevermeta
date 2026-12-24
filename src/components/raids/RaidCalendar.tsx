"use client";

import Link from "next/link";
import { useState } from "react";
import { monthDays } from "@/lib/community/raids";
import type { Locale } from "@/lib/i18n";
import type { RaidLabels } from "@/lib/raidLabels";
import { useMounted } from "@/lib/useMounted";

export type CalendarRaid = { id: string; title: string; instance: string; startsAt: string; href: string };

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/**
 * Il calendario dei raid, un mese per volta, nel fuso di chi guarda: per questo si disegna solo nel browser. Sul telefono
 * diventa l'elenco dei soli giorni con un raid (raids.css).
 */
export function RaidCalendar({ locale, labels: L, raids }: { locale: Locale; labels: RaidLabels["home"]; raids: CalendarRaid[] }) {
  const mounted = useMounted();
  const [shift, setShift] = useState(0);
  if (!mounted) return <div className="rd-cal mt-8 min-h-96" aria-hidden />;
  const today = new Date();
  const first = new Date(today.getFullYear(), today.getMonth() + shift, 1);
  const days = monthDays(first.getFullYear(), first.getMonth());
  const byDay = new Map<string, CalendarRaid[]>();
  for (const r of raids) {
    const k = dayKey(new Date(r.startsAt));
    byDay.set(k, [...(byDay.get(k) ?? []), r]);
  }
  const month = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(first);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const long = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" });
  const hour = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" });
  const none = !days.some((d) => d.getMonth() === first.getMonth() && byDay.has(dayKey(d)));
  return (
    <section className="rd-cal mt-8" aria-label={L.calendar}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="t-section mr-auto first-letter:uppercase" aria-live="polite">
          {month}
        </h2>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => setShift(shift - 1)} aria-label={L.prevMonth}>
            ←
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setShift(0)} disabled={shift === 0}>
            {L.today}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setShift(shift + 1)} aria-label={L.nextMonth}>
            →
          </button>
        </div>
      </div>
      <div className="rd-cal-week" aria-hidden>
        {days.slice(0, 7).map((d) => (
          <span key={d.getDay()}>{weekday.format(d)}</span>
        ))}
      </div>
      <ol className="rd-cal-days">
        {days.map((d) => {
          const list = byDay.get(dayKey(d)) ?? [];
          const isToday = dayKey(d) === dayKey(today);
          return (
            <li key={dayKey(d)} data-out={d.getMonth() !== first.getMonth() || undefined} data-empty={!list.length || undefined} aria-current={isToday ? "date" : undefined}>
              <time className="rd-cal-num" dateTime={`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`}>
                <span className="rd-cal-short">{d.getDate()}</span>
                <span className="rd-cal-long">{long.format(d)}</span>
              </time>
              {list.map((r) => (
                <Link key={r.id} href={r.href} className="rd-cal-raid" data-instance={r.instance} prefetch={false}>
                  <span>{hour.format(new Date(r.startsAt))}</span> {r.title}
                </Link>
              ))}
            </li>
          );
        })}
      </ol>
      {none ? <p className="rd-cal-none">{L.noneMonth}</p> : null}
    </section>
  );
}
