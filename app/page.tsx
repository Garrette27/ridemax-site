import Image from "next/image";
import Link from "next/link";
import { HeroBanner } from "@/components/hero-banner";
import {
  getSiteContent,
  pickFeaturedCategories,
  pickFeaturedEvents,
  pickFeaturedNews,
} from "@/lib/server/ridemax-content-repository";

export default async function HomePage() {
  const content = await getSiteContent();
  const featuredCategories = pickFeaturedCategories(content.productCategories);
  const featuredNews = pickFeaturedNews(content.newsItems);
  const featuredEvents = pickFeaturedEvents(content.events);
  const browseTiles = [
    { label: "Tires", href: "/products/tires" },
    { label: "Rims", href: "/products/rims" },
    { label: "Off road Accessories", href: "/products/accessories" },
    { label: "Brake kits", href: "/products/accessories" },
    { label: "Suspension", href: "/products/accessories" },
    { label: "Air Freshener", href: "/products/accessories" },
  ];

  return (
    <main>
      <HeroBanner
        image={content.home.heroImage.src}
        title={content.home.heroTitle}
        summary={content.home.heroSummary}
        minHeight="min-h-[38rem]"
        dark
      />

      <section className="border-b border-black/10 bg-white py-5">
        <div className="mx-auto grid max-w-[118rem] grid-cols-2 gap-3 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 xl:px-8">
          {content.brands.map((brand) => (
            <div key={brand.label} className="flex items-center justify-center rounded-full border border-black/10 px-4 py-3 text-center text-sm font-semibold text-[#220707]">
              {brand.label}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[70rem] px-6 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#220707]">{content.home.browseTitle}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {browseTiles.map((tile) => (
              <Link key={tile.label} href={tile.href} className="rounded-2xl border border-black/15 bg-white px-4 py-10 text-center shadow-[0_10px_25px_rgba(26,17,16,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(26,17,16,0.12)]">
                <span className="text-lg font-semibold text-[#4b3b38]">{tile.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[66rem] px-6 md:px-10">
          <p className="text-sm uppercase tracking-[0.16em] text-[#220707]">Featured Brand of the Month</p>
          <h2 className="mt-4 text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{content.home.brandSpotlightTitle}</h2>
          <p className="mt-3 text-lg text-[#4d3b37]">{content.home.brandSpotlightSummary}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredCategories.map((category) => (
              <article key={category.slug} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="relative h-64 overflow-hidden">
                  <Image src={category.featuredImage} alt={category.name} fill className="object-cover transition duration-500 hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-5">
                  <h3 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{category.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#4d3b37]">{category.description}</p>
                  <Link href={`/products/${category.slug}`} className="mt-5 inline-flex items-center rounded-full bg-[#8d120e] px-5 py-2.5 text-sm font-semibold text-white">
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f1efed] py-16">
        <div className="mx-auto max-w-[70rem] px-6 md:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{content.home.whatsNewTitle}</h2>
              <p className="mt-3 max-w-xl text-[#4d3b37]">{content.home.whatsNewSummary}</p>
            </div>
            <Link href="/news" className="inline-flex items-center gap-3 rounded-full bg-[#b80d08] px-6 py-3 text-sm font-semibold text-white">
              See More
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredNews.map((story) => (
              <article key={story.id} className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="p-5">
                  <h3 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{story.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{story.excerpt}</p>
                  <Link href="/news" className="mt-4 inline-flex text-sm font-semibold text-[#220707] underline underline-offset-2">
                    Read more
                  </Link>
                </div>
                <div className="relative h-48 overflow-hidden">
                  <Image src={story.image} alt={story.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4f1] py-16">
        <div className="mx-auto max-w-[70rem] px-6 md:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{content.home.upcomingEventsTitle}</h2>
              <p className="mt-3 max-w-xl text-[#4d3b37]">{content.home.upcomingEventsSummary}</p>
            </div>
            <Link href="/events" className="inline-flex items-center gap-3 rounded-full bg-[#b80d08] px-6 py-3 text-sm font-semibold text-white">
              See More
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredEvents.map((event) => (
              <article key={event.id} className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="group relative h-72 overflow-hidden">
                  <Image src={event.image} alt={event.title} fill className="object-cover transition duration-500 group-hover:scale-110" sizes="(min-width: 1024px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.12em] text-[#7c5b56]">{event.teaserDate}</p>
                  <h3 className="mt-3 text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{event.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{event.summary}</p>
                  <Link href={`/events/${event.slug}`} className="mt-5 inline-flex items-center rounded-full bg-[#6b4d48] px-5 py-2.5 text-sm font-semibold text-white">
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
