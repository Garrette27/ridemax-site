/**
 * Shared marketing domain types used by the repository, route handlers, and UI.
 * Keeping this contract explicit gives us a clean swap point for PostgreSQL later.
 */
export type IconKind =
  | "tire"
  | "rim"
  | "accessory"
  | "trail"
  | "suspension"
  | "brake"
  | "air";

export type NavItem = {
  label: string;
  href: string;
  items?: { label: string; href: string }[];
};

export type ProductLineupItem = {
  name: string;
  summary: string;
  tags: string[];
};

export type ProductCategory = {
  slug: "tires" | "rims" | "accessories";
  name: string;
  shortLabel: string;
  href: string;
  icon: IconKind;
  eyebrow: string;
  description: string;
  heroDescription: string;
  highlights: string[];
  lineup: ProductLineupItem[];
};

export type BrowseCategory = {
  name: string;
  description: string;
  href: string;
  icon: IconKind;
};

export type BrandSpotlight = {
  name: string;
  title: string;
  summary: string;
  href: string;
};

export type NewsStory = {
  title: string;
  href: string;
  summary: string;
  category: string;
};

export type EventItem = {
  title: string;
  href: string;
  date: string;
  location: string;
  summary: string;
  category: string;
};

export type AwardItem = {
  title: string;
  year: string;
  summary: string;
};

export type SiteStat = {
  value: string;
  label: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export type ShopLink = {
  label: string;
  href: string;
};

export type PageSummary = {
  title: string;
  href: string;
  summary: string;
  keywords: string[];
};

export type CalendarSettings = {
  year: number;
  month: number;
  todayIso: string;
};

export type CareerOpening = {
  title: string;
  summary: string;
};

export type SearchResult = {
  title: string;
  href: string;
  summary: string;
  kind: "Page" | "Product" | "News" | "Event" | "Brand";
};

export type MarketingSeedDocument = {
  siteNavigation: NavItem[];
  homeBrowseCategories: BrowseCategory[];
  productCategories: ProductCategory[];
  featuredBrands: string[];
  brandSpotlights: BrandSpotlight[];
  newsStories: NewsStory[];
  events: EventItem[];
  awards: AwardItem[];
  companyStats: SiteStat[];
  contactChannels: ContactChannel[];
  shopLinks: ShopLink[];
  pageSummaries: PageSummary[];
  calendarSettings: CalendarSettings;
  careerOpenings: CareerOpening[];
};
