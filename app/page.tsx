import { api } from "@/lib/api";
import { StatCard } from "@/components/StatCard";
import { GrantsList } from "@/components/GrantsList";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { SettlementQueue } from "@/components/SettlementQueue";
import { t } from "@/lib/i18n";
import { EmptyState } from "@/components/EmptyState";
import { SponsorSettlementAlert } from "@/components/SponsorSettlementAlert";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  // The dashboard degrades gracefully if the indexer is still starting. The
  // settlement queue comes straight from the backend, which decides what is due
  // as of now — one request, instead of fetching every grant's terms to work it
  // out on the client.
  const [stats, grants, activity, due] = await Promise.all([
    api.stats().catch(() => null),
    api.grants().catch(() => []),
    api.activity(15).catch(() => []),
    api.dueGrants().catch(() => []),
  ]);

  return (
    <div className="space-y-10">
      <SponsorSettlementAlert />

      <section>
        <h1 className="text-2xl font-semibold tracking-tight">{t("nav.dashboard")}</h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-400">
          {t("dashboard.intro")}
        </p>
      </section>

      {stats && (
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label={t("dashboard.verifiedInstitutions")} value={stats.institutions_live} />
          <StatCard label={t("common.grants")} value={stats.grants_total} />
          <StatCard label={t("dashboard.termsReleased")} value={stats.terms_released} />
          <StatCard label={t("queue.title")} value={due.length} />
        </section>
      )}

      <SettlementQueue due={due} />

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{t("common.grants")}</h2>
        {grants.length === 0 ? (
          <EmptyState
            icon="🎓"
            title="No grants indexed yet"
            description="Once a sponsor funds a student's tuition into escrow it appears here. Be the first to open one."
            actions={[
              { href: "/sponsor", label: "Fund a grant" },
              { href: "/institutions", label: "Browse institutions", variant: "secondary" },
            ]}
          />
        ) : (
          <GrantsList initialGrants={grants} />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">{t("dashboard.recentActivity")}</h2>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 px-4">
          <LiveActivityFeed initialActivity={activity} />
        </div>
      </section>
    </div>
  );
}
