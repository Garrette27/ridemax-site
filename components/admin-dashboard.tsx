"use client";

import { useMemo, useState } from "react";
import type { ContactMessage, Department, RidemaxSiteContent } from "@/lib/ridemax-types";

type AdminDashboardProps = {
  initialContent: RidemaxSiteContent;
  messages: ContactMessage[];
  storageMode: string;
};

type FieldConfig = {
  key: string;
  label: string;
  type: "text" | "textarea" | "checkbox" | "datetime" | "select";
  options?: { label: string; value: string }[];
};

function clone<T>(value: T) {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readValue(target: unknown, path: string) {
  return path.split(".").reduce<unknown>((current, key) => {
    if (current && typeof current === "object") {
      return (current as Record<string, unknown>)[key];
    }

    return undefined;
  }, target);
}

function writeValue<T>(target: T, path: string, nextValue: unknown) {
  const draft = clone(target) as Record<string, unknown>;
  const keys = path.split(".");
  let current: Record<string, unknown> = draft;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      current[key] = nextValue;
      return;
    }

    const next = current[key];
    if (!next || typeof next !== "object") {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  });

  return draft as T;
}

function withSequentialOrder<T>(items: T[]) {
  return items.map((item, index) => {
    if (item && typeof item === "object" && "order" in (item as Record<string, unknown>)) {
      return { ...(item as Record<string, unknown>), order: index + 1 } as T;
    }

    return item;
  });
}

function moveItem<T>(items: T[], from: number, to: number) {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return withSequentialOrder(next);
}

function renderField(
  item: Record<string, unknown>,
  field: FieldConfig,
  onChange: (value: unknown) => void,
) {
  const value = readValue(item, field.key);

  if (field.type === "textarea") {
    return (
      <textarea
        value={String(value ?? "")}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-24 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
      />
    );
  }

  if (field.type === "checkbox") {
    return (
      <label className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#2b1512]">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
        Enabled
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <select
        value={String(value ?? "")}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
      >
        {field.options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <input
      type={field.type === "datetime" ? "datetime-local" : "text"}
      value={String(value ?? "")}
      onChange={(event) =>
        onChange(field.key === "order" ? Number(event.target.value || 0) : event.target.value)
      }
      className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
    />
  );
}

function CollectionSection({
  title,
  description,
  items,
  template,
  fields,
  onChange,
}: {
  title: string;
  description: string;
  items: Record<string, unknown>[];
  template: Record<string, unknown>;
  fields: FieldConfig[];
  onChange: (items: Record<string, unknown>[]) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(28,20,19,0.06)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{title}</h2>
          <p className="mt-2 text-sm leading-7 text-[#5c4743]">{description}</p>
        </div>
        <button
          type="button"
          onClick={() => onChange(withSequentialOrder([...items, clone(template)]))}
          className="inline-flex h-11 items-center justify-center bg-[#8d120e] px-5 text-sm font-semibold text-white"
        >
          Add Item
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((item, index) => (
          <article
            key={`${title}-${index}`}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex === null || dragIndex === index) {
                return;
              }
              onChange(moveItem(items, dragIndex, index));
              setDragIndex(null);
            }}
            className="rounded-[1.5rem] border border-black/10 bg-[#faf8f7] p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6a433d]">Item {index + 1}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => index > 0 && onChange(moveItem(items, index, index - 1))}
                  className="rounded border border-black/10 px-3 py-1 text-xs font-semibold uppercase text-[#220707]"
                >
                  Up
                </button>
                <button
                  type="button"
                  onClick={() => index < items.length - 1 && onChange(moveItem(items, index, index + 1))}
                  className="rounded border border-black/10 px-3 py-1 text-xs font-semibold uppercase text-[#220707]"
                >
                  Down
                </button>
                <button
                  type="button"
                  onClick={() => onChange(withSequentialOrder(items.filter((_, itemIndex) => itemIndex !== index)))}
                  className="rounded border border-[#8d120e]/30 px-3 py-1 text-xs font-semibold uppercase text-[#8d120e]"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field.key} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">{field.label}</span>
                  {renderField(item, field, (value) => {
                    const next = [...items];
                    next[index] = writeValue(item, field.key, value) as Record<string, unknown>;
                    onChange(next);
                  })}
                </label>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AdminDashboard({ initialContent, messages, storageMode }: AdminDashboardProps) {
  const [draft, setDraft] = useState<RidemaxSiteContent>(initialContent);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const departmentOptions = useMemo(
    () => draft.departments.map((department: Department) => ({ label: department.name, value: department.slug })),
    [draft.departments],
  );

  async function handleSave() {
    setSaving(true);
    setNotice("");

    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(draft),
      });

      const payload = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setNotice(payload.error ?? "Unable to save the content bundle.");
        setSaving(false);
        return;
      }

      setNotice(payload.message ?? "Content saved.");
    } catch {
      setNotice("Unable to save the content bundle.");
    }

    setSaving(false);
  }

  const metrics = [
    { label: "Storage Mode", value: storageMode },
    { label: "Jobs", value: String(draft.jobs.length) },
    { label: "Events", value: String(draft.events.length) },
    { label: "Messages", value: String(messages.length) },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-black/10 bg-white p-7 shadow-[0_16px_40px_rgba(28,20,19,0.06)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#6a433d]">Admin Console</p>
            <h1 className="mt-3 text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Manage the live content bundle</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5c4743]">
              Careers, departments, events, news, awards, and contact settings all live in one shared content model. Save here and the public pages update from the same source.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <form action="/api/admin/logout" method="post">
              <button type="submit" className="inline-flex h-11 items-center justify-center border border-black/10 px-5 text-sm font-semibold text-[#220707]">
                Log Out
              </button>
            </form>
            <button type="button" onClick={handleSave} disabled={saving} className="inline-flex h-11 items-center justify-center bg-[#8d120e] px-6 text-sm font-semibold text-white disabled:opacity-70">
              {saving ? "Saving..." : "Save Content"}
            </button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-[1.5rem] bg-[#f7f2f1] p-4">
              <div className="text-xs uppercase tracking-[0.14em] text-[#7e5a53]">{metric.label}</div>
              <div className="mt-2 text-2xl font-semibold text-[#220707]">{metric.value}</div>
            </div>
          ))}
        </div>
        {notice ? <p className="mt-4 text-sm text-[#8d120e]">{notice}</p> : null}
      </section>

      <section className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(28,20,19,0.06)]">
        <h2 className="text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Site Settings</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Site Name</span>
            <input
              value={draft.site.siteName}
              onChange={(event) => setDraft((current) => ({ ...current, site: { ...current.site, siteName: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Search Placeholder</span>
            <input
              value={draft.site.searchPlaceholder}
              onChange={(event) => setDraft((current) => ({ ...current, site: { ...current.site, searchPlaceholder: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label className="md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Footer Description</span>
            <textarea
              value={draft.site.footerDescription}
              onChange={(event) => setDraft((current) => ({ ...current, site: { ...current.site, footerDescription: event.target.value } }))}
              className="mt-2 h-24 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Address</span>
            <input
              value={draft.contact.address}
              onChange={(event) => setDraft((current) => ({ ...current, contact: { ...current.contact, address: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Phone</span>
            <input
              value={draft.contact.phone}
              onChange={(event) => setDraft((current) => ({ ...current, contact: { ...current.contact, phone: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Email</span>
            <input
              value={draft.contact.email}
              onChange={(event) => setDraft((current) => ({ ...current, contact: { ...current.contact, email: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Map Query</span>
            <input
              value={draft.contact.mapQuery}
              onChange={(event) => setDraft((current) => ({ ...current, contact: { ...current.contact, mapQuery: event.target.value } }))}
              className="mt-2 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label className="md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Contact Intro</span>
            <textarea
              value={draft.contact.intro}
              onChange={(event) => setDraft((current) => ({ ...current, contact: { ...current.contact, intro: event.target.value } }))}
              className="mt-2 h-24 w-full border border-black/12 px-3 py-2 outline-none focus:border-[#8d120e]"
            />
          </label>
          <label className="md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Social Links JSON</span>
            <textarea
              value={JSON.stringify(draft.contact.socials, null, 2)}
              onChange={(event) => {
                try {
                  const socials = JSON.parse(event.target.value);
                  setDraft((current) => ({ ...current, contact: { ...current.contact, socials } }));
                } catch {
                  setNotice("Social links must stay valid JSON.");
                }
              }}
              className="mt-2 h-36 w-full border border-black/12 px-3 py-2 font-mono text-sm outline-none focus:border-[#8d120e]"
            />
          </label>
          <label className="md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Shop Links JSON</span>
            <textarea
              value={JSON.stringify(draft.contact.shops, null, 2)}
              onChange={(event) => {
                try {
                  const shops = JSON.parse(event.target.value);
                  setDraft((current) => ({ ...current, contact: { ...current.contact, shops } }));
                } catch {
                  setNotice("Shop links must stay valid JSON.");
                }
              }}
              className="mt-2 h-32 w-full border border-black/12 px-3 py-2 font-mono text-sm outline-none focus:border-[#8d120e]"
            />
          </label>
        </div>
      </section>

      <CollectionSection
        title="Departments"
        description="Manage the list used by the careers dropdown search. Ordering controls change the display sequence."
        items={draft.departments as unknown as Record<string, unknown>[]}
        template={{ id: "", slug: "", name: "", published: true, order: draft.departments.length + 1 }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "slug", label: "Slug", type: "text" },
          { key: "name", label: "Department Name", type: "text" },
          { key: "order", label: "Order", type: "text" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, departments: items as unknown as Department[] }))}
      />

      <CollectionSection
        title="Jobs"
        description="These records drive the secure published-only job search and the public view job pages."
        items={draft.jobs as unknown as Record<string, unknown>[]}
        template={{ id: "", slug: "", departmentSlug: departmentOptions[0]?.value ?? "", title: "", location: "", type: "Full Time", summary: "", description: "", published: true, featured: false, order: draft.jobs.length + 1 }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "slug", label: "Slug", type: "text" },
          { key: "departmentSlug", label: "Department", type: "select", options: departmentOptions },
          { key: "title", label: "Job Title", type: "text" },
          { key: "location", label: "Location", type: "text" },
          { key: "type", label: "Type", type: "text" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "featured", label: "Featured", type: "checkbox" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, jobs: items as unknown as RidemaxSiteContent["jobs"] }))}
      />

      <CollectionSection
        title="News"
        description="News cards on the homepage and news page come from this collection."
        items={draft.newsItems as unknown as Record<string, unknown>[]}
        template={{ id: "", slug: "", title: "", excerpt: "", summary: "", image: "", published: true, featured: false, order: draft.newsItems.length + 1 }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "slug", label: "Slug", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "excerpt", label: "Excerpt", type: "textarea" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "image", label: "Image URL", type: "text" },
          { key: "featured", label: "Featured", type: "checkbox" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, newsItems: items as unknown as RidemaxSiteContent["newsItems"] }))}
      />

      <CollectionSection
        title="Events"
        description="Upcoming event cards, detail pages, social share links, and countdown data are all managed here."
        items={draft.events as unknown as Record<string, unknown>[]}
        template={{ id: "", slug: "", title: "", teaserDate: "", location: "", venue: "", startAt: "", endAt: "", summary: "", description: "", image: "", detailImage: "", published: true, featured: false, order: draft.events.length + 1, shareLinks: { facebook: "", x: "", linkedin: "" } }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "slug", label: "Slug", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "teaserDate", label: "Teaser Date", type: "text" },
          { key: "location", label: "Location", type: "text" },
          { key: "venue", label: "Venue", type: "text" },
          { key: "startAt", label: "Start At", type: "datetime" },
          { key: "endAt", label: "End At", type: "datetime" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "image", label: "Card Image", type: "text" },
          { key: "detailImage", label: "Detail Image", type: "text" },
          { key: "shareLinks.facebook", label: "Facebook URL", type: "text" },
          { key: "shareLinks.x", label: "X URL", type: "text" },
          { key: "shareLinks.linkedin", label: "LinkedIn URL", type: "text" },
          { key: "featured", label: "Featured", type: "checkbox" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, events: items as unknown as RidemaxSiteContent["events"] }))}
      />

      <CollectionSection
        title="Awards"
        description="Toggle visibility and sequence for the awards page and combined events and awards surface."
        items={draft.awards as unknown as Record<string, unknown>[]}
        template={{ id: "", slug: "", year: "", title: "", summary: "", image: "", published: true, order: draft.awards.length + 1 }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "slug", label: "Slug", type: "text" },
          { key: "year", label: "Year", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "image", label: "Image URL", type: "text" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, awards: items as unknown as RidemaxSiteContent["awards"] }))}
      />

      <CollectionSection
        title="Events and Awards Projects"
        description="These alternating rows power the white project list page with image-left and image-right swapping."
        items={draft.projectFeatures as unknown as Record<string, unknown>[]}
        template={{ id: "", numberLabel: "05", title: "", summary: "", image: "", href: "/events", published: true, order: draft.projectFeatures.length + 1 }}
        fields={[
          { key: "id", label: "ID", type: "text" },
          { key: "numberLabel", label: "Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "image", label: "Image URL", type: "text" },
          { key: "href", label: "Link", type: "text" },
          { key: "published", label: "Published", type: "checkbox" },
        ]}
        onChange={(items) => setDraft((current) => ({ ...current, projectFeatures: items as unknown as RidemaxSiteContent["projectFeatures"] }))}
      />

      <section className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(28,20,19,0.06)]">
        <h2 className="text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Inbox</h2>
        <p className="mt-2 text-sm leading-7 text-[#5c4743]">Messages submitted from the About Us contact form land here.</p>
        <div className="mt-6 space-y-4">
          {messages.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-black/12 bg-[#faf8f7] p-5 text-sm text-[#5c4743]">No messages yet.</div>
          ) : (
            messages.map((message) => (
              <article key={message.id} className="rounded-[1.5rem] border border-black/10 bg-[#faf8f7] p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#220707]">
                      {message.firstName} {message.lastName}
                    </h3>
                    <p className="text-sm text-[#5c4743]">{message.email}</p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#7e5a53]">{new Date(message.createdAt).toLocaleString()}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#412f2b]">{message.message}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
