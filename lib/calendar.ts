import type { EventItem } from "@/lib/marketing-types";

export type CalendarDay = {
  iso: string;
  label: number;
  inMonth: boolean;
  isToday: boolean;
  events: EventItem[];
};

function toIso(date: Date) {
  const year = date.getUTCFullYear();
  const month = `${date.getUTCMonth() + 1}`.padStart(2, "0");
  const day = `${date.getUTCDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Builds a full month grid including leading and trailing days so the page can
 * render a stable calendar without exposing date math to the UI layer.
 */
export function buildCalendarMonth(
  year: number,
  month: number,
  items: EventItem[],
  todayIso?: string,
): CalendarDay[] {
  const firstDay = new Date(Date.UTC(year, month - 1, 1));
  const startOffset = firstDay.getUTCDay();
  const startDate = new Date(Date.UTC(year, month - 1, 1 - startOffset));

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);

    const iso = toIso(date);

    return {
      iso,
      label: date.getUTCDate(),
      inMonth: date.getUTCMonth() === month - 1,
      isToday: iso === todayIso,
      events: items.filter((item) => item.date === iso),
    };
  });
}

export function formatMonthLabel(year: number, month: number) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatEventDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
