"use client";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmModal, Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { call } from "@/lib/api";
import { fmtDate, money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

const NEXT: Record<string, [string, string][]> = {
  requested: [["accepted", "Accept"], ["rejected", "Reject"]],
  accepted: [["in-progress", "Start Work"]],
  "in-progress": [["completed", "Mark Completed"]],
};

export default function Requests() {
  const [filter, setFilter] = useState("");
  const { data, loading, error, reload } = useApi<any[]>(`/bookings/technician${filter ? `?status=${filter}` : ""}`);
  const [pending, setPending] = useState<{ id: string; status: string } | null>(null);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  async function apply() {
    if (!pending) return;
    if (pending.status === "completed" && !(Number(amount) > 0)) return toast.error("Enter a final amount greater than 0");
    setBusy(true);
    try {
      await call(`/bookings/${pending.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: pending.status, finalAmount: Number(amount) }),
      });
      toast.success(`Job marked as ${pending.status}`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(false);
      setPending(null);
      reload();
    }
  }

  const title =
    pending?.status === "completed" ? "Complete the job" : pending?.status === "rejected" ? "Reject this request?" : `Mark as ${pending?.status}?`;

  return (
    <div>
      <PageTitle
        title="Manage Requests"
        sub="Move each job through the pipeline"
        action={
          <select className="input w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="requested">Requested</option>
            <option value="accepted">Accepted</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        }
      />
      {loading ? (
        <Spinner />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : !data?.length ? (
        <Empty title="No requests" text="Customer requests for your services will appear here." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr>
                <th className="p-3">Service</th><th className="p-3">Customer</th><th className="p-3">Phone</th><th className="p-3">Address</th>
                <th className="p-3">Date</th><th className="p-3">Problem</th><th className="p-3">Amount</th><th className="p-3">Status</th><th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id} className="border-t border-[#e9ddca] align-top">
                  <td className="p-3 font-semibold">{b.serviceTitle}</td>
                  <td className="p-3">{b.customerName}</td>
                  <td className="p-3">{b.customerPhone}</td>
                  <td className="p-3">{b.address}</td>
                  <td className="p-3 whitespace-nowrap">{fmtDate(b.preferredDate)}</td>
                  <td className="max-w-[220px] p-3 text-[#655c49]">{b.problemDescription}</td>
                  <td className="p-3 font-bold">{money(b.finalAmount)}</td>
                  <td className="p-3">
                    <div className="flex flex-col gap-1">
                      <StatusBadge value={b.status} />
                      {b.status === "completed" && <StatusBadge value={b.paymentStatus} />}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-col gap-2">
                      {(NEXT[b.status] || []).map(([s, label]) => (
                        <button
                          key={s}
                          className={`btn px-4 py-1.5 ${s === "rejected" ? "btn-outline" : "btn-primary"}`}
                          onClick={() => {
                            setAmount(String(b.basePrice));
                            setPending({ id: b._id, status: s });
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmModal
        open={!!pending}
        title={title}
        text={pending?.status === "completed" ? "Set the final amount the customer will pay (USD)." : undefined}
        confirmLabel={pending?.status === "rejected" ? "Yes, reject" : "Confirm"}
        busy={busy}
        onConfirm={apply}
        onClose={() => setPending(null)}
      >
        {pending?.status === "completed" && (
          <input className="input mt-4" type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Final amount" />
        )}
      </ConfirmModal>
    </div>
  );
}
