import Image from "next/image";
import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import type { NavLink } from "@/lib/ridemax-types";

type SiteHeaderProps = {
  navigation: ReadonlyArray<NavLink>;
  logoSrc: string;
  searchPlaceholder: string;
};

export function SiteHeader({ navigation, logoSrc, searchPlaceholder }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#302f2f]/92 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-[118rem] items-center gap-4 px-5 py-3 md:px-8 lg:px-10">
        <Link href="/" className="shrink-0">
          <Image src={logoSrc} alt="Ridemax logo" width={118} height={66} className="h-10 w-auto md:h-12" priority />
        </Link>

        <nav className="mx-auto hidden items-center gap-4 text-[0.95rem] font-medium lg:flex xl:gap-8">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="flex items-center gap-2 px-2 py-3 text-white transition hover:text-[#f3d2ca]">
                  <span>{item.label}</span>
                </Link>
                <div className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 pt-1 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                  <div className="min-w-40 rounded bg-[#6c5754]/95 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} className="block px-4 py-1.5 text-sm text-white transition hover:bg-white/10 hover:text-white">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="px-2 py-3 text-white transition hover:text-[#f3d2ca]">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <SearchForm compact placeholder={searchPlaceholder} />
        </div>

        <details className="relative ml-auto lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-white/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em]">
            Menu
          </summary>
          <div className="absolute right-0 top-full mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-3xl bg-[#302f2f] p-4 shadow-[0_16px_50px_rgba(0,0,0,0.3)]">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) =>
                item.children ? (
                  <div key={item.href} className="rounded-2xl border border-white/8 bg-white/4 p-2">
                    <Link href={item.href} className="block rounded-xl px-3 py-2 font-semibold text-white">
                      {item.label}
                    </Link>
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} className="block rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} className="rounded-xl px-3 py-2 font-semibold text-white hover:bg-white/10">
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
            <SearchForm className="mt-4" placeholder={searchPlaceholder} />
          </div>
        </details>
      </div>
    </header>
  );
}
