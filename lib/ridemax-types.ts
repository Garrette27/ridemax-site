/**
 * Central content types for the Wix-inspired Ridemax rebuild.
 * The public site, admin editor, and optional Supabase storage all share this contract.
 */
export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export type HeroImage = {
  src: string;
  alt: string;
  eyebrow?: string;
};

export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "x"
  | "tiktok"
  | "youtube";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type ShopLink = {
  label: string;
  href: string;
};

export type BrandChip = {
  label: string;
};

export type ProductItem = {
  id: string;
  title: string;
  summary: string;
  image: string;
  tags: string[];
};

export type ProductCategory = {
  slug: string;
  name: string;
  description: string;
  heroTitle: string;
  heroSummary: string;
  heroImage: HeroImage;
  featuredImage: string;
  items: ProductItem[];
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  summary: string;
  image: string;
  published: boolean;
  featured: boolean;
  order: number;
};

export type ShareLinks = {
  facebook: string;
  x: string;
  linkedin: string;
};

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  teaserDate: string;
  location: string;
  venue: string;
  startAt: string;
  endAt: string;
  summary: string;
  description: string;
  image: string;
  detailImage: string;
  published: boolean;
  featured: boolean;
  order: number;
  shareLinks: ShareLinks;
};

export type AwardItem = {
  id: string;
  slug: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  published: boolean;
  order: number;
};

export type ProjectFeature = {
  id: string;
  numberLabel: string;
  title: string;
  summary: string;
  image: string;
  href: string;
  published: boolean;
  order: number;
};

export type Department = {
  id: string;
  slug: string;
  name: string;
  published: boolean;
  order: number;
};

export type JobOpening = {
  id: string;
  slug: string;
  departmentSlug: string;
  title: string;
  location: string;
  type: string;
  summary: string;
  description: string;
  published: boolean;
  featured: boolean;
  order: number;
};

export type ContactSettings = {
  address: string;
  phone: string;
  email: string;
  mapQuery: string;
  intro: string;
  socials: SocialLink[];
  shops: ShopLink[];
};

export type SiteSettings = {
  siteName: string;
  logoSrc: string;
  searchPlaceholder: string;
  footerDescription: string;
};

export type HomePageContent = {
  heroImage: HeroImage;
  heroTitle: string;
  heroSummary: string;
  browseTitle: string;
  browseSummary: string;
  brandSpotlightTitle: string;
  brandSpotlightSummary: string;
  whatsNewTitle: string;
  whatsNewSummary: string;
  upcomingEventsTitle: string;
  upcomingEventsSummary: string;
};

export type ProductsPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
};

export type CareersPageContent = {
  heroTitle: string;
  heroSummary: string;
  galleryImages: string[];
  whyJoinLabel: string;
  whyJoinTitle: string;
  whyJoinAccent: string;
  whyJoinCards: { title: string; summary: string }[];
  showcaseImage: string;
  jobsIntro: string;
};

export type AboutPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
  storyCards: { title: string; summary: string }[];
};

export type EventsAwardsPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
};

export type NewsPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
};

export type EventsPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
};

export type AwardsPageContent = {
  heroImage: HeroImage;
  title: string;
  summary: string;
};

export type SearchRecord = {
  title: string;
  href: string;
  summary: string;
  kind: "Page" | "Product" | "News" | "Event" | "Award" | "Job";
};

export type AdminOption = {
  title: string;
  summary: string;
};

export type SecurityOption = {
  title: string;
  summary: string;
};

export type RidemaxSiteContent = {
  navigation: NavLink[];
  site: SiteSettings;
  contact: ContactSettings;
  brands: BrandChip[];
  home: HomePageContent;
  productsPage: ProductsPageContent;
  productCategories: ProductCategory[];
  careersPage: CareersPageContent;
  departments: Department[];
  jobs: JobOpening[];
  aboutPage: AboutPageContent;
  eventsAwardsPage: EventsAwardsPageContent;
  projectFeatures: ProjectFeature[];
  newsPage: NewsPageContent;
  newsItems: NewsItem[];
  eventsPage: EventsPageContent;
  events: EventItem[];
  awardsPage: AwardsPageContent;
  awards: AwardItem[];
  adminOptions: AdminOption[];
  databaseOptions: AdminOption[];
  securityOptions: SecurityOption[];
};

export type ContactMessage = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  createdAt: string;
};

export type ContactMessageInput = Omit<ContactMessage, "id" | "createdAt">;
