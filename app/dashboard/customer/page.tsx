"use client";
import { StatusChart } from "@/components/Charts";
import { ErrorBox, PageTitle, Spinner, StatCard } from "@/components/ui";
import { money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function CustomerOverview() {
  const { data: s, loading, error, reload } = useApi("/stats/overview");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Customer Overview" sub="Your repair requests at a glance" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Requests" value={s.total} />
        <StatCard label="Active Jobs" value={s.active} />
        <StatCard label="Completed Jobs" value={s.completed} />
        <StatCard label="Total Spent" value={money(s.spent)} />
      </div>
      <div className="card mt-6 p-6">
        <h3 className="mb-4 font-bold">Requests by status</h3>
        <StatusChart rows={s.statusCounts} />
      </div>
    </div>
  );
}
