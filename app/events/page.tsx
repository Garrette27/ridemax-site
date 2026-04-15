import Image from "next/image";
import Link from "next/link";
import { HeroBanner } from "@/components/hero-banner";
import { SocialLinks } from "@/components/social-links";
import { getSiteContent, listPublishedEvents } from "@/lib/server/ridemax-content-repository";

function formatMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(date);
}

function buildCalendarItems(events: Awaited<ReturnType<typeof listPublishedEvents>>) {
  if (events.length === 0) {
    return [] as { label: number; inMonth: boolean; title?: string }[];
  }

  const firstEvent = new Date(events[0].startAt);
  const year = firstEvent.getUTCFullYear();
  const month = firstEvent.getUTCMonth();
  const firstDay = new Date(Date.UTC(year, month, 1));
  const startOffset = firstDay.getUTCDay();
  const startDate = new Date(Date.UTC(year, month, 1 - startOffset));

  return Array.from({ length: 35 }, (_, index) => {
    const cellDate = new Date(startDate);
    cellDate.setUTCDate(startDate.getUTCDate() + index);
    const iso = cellDate.toISOString().slice(0, 10);
    const event = events.find((item) => item.startAt.slice(0, 10) === iso);

    return {
      label: cellDate.getUTCDate(),
      inMonth: cellDate.getUTCMonth() === month,
      title: event?.title,
    };
  });
}

export default async function EventsPage() {
  const content = await getSiteContent();
  const events = await listPublishedEvents();
  const calendarItems = buildCalendarItems(events);
  const monthLabel = events.length > 0 ? formatMonthLabel(new Date(events[0].startAt)) : "Calendar";

  return (
    <main>
      <HeroBanner
        image={content.eventsPage.heroImage.src}
        title={content.eventsPage.title}
        summary={content.eventsPage.summary}
        minHeight="min-h-[22rem]"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Upcoming Events</h2>
            <p className="mt-4 text-[#4d3b37]">Stay updated on the latest rides and upcoming gatherings.</p>
          </div>

          <div className="mt-10 space-y-8">
            {events.map((event) => (
              <article key={event.id} className="grid overflow-hidden border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)] lg:grid-cols-[20rem_1fr]">
                <Link href={`/events/${event.slug}`} className="group relative block h-[22rem] overflow-hidden">
                  <Image src={event.image} alt={event.title} fill className="object-cover transition duration-500 group-hover:scale-110" sizes="20rem" />
                </Link>
                <div className="p-8">
                  <p className="text-2xl text-[#220707]">{event.teaserDate}</p>
                  <h3 className="mt-4 text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{event.title}</h3>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[#4d3b37]">{event.summary}</p>
                  <div className="mt-5">
                    <SocialLinks
                      dark
                      links={[
                        { platform: "facebook", label: "Facebook", href: event.shareLinks.facebook },
                        { platform: "x", label: "X", href: event.shareLinks.x },
                        { platform: "linkedin", label: "LinkedIn", href: event.shareLinks.linkedin }
                      ]}
                    />
                  </div>
                  <Link href={`/events/${event.slug}`} className="mt-6 inline-flex items-center bg-[#6a4d49] px-6 py-3 text-sm font-semibold text-white">
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f2efec] py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="flex items-center justify-between">
            <h2 className="text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">This Month&apos;s Event Calendar</h2>
            <p className="text-sm uppercase tracking-[0.14em] text-[#6a433d]">{monthLabel}</p>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="px-3 py-2">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {calendarItems.map((item, index) => (
              <div key={`${item.label}-${index}`} className={`min-h-24 rounded-2xl border p-3 ${item.inMonth ? "border-black/10 bg-white" : "border-transparent bg-white/35 text-black/35"}`}>
                <div className="text-sm font-semibold">{item.label}</div>
                {item.title ? <div className="mt-2 text-xs leading-5 text-[#8d120e]">{item.title}</div> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
