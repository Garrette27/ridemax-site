import Image from "next/image";
import Link from "next/link";
import { HeroBanner } from "@/components/hero-banner";
import { getSiteContent } from "@/lib/server/ridemax-content-repository";

export default async function ProductsPage() {
  const content = await getSiteContent();

  return (
    <main>
      <HeroBanner
        image={content.productsPage.heroImage.src}
        title={content.productsPage.title}
        summary={content.productsPage.summary}
        minHeight="min-h-[30rem]"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="max-w-3xl text-center md:mx-auto">
            <h2 className="text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Browse by Category</h2>
            <p className="mt-4 text-base leading-8 text-[#4d3b37]">
              Hover the products menu from the header or use the category cards below to route directly into tires, rims, and accessories.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {content.productCategories.map((category) => (
              <article key={category.slug} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="relative h-72 overflow-hidden">
                  <Image src={category.featuredImage} alt={category.name} fill className="object-cover transition duration-500 hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <h3 className="text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{category.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{category.description}</p>
                  <Link href={`/products/${category.slug}`} className="mt-5 inline-flex items-center bg-[#1d1d1d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
                    View More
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
