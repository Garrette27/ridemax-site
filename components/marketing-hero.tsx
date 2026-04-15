import type { ReactNode } from "react";
import Link from "next/link";

type HeroAction = {
  label: string;
  href: string;
  variant?: "solid" | "ghost";
};

type HeroStat = {
  value: string;
  label: string;
};

type MarketingHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  stats?: HeroStat[];
  panel?: ReactNode;
};

/**
 * Shared hero frame for marketing pages so each route can stay focused on its
 * own message while reusing the same responsive structure and visual rhythm.
 */
export function MarketingHero({
  eyebrow,
  title,
  description,
  actions = [],
  stats = [],
  panel,
}: MarketingHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/8 bg-[#181614] text-stone-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(237,84,42,0.28),_transparent_38%),linear-gradient(135deg,_rgba(255,255,255,0.08),_transparent_42%),linear-gradient(180deg,_rgba(0,0,0,0)_0%,_rgba(0,0,0,0.24)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,_rgba(255,255,255,0.04)_0%,_transparent_24%,_transparent_76%,_rgba(255,255,255,0.02)_100%)]" />
      <div className="mx-auto grid min-h-[32rem] max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:px-10">
        <div className="relative z-10 flex flex-col justify-center">
          <p className="text-sm uppercase tracking-[0.32em] text-stone-300">{eyebrow}</p>
          <h1 className="mt-5 font-[family:var(--font-title)] text-6xl uppercase leading-none tracking-[0.04em] text-stone-50 sm:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
            {description}
          </p>

          {actions.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-4">
              {actions.map((action) => (
                <Link
                  key={action.href + action.label}
                  href={action.href}
                  className={
                    action.variant === "ghost"
                      ? "rounded-full border border-white/16 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-100 transition hover:border-white/28 hover:bg-white/6"
                      : "rounded-full bg-[#ed542a] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#f36a45]"
                  }
                >
                  {action.label}
                </Link>
              ))}
            </div>
          ) : null}

          {stats.length > 0 ? (
            <dl className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/8 bg-white/5 p-5 backdrop-blur-sm">
                  <dt className="text-xs uppercase tracking-[0.24em] text-stone-400">{stat.label}</dt>
                  <dd className="mt-2 font-[family:var(--font-title)] text-3xl uppercase text-stone-50">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="relative z-10 flex items-end">{panel}</div>
      </div>
    </section>
  );
}
