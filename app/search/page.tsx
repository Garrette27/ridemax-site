import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { HeroBanner } from "@/components/hero-banner";
import { getSiteContent, searchSite } from "@/lib/server/ridemax-content-repository";

type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

function readQuery(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = readQuery(params.q);
  const content = await getSiteContent();
  const results = await searchSite(query);

  return (
    <main>
      <HeroBanner
        image={content.home.heroImage.src}
        title="Search"
        summary="Find pages, products, jobs, events, awards, and story content from the same shared content bundle."
        minHeight="min-h-[18rem]"
      >
        <div className="mx-auto max-w-xl">
          <SearchForm defaultValue={query} placeholder={content.site.searchPlaceholder} className="max-w-xl bg-white/20" />
        </div>
      </HeroBanner>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[62rem] px-6 md:px-10">
          {!query ? (
            <div className="rounded-[1.75rem] border border-black/10 bg-[#faf8f7] p-8 text-[#4d3b37]">
              Try searches like <span className="font-semibold">tires</span>, <span className="font-semibold">events</span>, <span className="font-semibold">careers</span>, or <span className="font-semibold">bumper</span>.
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-[1.75rem] border border-black/10 bg-[#faf8f7] p-8 text-[#4d3b37]">
              No results for <span className="font-semibold">{query}</span>.
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((result) => (
                <Link key={`${result.kind}-${result.href}-${result.title}`} href={result.href} className="block rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_12px_26px_rgba(28,20,19,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(28,20,19,0.1)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d120e]">{result.kind}</p>
                  <h2 className="mt-3 text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{result.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{result.summary}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
