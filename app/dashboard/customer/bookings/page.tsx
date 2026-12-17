"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmModal, Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { call } from "@/lib/api";
import { fmtDate, money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function MyBookings() {
  const { data, loading, error, reload } = useApi<any[]>("/bookings/my");
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function cancel() {
    setBusy(true);
    try {
      await call(`/bookings/${cancelId}/cancel`, { method: "PATCH" });
      toast.success("Booking cancelled");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(false);
      setCancelId(null);
      reload();
    }
  }
  async function pay(id: string) {
    setBusy(true);
    try {
      const d = await call("/payments/create-checkout-session", { method: "POST", body: JSON.stringify({ bookingId: id }) });
      window.location.href = d.url;
    } catch (e: any) {
      toast.error(e.message);
      setBusy(false);
    }
  }

  // Cancel only when "requested"; Pay Now only when "completed" + "unpaid"; a paid job shows the Paid badge
  const Actions = ({ b }: { b: any }) => (
    <div className="flex flex-wrap items-center gap-2">
      {b.status === "requested" && (
        <button className="btn btn-outline px-4 py-1.5" onClick={() => setCancelId(b._id)}>Cancel</button>
      )}
      {b.status === "completed" && b.paymentStatus === "unpaid" && (
        <button className="btn btn-primary px-4 py-1.5" disabled={busy} onClick={() => pay(b._id)}>Pay Now</button>
      )}
      {b.paymentStatus === "paid" && <StatusBadge value="paid" />}
    </div>
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="My Bookings" sub="Track every repair job step by step" />
      {!data?.length ? (
        <Empty title="No bookings yet" text="Browse services and send your first repair request.">
          <Link href="/services" className="btn btn-primary">Browse services</Link>
        </Empty>
      ) : (
        <>
          {/* desktop / tablet: table */}
          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-[#eedfc7] text-xs uppercase">
                <tr><th className="p-3">Service</th><th className="p-3">Technician</th><th className="p-3">Preferred date</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3">Payment</th><th className="p-3">Action</th></tr>
              </thead>
              <tbody>
                {data.map((b) => (
                  <tr key={b._id} className="border-t border-[#e9ddca]">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img src={b.serviceImage} alt="" className="h-12 w-16 rounded-lg object-cover" />
                        <span className="font-semibold">{b.serviceTitle}</span>
                      </div>
                    </td>
                    <td className="p-3">{b.technicianName}</td>
                    <td className="p-3 whitespace-nowrap">{fmtDate(b.preferredDate)}</td>
                    <td className="p-3 font-bold">{money(b.finalAmount)}</td>
                    <td className="p-3"><StatusBadge value={b.status} /></td>
                    <td className="p-3"><StatusBadge value={b.paymentStatus} /></td>
                    <td className="p-3"><Actions b={b} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* mobile: cards */}
          <div className="space-y-4 md:hidden">
            {data.map((b) => (
              <div key={b._id} className="card">
                <img src={b.serviceImage} alt="" className="h-36 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-bold">{b.serviceTitle}</h3>
                  <p className="text-sm text-[#655c49]">{b.technicianName} · {fmtDate(b.preferredDate)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge value={b.status} />
                    <StatusBadge value={b.paymentStatus} />
                  </div>
                  <p className="mt-3 font-bold text-[#b96b13]">{money(b.finalAmount)}</p>
                  <div className="mt-3"><Actions b={b} /></div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <ConfirmModal
        open={!!cancelId}
        title="Cancel this request?"
        text="You can only cancel while the job is still in the requested state."
        confirmLabel="Yes, cancel"
        busy={busy}
        onConfirm={cancel}
        onClose={() => setCancelId(null)}
      />
    </div>
  );
}
