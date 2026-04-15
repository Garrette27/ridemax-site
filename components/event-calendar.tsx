import { buildCalendarMonth, formatMonthLabel } from "@/lib/calendar";
import type { EventItem } from "@/lib/marketing-types";

type EventCalendarProps = {
  year: number;
  month: number;
  items: EventItem[];
  todayIso?: string;
};

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function EventCalendar({
  year,
  month,
  items,
  todayIso,
}: EventCalendarProps) {
  const days = buildCalendarMonth(year, month, items, todayIso);

  return (
    <section className="rounded-[2rem] border border-black/8 bg-white p-6 shadow-[0_20px_60px_rgba(17,16,14,0.08)] sm:p-8">
      <div className="flex flex-col gap-4 border-b border-black/8 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[#8a4a36]">
            This Month&apos;s Events
          </p>
          <h2 className="mt-3 font-[family:var(--font-title)] text-4xl uppercase leading-none text-[#151311]">
            {formatMonthLabel(year, month)}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-stone-600">
          Manual data for now, but already shaped so a future internal admin can own
          the event list, recurring schedules, and award announcements.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
        {weekdayLabels.map((weekday) => (
          <div key={weekday} className="py-2">
            {weekday}
          </div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2">
        {days.map((day) => (
          <div
            key={day.iso}
            className={`min-h-28 rounded-3xl border p-3 text-left transition sm:min-h-32 ${
              day.inMonth
                ? "border-black/8 bg-[#f8f3ee]"
                : "border-transparent bg-stone-100/60 text-stone-400"
            } ${day.events.length > 0 ? "shadow-[inset_0_0_0_1px_rgba(237,84,42,0.18)]" : ""}`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-sm font-semibold ${
                  day.isToday
                    ? "rounded-full bg-[#ed542a] px-2 py-1 text-white"
                    : day.inMonth
                      ? "text-stone-700"
                      : "text-stone-400"
                }`}
              >
                {day.label}
              </span>
              {day.events.length > 0 ? (
                <span className="rounded-full bg-[#ed542a]/12 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#8a4a36]">
                  {day.events.length} event
                </span>
              ) : null}
            </div>

            <div className="mt-3 space-y-2">
              {day.events.map((event) => (
                <div key={event.title} className="rounded-2xl bg-white px-3 py-2 text-xs text-stone-700">
                  <p className="font-semibold text-[#151311]">{event.title}</p>
                  <p className="mt-1 text-stone-500">{event.location}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
