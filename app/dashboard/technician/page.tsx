"use client";
import { StatusChart } from "@/components/Charts";
import { ErrorBox, PageTitle, Spinner, StatCard } from "@/components/ui";
import { money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function TechnicianOverview() {
  const { data: s, loading, error, reload } = useApi("/stats/overview");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Technician Overview" sub="Your services and incoming jobs" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Services" value={s.totalServices} />
        <StatCard label="Approved Services" value={s.approved} />
        <StatCard label="Pending Requests" value={s.pendingRequests} />
        <StatCard label="Total Earned" value={money(s.earned)} />
      </div>
      <div className="card mt-6 p-6">
        <h3 className="mb-4 font-bold">Jobs by status</h3>
        <StatusChart rows={s.statusCounts} />
      </div>
    </div>
  );
}
