"use client";
import { Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { fmtDate, money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function Payments() {
  const { data, loading, error, reload } = useApi<any[]>("/payments/my");
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Payment History" sub="All payments you made with Stripe" />
      {!data?.length ? (
        <Empty title="No payments yet" text="Completed jobs can be paid from My Bookings." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr><th className="p-3">Service</th><th className="p-3">Technician</th><th className="p-3">Amount</th><th className="p-3">Transaction</th><th className="p-3">Date</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr key={p._id} className="border-t border-[#e9ddca]">
                  <td className="p-3 font-semibold">{p.serviceTitle}</td>
                  <td className="p-3">{p.technicianName}</td>
                  <td className="p-3 font-bold">{money(p.amount)}</td>
                  <td className="max-w-[160px] truncate p-3 text-xs">{p.transactionId}</td>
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
