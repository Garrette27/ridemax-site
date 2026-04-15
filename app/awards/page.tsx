import Image from "next/image";
import { HeroBanner } from "@/components/hero-banner";
import { getSiteContent, listPublishedAwards } from "@/lib/server/ridemax-content-repository";

export default async function AwardsPage() {
  const content = await getSiteContent();
  const awards = await listPublishedAwards();

  return (
    <main>
      <HeroBanner
        image={content.awardsPage.heroImage.src}
        title={content.awardsPage.title}
        summary={content.awardsPage.summary}
        minHeight="min-h-[24rem]"
        dark={false}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {awards.map((award) => (
              <article key={award.id} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="relative h-56">
                  <Image src={award.image} alt={award.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.16em] text-[#8d120e]">{award.year}</p>
                  <h2 className="mt-3 text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{award.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{award.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
