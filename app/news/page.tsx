import Image from "next/image";
import { HeroBanner } from "@/components/hero-banner";
import { getSiteContent, listPublishedNews } from "@/lib/server/ridemax-content-repository";

export default async function NewsPage() {
  const content = await getSiteContent();
  const newsItems = await listPublishedNews();

  return (
    <main>
      <HeroBanner
        image={content.newsPage.heroImage.src}
        title={content.newsPage.title}
        summary={content.newsPage.summary}
        minHeight="min-h-[24rem]"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {newsItems.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="relative h-60">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <h2 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{item.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
