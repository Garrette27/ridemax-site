import Link from "next/link";
import { CategoryArt } from "@/components/category-art";
import { MarketingHero } from "@/components/marketing-hero";
import type { ProductCategory } from "@/lib/marketing-types";

type ProductCategoryPageProps = {
  category: ProductCategory;
  supportingBrands: string[];
  explanation: {
    title: string;
    summary: string;
  };
  lineupTitle: string;
};

/**
 * Renders a category landing page from the shared product content model so the
 * route files can stay tiny and later point at repository or database data with minimal churn.
 */
export function ProductCategoryPage({
  category,
  supportingBrands,
  explanation,
  lineupTitle,
}: ProductCategoryPageProps) {
  return (
    <main>
      <MarketingHero
        eyebrow={category.eyebrow}
        title={category.name}
        description={category.heroDescription}
        actions={[
          { label: "Back to Products", href: "/products", variant: "ghost" },
          { label: "See Events", href: "/events" },
        ]}
        stats={[
          { value: category.shortLabel, label: "Category code" },
          { value: "JSON seed", label: "Catalog source" },
          { value: "API-ready", label: "Backend path" },
        ]}
        panel={
          <div className="w-full rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-stone-300">
                  Featured Category
                </p>
                <h2 className="mt-3 font-[family:var(--font-title)] text-4xl uppercase leading-none">
                  {category.name}
                </h2>
              </div>
              <CategoryArt kind={category.icon} className="h-20 w-20 text-[#ed542a]" />
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-stone-300">
              {category.highlights.map((highlight) => (
                <li key={highlight} className="rounded-2xl border border-white/8 bg-black/10 px-4 py-3">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="bg-[#f4ece2] py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div className="rounded-[2rem] border border-black/8 bg-white p-8 shadow-[0_20px_60px_rgba(17,16,14,0.08)]">
            <p className="text-sm uppercase tracking-[0.28em] text-[#8a4a36]">
              Why this page is built this way
            </p>
            <h2 className="mt-4 font-[family:var(--font-title)] text-4xl uppercase leading-none text-[#151311]">
              {explanation.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-stone-600">
              {explanation.summary}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {supportingBrands.map((brand) => (
              <div
                key={brand}
                className="rounded-[1.75rem] border border-black/8 bg-[#151311] px-5 py-6 text-center shadow-[0_20px_60px_rgba(17,16,14,0.12)]"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-stone-500">
                  Partner Brand
                </p>
                <p className="mt-3 font-[family:var(--font-title)] text-3xl uppercase text-stone-100">
                  {brand}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.28em] text-[#8a4a36]">
              Featured Lineup
            </p>
            <h2 className="mt-4 font-[family:var(--font-title)] text-5xl uppercase leading-none text-[#151311]">
              {lineupTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {category.lineup.map((item, index) => (
              <article
                key={item.name}
                className="rounded-[2rem] border border-black/8 bg-[#f8f3ee] p-7 shadow-[0_20px_60px_rgba(17,16,14,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#151311] px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-100">
                    0{index + 1}
                  </span>
                  <CategoryArt kind={category.icon} className="h-16 w-16 text-[#ed542a]" />
                </div>
                <h3 className="mt-8 font-[family:var(--font-title)] text-4xl uppercase leading-none text-[#151311]">
                  {item.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-stone-600">{item.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/search"
              className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#151311] transition hover:border-black/20 hover:bg-[#f8f3ee]"
            >
              Use site search
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
