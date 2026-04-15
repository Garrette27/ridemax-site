import { ContactForm } from "@/components/contact-form";
import { HeroBanner } from "@/components/hero-banner";
import { MapEmbed } from "@/components/map-embed";
import { SocialLinks } from "@/components/social-links";
import { getSiteContent } from "@/lib/server/ridemax-content-repository";

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <main id="top">
      <HeroBanner
        image={content.aboutPage.heroImage.src}
        title={content.aboutPage.title}
        summary={content.aboutPage.summary}
        minHeight="min-h-[30rem]"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {content.aboutPage.storyCards.map((card) => (
              <article key={card.title} className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_12px_30px_rgba(28,20,19,0.06)]">
                <h2 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{card.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{card.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ef] py-16">
        <div className="mx-auto grid max-w-[72rem] gap-8 rounded-[2rem] bg-white px-6 py-8 shadow-[0_18px_44px_rgba(31,20,19,0.08)] md:px-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[#6a433d]">Get In Touch</p>
            <h2 className="mt-3 text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Let&apos;s Connect</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#4d3b37]">{content.contact.intro}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#220707]">Address</p>
                <p className="mt-2 whitespace-pre-line text-[#4d3b37]">{content.contact.address}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#220707]">Phone</p>
                <p className="mt-2 text-[#4d3b37]">{content.contact.phone}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#220707]">Email</p>
                <p className="mt-2 text-[#4d3b37]">{content.contact.email}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#220707]">Social Media</p>
                <div className="mt-3">
                  <SocialLinks links={content.contact.socials} dark />
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="bg-white">
        <MapEmbed query={content.contact.mapQuery} className="border-x-0 border-b-0 border-t border-black/10" />
      </section>
    </main>
  );
}
