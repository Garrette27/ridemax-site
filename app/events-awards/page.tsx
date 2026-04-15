import Image from "next/image";
import Link from "next/link";
import { HeroBanner } from "@/components/hero-banner";
import { getSiteContent, pickOrderedProjects } from "@/lib/server/ridemax-content-repository";

export default async function EventsAwardsPage() {
  const content = await getSiteContent();
  const projects = pickOrderedProjects(content.projectFeatures);

  return (
    <main>
      <HeroBanner
        image={content.eventsAwardsPage.heroImage.src}
        title={content.eventsAwardsPage.title}
        summary={content.eventsAwardsPage.summary}
        minHeight="min-h-[24rem]"
        dark={false}
      >
        <div className="rounded-[1.75rem] bg-white/80 px-6 py-5 shadow-[0_16px_30px_rgba(0,0,0,0.06)]">
          <p className="text-2xl font-semibold uppercase tracking-[0.12em] text-[#220707]">Welcome</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-[#4d3b37]">
            Explore project-style highlights with alternating media and copy blocks that match the structure from the Wix reference page.
          </p>
        </div>
      </HeroBanner>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="space-y-14">
            {projects.map((project, index) => {
              const reverse = index % 2 === 1;

              return (
                <article key={project.id} className="border-b border-black/20 pb-14 last:border-b-0 last:pb-0">
                  <div className={`grid items-center gap-10 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
                    <div className="relative h-[18rem] overflow-hidden rounded-sm bg-[#f2efec] sm:h-[22rem]">
                      <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                    </div>
                    <div className="max-w-lg">
                      <p className="text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{project.numberLabel}</p>
                      <h2 className="mt-3 text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{project.title}</h2>
                      <p className="mt-5 text-base leading-8 text-[#4d3b37]">{project.summary}</p>
                      <Link href={project.href} className="mt-6 inline-flex items-center bg-[#58413d] px-5 py-2.5 text-sm font-semibold text-white">
                        View More
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
