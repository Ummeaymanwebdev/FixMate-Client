"use client";
import { CategoryChart, StatusChart } from "@/components/Charts";
import { ErrorBox, PageTitle, Spinner, StatCard } from "@/components/ui";
import { money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function AdminOverview() {
  const { data: s, loading, error, reload } = useApi("/stats/overview");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Admin Overview" sub="Platform health and Stripe revenue" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={s.totalUsers} />
        <StatCard label="Technicians" value={s.totalTechnicians} />
        <StatCard label="Pending Services" value={s.pendingServices} />
        <StatCard label="Total Revenue" value={money(s.revenue)} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card p-6"><h3 className="mb-4 font-bold">Jobs by status</h3><StatusChart rows={s.statusCounts} /></div>
        <div className="card p-6"><h3 className="mb-4 font-bold">Services by category</h3><CategoryChart rows={s.categoryCounts} /></div>
      </div>
    </div>
  );
}
