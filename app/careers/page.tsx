import Image from "next/image";
import Link from "next/link";
import {
  getSiteContent,
  listPublishedDepartments,
  listPublishedJobs,
  pickFeaturedJobs,
} from "@/lib/server/ridemax-content-repository";

type CareersPageProps = {
  searchParams: Promise<{ department?: string | string[] }>;
};

function readDepartment(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default async function CareersPage({ searchParams }: CareersPageProps) {
  const params = await searchParams;
  const selectedDepartment = readDepartment(params.department);
  const content = await getSiteContent();
  const departments = await listPublishedDepartments();
  const jobs = await listPublishedJobs(selectedDepartment || undefined);
  const featuredJobs = pickFeaturedJobs(content.jobs);

  return (
    <main>
      <section className="overflow-hidden bg-[#9f0505] text-white">
        <div className="mx-auto max-w-[118rem] px-6 pt-16 md:px-10">
          <div className="text-center">
            <h1 className="text-6xl font-[family:var(--font-title)] uppercase leading-none md:text-7xl">{content.careersPage.heroTitle}</h1>
            <p className="mt-4 text-xl text-white/90">{content.careersPage.heroSummary}</p>
          </div>
          <div className="mt-10 grid auto-cols-[18rem] grid-flow-col gap-4 overflow-x-auto pb-14 md:auto-cols-[22rem]">
            {content.careersPage.galleryImages.map((image, index) => (
              <div key={image} className={`relative h-60 overflow-hidden rounded-[1.35rem] border border-white/10 ${index === 0 ? "ml-0" : ""}`}>
                <Image src={image} alt={`Ridemax careers gallery ${index + 1}`} fill className="object-cover" sizes="22rem" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-white pt-14 pb-16">
        <div className="mx-auto grid max-w-[72rem] gap-10 px-6 md:px-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#220707]">{content.careersPage.whyJoinLabel}</p>
            <h2 className="mt-4 text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{content.careersPage.whyJoinTitle}</h2>
            <p className="mt-3 text-4xl font-semibold leading-none text-[#c10e0a]">{content.careersPage.whyJoinAccent}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {content.careersPage.whyJoinCards.map((card) => (
                <article key={card.title} className="rounded-[1.5rem] border border-black/15 bg-white p-5">
                  <h3 className="text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#8d120e]">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{card.summary}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="relative min-h-[26rem] overflow-hidden rounded-[1.75rem]">
            <Image src={content.careersPage.showcaseImage} alt="Ridemax careers showcase" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-[72rem] px-6 md:px-10">
          <p className="text-center text-sm uppercase tracking-[0.18em] text-[#220707]">Now Hiring</p>
          <h2 className="mt-3 text-center text-6xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{content.careersPage.jobsIntro}</h2>

          <form action="/careers" className="mx-auto mt-10 flex max-w-[34rem] flex-col gap-4 sm:flex-row sm:items-end">
            <details className="group flex-1">
              <summary className="flex cursor-pointer list-none items-center justify-between border-b border-black/20 px-2 py-3 text-[#5a4844]">
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-[#6a433d]">Job Type</div>
                  <div className="mt-1 text-lg">{selectedDepartment ? departments.find((department) => department.slug === selectedDepartment)?.name ?? "Select Job Type" : "Select Job Type"}</div>
                </div>
                <svg className="h-4 w-4 transition group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3 shadow-[0_14px_30px_rgba(28,20,19,0.08)]">
                <select name="department" defaultValue={selectedDepartment} className="w-full border border-black/10 px-3 py-3 outline-none focus:border-[#8d120e]">
                  <option value="">All departments</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.slug}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
            </details>
            <button type="submit" className="inline-flex h-12 items-center justify-center bg-[#2b0d0c] px-6 text-sm font-semibold text-white">
              Search Jobs
            </button>
          </form>

          <div className="mt-10 space-y-5">
            {jobs.map((job) => (
              <article key={job.id} className="flex flex-col gap-4 border border-black/10 bg-white px-6 py-7 shadow-[0_10px_20px_rgba(28,20,19,0.05)] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{job.title}</h3>
                  <p className="mt-3 text-[#8d120e]">{job.location}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[#4d3b37]">{job.summary}</p>
                </div>
                <Link href={`/careers/${job.slug}`} className="inline-flex h-11 items-center justify-center border border-black/15 px-6 text-sm font-semibold text-[#220707] transition hover:bg-[#f5efee]">
                  View Job
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-[#4d3b37]">
            Want to know more about the company? <Link href="/about" className="text-blue-700 underline">Click here</Link>
          </p>

          {featuredJobs.length > 0 ? (
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {featuredJobs.map((job) => (
                <article key={`featured-${job.id}`} className="rounded-[1.5rem] border border-black/10 bg-[#faf8f7] p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#8d120e]">Featured Role</p>
                  <h3 className="mt-3 text-4xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{job.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{job.summary}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

