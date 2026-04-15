import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import type { ContactSettings, ProductCategory } from "@/lib/ridemax-types";

type SiteFooterProps = {
  logoSrc: string;
  siteName: string;
  description: string;
  contact: ContactSettings;
  categories: ReadonlyArray<ProductCategory>;
};

export function SiteFooter({ logoSrc, siteName, description, contact, categories }: SiteFooterProps) {
  return (
    <footer className="bg-[#2b0000] text-white">
      <div className="mx-auto grid max-w-[118rem] gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src={logoSrc} alt="Ridemax logo" width={64} height={64} className="h-12 w-auto" />
            <p className="text-3xl font-semibold text-white">{siteName}</p>
          </div>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/75">{description}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Company</h2>
          <div className="mt-5 flex flex-col gap-3 text-white/85">
            <Link href="/about#top">About Us</Link>
            <Link href="/events">Events</Link>
            <Link href="/awards">Awards</Link>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Products</h2>
          <div className="mt-5 flex flex-col gap-3 text-white/85">
            {categories.map((category) => (
              <Link key={category.slug} href={`/products/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Online Shops</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {contact.shops.map((shop) => (
              <a key={shop.label} href={shop.href} target="_blank" rel="noreferrer" className="rounded bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white/18">
                {shop.label}
              </a>
            ))}
          </div>
          <div className="mt-6">
            <SocialLinks links={contact.socials} />
          </div>
        </div>
      </div>
    </footer>
  );
}
