import { AdminDashboard } from "@/components/admin-dashboard";
import { isAdminAuthenticated, isAdminProtectionEnabled } from "@/lib/server/admin-auth";
import { getAdminMetrics, getSiteContent, listContactMessages } from "@/lib/server/ridemax-content-repository";

export default async function AdminPage() {
  const protectedMode = isAdminProtectionEnabled();
  const authenticated = await isAdminAuthenticated();
  const content = await getSiteContent();
  const metrics = await getAdminMetrics();

  if (protectedMode && !authenticated) {
    return (
      <main className="bg-[#f7f4f1] py-16">
        <div className="mx-auto max-w-xl px-6 md:px-10">
          <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-[0_18px_44px_rgba(31,20,19,0.08)]">
            <p className="text-sm uppercase tracking-[0.18em] text-[#6a433d]">Protected Admin</p>
            <h1 className="mt-4 text-5xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">Sign in to manage content</h1>
            <p className="mt-4 text-sm leading-7 text-[#4d3b37]">Set <code>RIDEMAX_ADMIN_PASSWORD</code> in your environment and use it here to unlock content editing and the inbox.</p>
            <form action="/api/admin/login" method="post" className="mt-8 space-y-4">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6a433d]">Admin Password</span>
                <input name="password" type="password" className="mt-2 w-full border border-black/12 px-3 py-3 outline-none focus:border-[#8d120e]" />
              </label>
              <button type="submit" className="inline-flex bg-[#8d120e] px-6 py-3 text-sm font-semibold text-white">
                Unlock Admin
              </button>
            </form>
          </section>
        </div>
      </main>
    );
  }

  const messages = await listContactMessages();

  return (
    <main className="bg-[#f7f4f1] py-16">
      <div className="mx-auto max-w-[78rem] px-6 md:px-10">
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {content.adminOptions.map((option) => (
            <article key={option.title} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_12px_26px_rgba(28,20,19,0.06)]">
              <h2 className="text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{option.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{option.summary}</p>
            </article>
          ))}
        </div>
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {content.databaseOptions.map((option) => (
            <article key={option.title} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_12px_26px_rgba(28,20,19,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d120e]">Database Option</p>
              <h2 className="mt-3 text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{option.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{option.summary}</p>
            </article>
          ))}
        </div>
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {content.securityOptions.map((option) => (
            <article key={option.title} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_12px_26px_rgba(28,20,19,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d120e]">Security</p>
              <h2 className="mt-3 text-3xl font-[family:var(--font-title)] uppercase leading-none text-[#220707]">{option.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#4d3b37]">{option.summary}</p>
            </article>
          ))}
        </div>
        <AdminDashboard initialContent={content} messages={messages} storageMode={metrics.storageMode} />
      </div>
    </main>
  );
}
