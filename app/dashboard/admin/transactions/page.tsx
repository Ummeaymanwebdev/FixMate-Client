"use client";
import { Empty, ErrorBox, PageTitle, Spinner, StatCard, StatusBadge } from "@/components/ui";
import { fmtDate, money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function Transactions() {
  const { data, loading, error, reload } = useApi("/admin/payments");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  const list: any[] = data.payments;
  return (
    <div>
      <PageTitle title="Transactions" sub="Every Stripe payment received" />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Total Revenue" value={money(data.revenue)} />
        <StatCard label="Payments" value={list.length} />
      </div>
      {!list.length ? (
        <Empty title="No transactions yet" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr><th className="p-3">Service</th><th className="p-3">Customer</th><th className="p-3">Technician</th><th className="p-3">Amount</th><th className="p-3">Transaction ID</th><th className="p-3">Date</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p._id} className="border-t border-[#e9ddca]">
                  <td className="p-3 font-semibold">{p.serviceTitle}</td>
                  <td className="p-3">{p.customerName}</td>
                  <td className="p-3">{p.technicianName}</td>
                  <td className="p-3 font-bold">{money(p.amount)}</td>
                  <td className="max-w-[150px] truncate p-3 text-xs">{p.transactionId}</td>
                  <td className="p-3">{fmtDate(p.paidAt)}</td>
                  <td className="p-3"><StatusBadge value={p.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
