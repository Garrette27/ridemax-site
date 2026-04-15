import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/hero-banner";
import { findProductCategory, listProductCategories } from "@/lib/server/ridemax-content-repository";

type ProductCategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const categories = await listProductCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: ProductCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await findProductCategory(slug);

  return {
    title: category ? category.name : "Category Not Found",
    description: category?.description,
  };
}

export default async function ProductCategoryPage({ params }: ProductCategoryPageProps) {
  const { slug } = await params;
  const category = await findProductCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <main>
      <HeroBanner
        image={category.heroImage.src}
        title={category.heroTitle}
        summary={category.heroSummary}
        minHeight="min-h-[26rem]"
        align="left"
      >
        <Link href="/products" className="inline-flex rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
          Back to Products
        </Link>
      </HeroBanner>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <div className="max-w-3xl">
            <h2 className="text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{category.name}</h2>
            <p className="mt-4 text-base leading-8 text-[#4d3b37]">{category.description}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {category.items.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <div className="relative h-64 overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-6">
                  <h3 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-black/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5f4742]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
