"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import ServiceForm from "@/components/ServiceForm";
import { ConfirmModal, Empty, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";
import { call } from "@/lib/api";
import { money } from "@/lib/constants";
import { authClient } from "@/lib/auth-client";
import { useApi } from "@/lib/useApi";

export default function MyServices() {
  const { data, loading, error, reload } = useApi<any[]>("/services/mine");
  const { data: session } = authClient.useSession();
  const u = session?.user as any;
  const [del, setDel] = useState<string | null>(null);
  const [edit, setEdit] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  async function remove() {
    setBusy(true);
    try {
      await call(`/services/${del}`, { method: "DELETE" });
      toast.success("Service deleted");
      setDel(null);
      reload();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function toggle(s: any) {
    try {
      await call(`/services/${s._id}/availability`, { method: "PATCH", body: JSON.stringify({ isAvailable: !s.isAvailable }) });
      toast.success(s.isAvailable ? "Service hidden from public pages" : "Service is available again");
      reload();
    } catch (e: any) {
      toast.error(e.message);
    }
  }

  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="My Services" sub="Create, edit, hide or delete your services" action={<Link href="/dashboard/technician/add-service" className="btn btn-primary">+ Add Service</Link>} />
      {!data?.length ? (
        <Empty title="No services yet" text="Add your first repair service to start getting requests.">
          <Link href="/dashboard/technician/add-service" className="btn btn-primary">Add a service</Link>
        </Empty>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-[#eedfc7] text-xs uppercase">
              <tr><th className="p-3">Service</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Approval</th><th className="p-3">Available</th><th className="p-3">Actions</th></tr>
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
                  <td className="p-3">{s.category}</td>
                  <td className="p-3 font-bold">{money(s.basePrice)}</td>
                  <td className="p-3"><StatusBadge value={s.approvalStatus} /></td>
                  <td className="p-3">
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input type="checkbox" className="peer sr-only" checked={s.isAvailable} onChange={() => toggle(s)} />
                      <span className="h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-[#607938]" />
                      <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
                    </label>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button className="btn btn-outline px-4 py-1.5" onClick={() => setEdit(s)}>Edit</button>
                      <button className="btn btn-outline px-4 py-1.5 text-red-700" onClick={() => setDel(s._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmModal open={!!del} title="Delete this service?" text="This cannot be undone." confirmLabel="Delete" busy={busy} onConfirm={remove} onClose={() => setDel(null)} />
      {edit && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/50 p-4" onClick={() => setEdit(null)}>
          <div className="mx-auto my-8 max-w-2xl rounded-2xl bg-[#fff9ef] p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-1 text-xl font-black">Edit service</h3>
            <p className="mb-4 text-sm text-[#655c49]">After editing, the service goes back to admin approval.</p>
            <ServiceForm
              initial={edit}
              technician={u && { name: u.name, email: u.email }}
              submitLabel="Save changes"
              onSubmit={async (v) => {
                await call(`/services/${edit._id}`, { method: "PATCH", body: JSON.stringify(v) });
                toast.success("Updated, waiting for admin approval");
                setEdit(null);
                reload();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
