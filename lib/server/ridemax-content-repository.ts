import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { unstable_noStore as noStore } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type {
  AwardItem,
  ContactMessage,
  ContactMessageInput,
  EventItem,
  JobOpening,
  NewsItem,
  ProductCategory,
  ProjectFeature,
  RidemaxSiteContent,
  SearchRecord,
} from "@/lib/ridemax-types";

const siteContentPath = path.join(process.cwd(), "data", "site-content.json");
const contactMessagesPath = path.join(process.cwd(), "data", "contact-messages.json");

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

async function readJsonFile<T>(targetPath: string) {
  const file = await fs.readFile(targetPath, "utf8");
  return JSON.parse(file) as T;
}

async function writeJsonFile(targetPath: string, value: unknown) {
  await fs.writeFile(targetPath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

async function readLocalSiteContent() {
  return readJsonFile<RidemaxSiteContent>(siteContentPath);
}

async function readLocalMessages() {
  return readJsonFile<ContactMessage[]>(contactMessagesPath);
}

function sortByOrder<T extends { order: number }>(items: T[]) {
  return [...items].sort((left, right) => left.order - right.order);
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

/**
 * Returns the shared content bundle from Supabase when configured,
 * otherwise the version-controlled local JSON fallback.
 */
export async function getSiteContent() {
  noStore();

  const supabase = getSupabaseClient();

  if (!supabase) {
    return readLocalSiteContent();
  }

  const { data } = await supabase
    .from("site_content_bundles")
    .select("content")
    .eq("id", "primary")
    .maybeSingle();

  if (data?.content) {
    return data.content as RidemaxSiteContent;
  }

  const fallback = await readLocalSiteContent();

  await supabase.from("site_content_bundles").upsert({
    id: "primary",
    content: fallback,
  });

  return fallback;
}

/**
 * Saves the full content bundle so the admin surface and public site stay aligned.
 */
export async function saveSiteContent(content: RidemaxSiteContent) {
  const supabase = getSupabaseClient();

  if (supabase) {
    await supabase.from("site_content_bundles").upsert({
      id: "primary",
      content,
    });

    return;
  }

  await writeJsonFile(siteContentPath, content);
}

export async function getStorageMode() {
  return getSupabaseClient() ? "Supabase" : "Local JSON";
}

export async function listProductCategories() {
  const content = await getSiteContent();
  return content.productCategories;
}

export async function findProductCategory(slug: string) {
  const categories = await listProductCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}

export async function listPublishedNews() {
  const content = await getSiteContent();
  return sortByOrder(content.newsItems.filter((item) => item.published));
}

export async function listPublishedEvents() {
  const content = await getSiteContent();
  return sortByOrder(content.events.filter((item) => item.published));
}

export async function listPublishedAwards() {
  const content = await getSiteContent();
  return sortByOrder(content.awards.filter((item) => item.published));
}

export async function listPublishedJobs(departmentSlug?: string) {
  const content = await getSiteContent();

  return sortByOrder(
    content.jobs.filter(
      (job) => job.published && (!departmentSlug || job.departmentSlug === departmentSlug),
    ),
  );
}

export async function listPublishedDepartments() {
  const content = await getSiteContent();
  return sortByOrder(content.departments.filter((department) => department.published));
}

export async function listProjectFeatures() {
  const content = await getSiteContent();
  return sortByOrder(content.projectFeatures.filter((item) => item.published));
}

export async function findJob(slug: string) {
  const content = await getSiteContent();
  return content.jobs.find((job) => job.slug === slug && job.published) ?? null;
}

export async function findEvent(slug: string) {
  const events = await listPublishedEvents();
  return events.find((event) => event.slug === slug) ?? null;
}

function toSearchRecords(content: RidemaxSiteContent): SearchRecord[] {
  const pageRecords: SearchRecord[] = [
    {
      title: "Home",
      href: "/",
      summary: content.home.heroSummary,
      kind: "Page",
    },
    {
      title: "Products",
      href: "/products",
      summary: content.productsPage.summary,
      kind: "Page",
    },
    {
      title: "Careers",
      href: "/careers",
      summary: content.careersPage.heroSummary,
      kind: "Page",
    },
    {
      title: "Events and Awards",
      href: "/events-awards",
      summary: content.eventsAwardsPage.summary,
      kind: "Page",
    },
    {
      title: "About Us",
      href: "/about",
      summary: content.aboutPage.summary,
      kind: "Page",
    },
  ];

  const productRecords: SearchRecord[] = content.productCategories.map((category) => ({
    title: category.name,
    href: `/products/${category.slug}`,
    summary: category.description,
    kind: "Product",
  }));

  const newsRecords: SearchRecord[] = content.newsItems
    .filter((item) => item.published)
    .map((item) => ({
      title: item.title,
      href: "/news",
      summary: item.summary,
      kind: "News",
    }));

  const eventRecords: SearchRecord[] = content.events
    .filter((item) => item.published)
    .map((item) => ({
      title: item.title,
      href: `/events/${item.slug}`,
      summary: `${item.summary} ${item.location}`,
      kind: "Event",
    }));

  const awardRecords: SearchRecord[] = content.awards
    .filter((item) => item.published)
    .map((item) => ({
      title: item.title,
      href: "/awards",
      summary: item.summary,
      kind: "Award",
    }));

  const jobRecords: SearchRecord[] = content.jobs
    .filter((item) => item.published)
    .map((item) => ({
      title: item.title,
      href: `/careers/${item.slug}`,
      summary: `${item.summary} ${item.location}`,
      kind: "Job",
    }));

  return [
    ...pageRecords,
    ...productRecords,
    ...newsRecords,
    ...eventRecords,
    ...awardRecords,
    ...jobRecords,
  ];
}

export async function searchSite(query: string) {
  const cleanedQuery = normalize(query);

  if (!cleanedQuery) {
    return [];
  }

  const content = await getSiteContent();

  return toSearchRecords(content)
    .filter((record) => normalize(`${record.title} ${record.summary}`).includes(cleanedQuery))
    .slice(0, 16);
}

/**
 * Returns contact messages for the admin inbox.
 */
export async function listContactMessages() {
  noStore();

  const supabase = getSupabaseClient();

  if (supabase) {
    const { data } = await supabase
      .from("contact_messages")
      .select("id, first_name, last_name, email, message, created_at")
      .order("created_at", { ascending: false });

    return (data ?? []).map((item) => ({
      id: item.id as string,
      firstName: item.first_name as string,
      lastName: item.last_name as string,
      email: item.email as string,
      message: item.message as string,
      createdAt: item.created_at as string,
    })) satisfies ContactMessage[];
  }

  const localMessages = await readLocalMessages();
  return [...localMessages].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

/**
 * Persists a contact submission in Supabase when configured,
 * otherwise the local fallback inbox file.
 */
export async function submitContactMessage(input: ContactMessageInput) {
  const message: ContactMessage = {
    id: randomUUID(),
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    message: input.message,
    createdAt: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();

  if (supabase) {
    await supabase.from("contact_messages").insert({
      id: message.id,
      first_name: message.firstName,
      last_name: message.lastName,
      email: message.email,
      message: message.message,
      created_at: message.createdAt,
    });

    return message;
  }

  const localMessages = await readLocalMessages();
  localMessages.unshift(message);
  await writeJsonFile(contactMessagesPath, localMessages);

  return message;
}

export async function getAdminMetrics() {
  const content = await getSiteContent();
  const messages = await listContactMessages();
  const storageMode = await getStorageMode();

  return {
    storageMode,
    counts: {
      categories: content.productCategories.length,
      jobs: content.jobs.length,
      events: content.events.length,
      news: content.newsItems.length,
      awards: content.awards.length,
      messages: messages.length,
    },
  };
}

export function formatLongDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short",
    timeZone: "Asia/Manila",
  }).format(new Date(value));
}

export function formatDateTimeRange(startAt: string, endAt: string) {
  const start = new Date(startAt);
  const end = new Date(endAt);

  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(start);

  const startTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  }).format(start);

  const endTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  }).format(end);

  return `${date}, ${startTime} - ${endTime}`;
}

export function pickFeaturedNews(items: NewsItem[]) {
  return sortByOrder(items.filter((item) => item.featured && item.published)).slice(0, 3);
}

export function pickFeaturedEvents(items: EventItem[]) {
  return sortByOrder(items.filter((item) => item.published)).slice(0, 3);
}

export function pickFeaturedJobs(items: JobOpening[]) {
  return sortByOrder(items.filter((item) => item.published && item.featured)).slice(0, 2);
}

export function pickFeaturedCategories(items: ProductCategory[]) {
  return items.slice(0, 3);
}

export function pickFeaturedAwards(items: AwardItem[]) {
  return sortByOrder(items.filter((item) => item.published)).slice(0, 3);
}

export function pickOrderedProjects(items: ProjectFeature[]) {
  return sortByOrder(items.filter((item) => item.published));
}
