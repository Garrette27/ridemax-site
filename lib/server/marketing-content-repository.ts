import { cache } from "react";
import marketingSeedDocument from "@/data/marketing-site.json";
import type {
  EventItem,
  MarketingSeedDocument,
  SearchResult,
  SiteStat,
} from "@/lib/marketing-types";

type PageAction = {
  label: string;
  href: string;
  variant?: "solid" | "ghost";
};

type AdminMetric = {
  label: string;
  value: string;
  detail: string;
};

type TimelineCard = {
  stage: string;
  title: string;
  summary: string;
};

const pageCopy = {
  footer: {
    eyebrow: "Team Ridemax",
    title: "Built for bold rides and a custom platform that can grow.",
    description:
      "This version keeps the public site fast and marketing-focused while the data layer stays ready for internal APIs, admin tools, and PostgreSQL later.",
    companyLinks: [
      { label: "About Us", href: "/about" },
      { label: "Events & Awards", href: "/events" },
      { label: "Careers", href: "/careers" },
      { label: "Admin", href: "/admin" },
    ],
  },
  home: {
    eyebrow: "Next.js fullstack foundation",
    title: "Excellence In Every Ride",
    description:
      "A bold marketing experience for Ridemax built on a custom Next.js stack, with JSON-backed content today and a clean path to API routes, internal admin tools, and PostgreSQL later.",
    actions: [
      { label: "Explore Products", href: "/products" },
      { label: "Upcoming Events", href: "/events", variant: "ghost" as const },
    ] satisfies PageAction[],
    panelTitle: "What launches now",
    panelNote:
      "The same repository can switch from JSON seed data to PostgreSQL-backed queries later without forcing a broad UI rewrite.",
    browseTitle: "Clean categories for marketing now.",
    browseSummary:
      "The site is organized like a modern showroom instead of a giant database, which keeps it sharp for marketing while still setting us up for future scale.",
    spotlightTitle: "Partner stories that feel like campaigns, not placeholders.",
    storiesTitle: "Fresh stories that keep the homepage moving.",
    eventsTitle: "Calendar-led marketing for rides, meetups, and launches.",
    contactTitle: "Built for marketing conversations now, ready for forms later.",
    contactSummary:
      "This launch version focuses on strong presentation and easy discovery. The same custom stack can later add lead capture, internal workflows, or CRM integrations without redesigning the front end.",
  },
  products: {
    eyebrow: "Products",
    title: "Tires, Rims, Accessories",
    description:
      "A custom product experience designed for marketing first: bold category pages, search-ready structure, JSON-backed seed data now, and a clean upgrade path to internal APIs later.",
    actions: [
      { label: "Browse Events", href: "/events", variant: "ghost" as const },
      { label: "Search The Site", href: "/search" },
    ] satisfies PageAction[],
    stats: [
      { value: "3", label: "Primary categories" },
      { value: "JSON seed", label: "Current content mode" },
      { value: "API-ready", label: "Next backend step" },
    ] satisfies SiteStat[],
    roadmapTitle: "The safest long-term path for this product area.",
    roadmapCards: [
      {
        stage: "Now",
        title: "Manual JSON catalog",
        summary:
          "Best for launch speed, strong brand presentation, and full control over the public experience.",
      },
      {
        stage: "Next",
        title: "Internal admin and API routes",
        summary:
          "Add your own dashboard, editing flows, and protected write endpoints without introducing CMS dependency.",
      },
      {
        stage: "Later",
        title: "PostgreSQL and live inventory sync",
        summary:
          "Keep the same front end and replace manual data with database-backed catalog, pricing, and availability.",
      },
    ] satisfies TimelineCard[],
  },
  productCategory: {
    explanationTitle: "Marketing-first now, structured for inventory later.",
    explanationSummary:
      "Each collection card is currently editorial and JSON-backed, which keeps the experience clean for marketing. The route shape is still ready for future stock, pricing, and fitment data when you connect internal APIs.",
    lineupTitle: "Manual products that already feel like a catalog.",
  },
  events: {
    eyebrow: "Events & Awards",
    title: "Upcoming Events",
    description:
      "A calendar-driven events page that works as strong marketing today and can later grow into a custom admin-managed schedule for meetups, launches, activations, and award coverage.",
    actions: [
      { label: "See Products", href: "/products", variant: "ghost" as const },
      { label: "Search The Site", href: "/search" },
    ] satisfies PageAction[],
    spotlightNote:
      "Awards and event coverage can share one internal workflow later, which keeps the platform simpler than stitching together separate tools.",
    highlightsTitle: "Built to make every ride, launch, and meetup easier to follow.",
    awardsTitle: "Recognition that reinforces the brand story.",
  },
  about: {
    eyebrow: "About Ridemax",
    title: "Built For Marketing Now, Ready For Scale Later",
    description:
      "What you want is not a 3D web app. It is a modern 2D marketing website with a strong visual system, clean routing, custom backend seams, and a path toward internal APIs and PostgreSQL.",
    actions: [
      { label: "Explore Products", href: "/products" },
      { label: "View Events", href: "/events", variant: "ghost" as const },
    ] satisfies PageAction[],
    stats: [
      { value: "2D", label: "Current experience" },
      { value: "Next.js", label: "Front-end and backend" },
      { value: "Admin next", label: "Operational plan" },
    ] satisfies SiteStat[],
    stackBullets: [
      "Next.js handles both the public UI and the future backend route layer.",
      "Manual JSON data lives behind a repository so storage can change without touching every page.",
      "PostgreSQL is the planned long-term source once inventory and admin workflows arrive.",
    ],
    cards: [
      {
        eyebrow: "What this site is",
        title: "A premium marketing website",
        summary:
          "Large visuals, editorial sections, brand campaigns, search, and product routing. It feels modern, but it is still a 2D marketing experience rather than a 3D configurator.",
      },
      {
        eyebrow: "What comes next",
        title: "Add a real internal admin",
        summary:
          "The cleanest fullstack path here is building your own protected dashboard and write APIs on top of the same repository boundary.",
      },
      {
        eyebrow: "Long-term plan",
        title: "Connect the tire API later",
        summary:
          "Keep the design and routing, replace manual collections with live availability, and preserve the marketing layer instead of rebuilding the whole site.",
      },
    ],
  },
  careers: {
    eyebrow: "Careers",
    title: "Build The Next Chapter With Us",
    description:
      "This page is simple on purpose for now: enough to present opportunities today while staying easy to move into an internal hiring workflow later.",
    actions: [
      { label: "About Ridemax", href: "/about", variant: "ghost" as const },
      { label: "Products", href: "/products" },
    ] satisfies PageAction[],
  },
  search: {
    eyebrow: "Site Search",
    title: "Find Pages, Products, Events, And Brand Stories",
    description:
      "This search runs against the same repository as the public pages. Today that means JSON seed data. Later it can point to PostgreSQL-backed queries or a richer search index without changing the UI route.",
  },
  admin: {
    eyebrow: "Internal Admin Skeleton",
    title: "Prepared For A Custom Fullstack Roadmap",
    description:
      "This route is a planning surface for the no-CMS path: JSON seed content now, API routes now, and a clean repository seam for protected write flows and PostgreSQL later.",
    actions: [
      { label: "View Products API", href: "/api/catalog/products", variant: "ghost" as const },
      { label: "Admin Overview API", href: "/api/admin/overview" },
    ] satisfies PageAction[],
    platformCards: [
      {
        eyebrow: "Storage today",
        title: "Manual JSON seed",
        summary:
          "Content edits stay versioned in the repo while the public UI reads from one server-side repository.",
      },
      {
        eyebrow: "Backend seam",
        title: "API routes ready",
        summary:
          "Catalog, events, search, and admin overview already have HTTP endpoints so internal tools can grow without a platform reset.",
      },
      {
        eyebrow: "Database later",
        title: "PostgreSQL swap point",
        summary:
          "The repository owns the storage decision, which means pages and route handlers do not need a broad rewrite when the database arrives.",
      },
    ],
    apiRoutes: [
      "/api/site/frame",
      "/api/catalog/products",
      "/api/catalog/products/tires",
      "/api/events",
      "/api/search",
      "/api/admin/overview",
    ],
  },
} as const;

/**
 * Reads the version-controlled seed document once per request cache.
 * The async contract is intentional so PostgreSQL can replace JSON later.
 */
const readMarketingSeed = cache(async (): Promise<MarketingSeedDocument> => {
  return marketingSeedDocument as MarketingSeedDocument;
});

function normalizeQuery(value: string) {
  return value.trim().toLowerCase();
}

function sortEventsByDate(items: EventItem[]) {
  return [...items].sort((left, right) => left.date.localeCompare(right.date));
}

function toSearchRecords(seed: MarketingSeedDocument) {
  return [
    ...seed.pageSummaries.map((page) => ({
      title: page.title,
      href: page.href,
      summary: page.summary,
      kind: "Page" as const,
      haystack: [page.title, page.summary, ...page.keywords].join(" "),
    })),
    ...seed.productCategories.map((category) => ({
      title: category.name,
      href: category.href,
      summary: category.description,
      kind: "Product" as const,
      haystack: [
        category.name,
        category.description,
        category.heroDescription,
        ...category.highlights,
        ...category.lineup.flatMap((item) => [item.name, item.summary, ...item.tags]),
      ].join(" "),
    })),
    ...seed.newsStories.map((story) => ({
      title: story.title,
      href: story.href,
      summary: story.summary,
      kind: "News" as const,
      haystack: [story.title, story.summary, story.category].join(" "),
    })),
    ...seed.events.map((event) => ({
      title: event.title,
      href: event.href,
      summary: `${event.summary} ${event.location}`,
      kind: "Event" as const,
      haystack: [event.title, event.summary, event.location, event.category, event.date].join(
        " ",
      ),
    })),
    ...seed.brandSpotlights.map((brand) => ({
      title: brand.name,
      href: brand.href,
      summary: brand.summary,
      kind: "Brand" as const,
      haystack: [brand.name, brand.title, brand.summary].join(" "),
    })),
  ];
}

/**
 * Provides the global site frame used by layout and public API consumers.
 */
export async function getSiteFrameData() {
  const seed = await readMarketingSeed();

  return {
    navigation: seed.siteNavigation,
    footer: {
      eyebrow: pageCopy.footer.eyebrow,
      title: pageCopy.footer.title,
      description: pageCopy.footer.description,
      companyLinks: pageCopy.footer.companyLinks,
      productCategories: seed.productCategories,
      contactChannels: seed.contactChannels,
      shopLinks: seed.shopLinks,
    },
  };
}

/**
 * Provides the homepage view model without exposing the seed document shape.
 */
export async function getHomePageData() {
  const seed = await readMarketingSeed();

  return {
    hero: {
      eyebrow: pageCopy.home.eyebrow,
      title: pageCopy.home.title,
      description: pageCopy.home.description,
      actions: pageCopy.home.actions,
      stats: seed.companyStats,
      panelTitle: pageCopy.home.panelTitle,
      panelNote: pageCopy.home.panelNote,
      panelCategories: seed.productCategories,
    },
    featuredBrands: seed.featuredBrands,
    browseSection: {
      title: pageCopy.home.browseTitle,
      summary: pageCopy.home.browseSummary,
      categories: seed.homeBrowseCategories,
    },
    spotlightSection: {
      title: pageCopy.home.spotlightTitle,
      leadSpotlight: seed.brandSpotlights[0],
      secondarySpotlights: seed.brandSpotlights.slice(1),
    },
    storiesSection: {
      title: pageCopy.home.storiesTitle,
      stories: seed.newsStories,
    },
    eventsSection: {
      title: pageCopy.home.eventsTitle,
      events: sortEventsByDate(seed.events).slice(0, 3),
    },
    contactSection: {
      title: pageCopy.home.contactTitle,
      summary: pageCopy.home.contactSummary,
      channels: seed.contactChannels,
    },
  };
}

/**
 * Returns a catalog summary for the public products page and for future admin use.
 */
export async function getProductsPageData() {
  const seed = await readMarketingSeed();

  return {
    hero: {
      eyebrow: pageCopy.products.eyebrow,
      title: pageCopy.products.title,
      description: pageCopy.products.description,
      actions: pageCopy.products.actions,
      stats: pageCopy.products.stats,
      categories: seed.productCategories,
    },
    categories: seed.productCategories,
    featuredBrands: seed.featuredBrands,
    roadmap: {
      title: pageCopy.products.roadmapTitle,
      cards: pageCopy.products.roadmapCards,
    },
  };
}

/**
 * Lists categories for API endpoints and future admin pages.
 */
export async function listProductCategories() {
  const seed = await readMarketingSeed();

  return seed.productCategories;
}

/**
 * Resolves a single product category by slug for dynamic routes and APIs.
 */
export async function findProductCategoryBySlug(slug: string) {
  const categories = await listProductCategories();

  return categories.find((category) => category.slug === slug) ?? null;
}

/**
 * Returns the dynamic product category page model.
 */
export async function getProductCategoryPageData(slug: string) {
  const category = await findProductCategoryBySlug(slug);

  if (!category) {
    return null;
  }

  const seed = await readMarketingSeed();

  return {
    category,
    supportingBrands: seed.featuredBrands.slice(0, 6),
    explanation: {
      title: pageCopy.productCategory.explanationTitle,
      summary: pageCopy.productCategory.explanationSummary,
    },
    lineupTitle: pageCopy.productCategory.lineupTitle,
  };
}

/**
 * Lists dynamic params through the repository so route generation shares the
 * same lookup path as the runtime pages.
 */
export async function listProductCategorySlugs() {
  const categories = await listProductCategories();

  return categories.map((category) => category.slug);
}

/**
 * Returns chronological events for public pages and API consumers.
 */
export async function listEvents() {
  const seed = await readMarketingSeed();

  return sortEventsByDate(seed.events);
}

/**
 * Returns awards for the public events page and internal dashboards.
 */
export async function listAwards() {
  const seed = await readMarketingSeed();

  return seed.awards;
}

/**
 * Provides the events page model and keeps date ordering inside the repository.
 */
export async function getEventsPageData() {
  const seed = await readMarketingSeed();
  const chronologicalEvents = sortEventsByDate(seed.events);
  const leadEvent = chronologicalEvents[0] ?? null;

  return {
    hero: {
      eyebrow: pageCopy.events.eyebrow,
      title: pageCopy.events.title,
      description: pageCopy.events.description,
      actions: pageCopy.events.actions,
      stats: [
        { value: `${chronologicalEvents.length}`, label: "Upcoming events" },
        { value: `${seed.awards.length}`, label: "Awards highlighted" },
        { value: "Admin-ready", label: "Operational path" },
      ] satisfies SiteStat[],
      leadEvent,
      spotlightNote: pageCopy.events.spotlightNote,
    },
    highlightsTitle: pageCopy.events.highlightsTitle,
    events: chronologicalEvents,
    awardsTitle: pageCopy.events.awardsTitle,
    awards: seed.awards,
    calendarSettings: seed.calendarSettings,
  };
}

/**
 * Returns the about page model with messaging aligned to the custom fullstack path.
 */
export async function getAboutPageData() {
  return {
    hero: {
      eyebrow: pageCopy.about.eyebrow,
      title: pageCopy.about.title,
      description: pageCopy.about.description,
      actions: pageCopy.about.actions,
      stats: pageCopy.about.stats,
      stackBullets: pageCopy.about.stackBullets,
    },
    cards: pageCopy.about.cards,
  };
}

/**
 * Returns career content from the repository so hiring data can later move to
 * a protected admin flow without changing the page component contract.
 */
export async function getCareersPageData() {
  const seed = await readMarketingSeed();

  return {
    hero: {
      eyebrow: pageCopy.careers.eyebrow,
      title: pageCopy.careers.title,
      description: pageCopy.careers.description,
      actions: pageCopy.careers.actions,
      stats: [
        { value: `${seed.careerOpenings.length}`, label: "Open role types" },
        { value: "Brand-led", label: "Culture focus" },
        { value: "Workflow-ready", label: "Hiring path" },
      ] satisfies SiteStat[],
    },
    openings: seed.careerOpenings,
  };
}

/**
 * Searches across the public marketing surface. The repository owns the
 * indexing rules so the UI and API stay simple.
 */
export async function searchMarketingContent(query: string): Promise<SearchResult[]> {
  const seed = await readMarketingSeed();
  const cleanedQuery = normalizeQuery(query);

  if (!cleanedQuery) {
    return [];
  }

  return toSearchRecords(seed)
    .filter((record) => normalizeQuery(record.haystack).includes(cleanedQuery))
    .slice(0, 12)
    .map((record) => ({
      title: record.title,
      href: record.href,
      summary: record.summary,
      kind: record.kind,
    }));
}

/**
 * Returns the search page model while hiding the search implementation details.
 */
export async function getSearchPageData(query: string) {
  const cleanedQuery = query.trim();

  return {
    hero: pageCopy.search,
    query: cleanedQuery,
    results: await searchMarketingContent(cleanedQuery),
  };
}

/**
 * Returns a compact internal dashboard model for the future admin surface.
 */
export async function getAdminOverviewData() {
  const seed = await readMarketingSeed();
  const metrics: AdminMetric[] = [
    {
      label: "Product categories",
      value: `${seed.productCategories.length}`,
      detail: "Manual catalog groups exposed through the repository and catalog API.",
    },
    {
      label: "Events",
      value: `${seed.events.length}`,
      detail: "Chronological event data already exposed through the public page and events API.",
    },
    {
      label: "Search documents",
      value: `${toSearchRecords(seed).length}`,
      detail: "Indexed marketing records the future admin can expand without rewriting search pages.",
    },
    {
      label: "Career openings",
      value: `${seed.careerOpenings.length}`,
      detail: "Hiring content is already routed through the same server boundary as the public site.",
    },
  ];

  return {
    hero: {
      eyebrow: pageCopy.admin.eyebrow,
      title: pageCopy.admin.title,
      description: pageCopy.admin.description,
      actions: pageCopy.admin.actions,
      stats: [
        { value: "JSON", label: "Storage mode" },
        { value: "6", label: "Public APIs" },
        { value: "PostgreSQL", label: "Planned database" },
      ] satisfies SiteStat[],
    },
    metrics,
    platformCards: pageCopy.admin.platformCards,
    apiRoutes: pageCopy.admin.apiRoutes,
  };
}
