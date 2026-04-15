import type { Metadata } from "next";
import { Montserrat, Oswald } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteContent } from "@/lib/server/ridemax-content-repository";
import "./globals.css";

const bodyFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
});

const titleFont = Oswald({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Ridemax Philippines",
    template: "%s | Ridemax Philippines",
  },
  description: "A Wix-inspired Ridemax rebuild on Next.js, Tailwind, and a Supabase-ready PostgreSQL content layer.",
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const content = await getSiteContent();

  return (
    <html lang="en" className={`${bodyFont.variable} ${titleFont.variable}`}>
      <body className="min-h-screen bg-[#f7f4f1] text-[#220707] antialiased">
        <div className="flex min-h-screen flex-col">
          <SiteHeader
            navigation={content.navigation}
            logoSrc={content.site.logoSrc}
            searchPlaceholder={content.site.searchPlaceholder}
          />
          <div className="flex-1">{children}</div>
          <SiteFooter
            logoSrc={content.site.logoSrc}
            siteName={content.site.siteName}
            description={content.site.footerDescription}
            contact={content.contact}
            categories={content.productCategories}
          />
        </div>
      </body>
    </html>
  );
}
