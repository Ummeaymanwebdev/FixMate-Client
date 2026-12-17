"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { call } from "@/lib/api";
import { money } from "@/lib/constants";
import { useApi } from "@/lib/useApi";

export default function ServiceApproval() {
  const [filter, setFilter] = useState("pending"); // pending services are shown first by default
  const { data, loading, error, reload } = useApi<any[]>(`/admin/services${filter ? `?status=${filter}` : ""}`);

  async function decide(id: string, approvalStatus: string) {
    try {
      await call(`/admin/services/${id}/approval`, { method: "PATCH", body: JSON.stringify({ approvalStatus }) });
      toast.success(`Service ${approvalStatus}`);
      reload();
    } catch (e: any) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <PageTitle
        title="Service Approval"
        sub="Only approved services are visible to customers"
        action={
          <select className="input w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        }
      />
      {loading ? <Spinner /> : error ? <ErrorBox message={error} onRetry={reload} /> : !data?.length ? (
        <Empty title="Nothing here" text="No services match this filter." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr><th className="p-3">Service</th><th className="p-3">Technician</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Available</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s._id} className="border-t border-[#e9ddca]">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={s.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                      <span className="font-semibold">{s.title}</span>
                    </div>
                  </td>
                  <td className="p-3">{s.technicianName}</td>
                  <td className="p-3">{s.category}</td>
                  <td className="p-3 font-bold">{money(s.basePrice)}</td>
                  <td className="p-3">{s.isAvailable ? "Yes" : "No"}</td>
                  <td className="p-3"><StatusBadge value={s.approvalStatus} /></td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {s.approvalStatus !== "approved" && <button className="btn btn-primary px-4 py-1.5" onClick={() => decide(s._id, "approved")}>Approve</button>}
                      {s.approvalStatus !== "rejected" && <button className="btn btn-outline px-4 py-1.5" onClick={() => decide(s._id, "rejected")}>Reject</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
