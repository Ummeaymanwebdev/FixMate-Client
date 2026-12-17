"use client";
import { useState } from "react";
import { Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { fmtDate, money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function AllBookings() {
  const [filter, setFilter] = useState("");
  const { data, loading, error, reload } = useApi<any[]>(`/admin/bookings${filter ? `?status=${filter}` : ""}`);
  return (
    <div>
      <PageTitle
        title="All Bookings"
        sub="Monitor every repair job on the platform"
        action={
          <select className="input w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All statuses</option>
            {["requested", "accepted", "in-progress", "completed", "rejected", "cancelled"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        }
      />
      {loading ? <Spinner /> : error ? <ErrorBox message={error} onRetry={reload} /> : !data?.length ? (
        <Empty title="No bookings found" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr><th className="p-3">Service</th><th className="p-3">Customer</th><th className="p-3">Technician</th><th className="p-3">Date</th><th className="p-3">Amount</th><th className="p-3">Status</th><th className="p-3">Payment</th></tr>
            </thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id} className="border-t border-[#e9ddca]">
                  <td className="p-3 font-semibold">{b.serviceTitle}</td>
                  <td className="p-3">{b.customerName}</td>
                  <td className="p-3">{b.technicianName}</td>
                  <td className="p-3">{fmtDate(b.preferredDate)}</td>
                  <td className="p-3 font-bold">{money(b.finalAmount)}</td>
                  <td className="p-3"><StatusBadge value={b.status} /></td>
                  <td className="p-3"><StatusBadge value={b.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
