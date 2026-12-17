"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, ConfirmModal, ErrorBox, PageTitle, Spinner } from "@/components/ui";
import { call } from "@/lib/api";
import { fmtDate } from "@/lib/constants";
import { authClient } from "@/lib/auth-client";
import { useApi } from "@/lib/useApi";

export default function Users() {
  const { data, loading, error, reload } = useApi<any[]>("/admin/users");
  const { data: session } = authClient.useSession();
  const me = (session?.user as any)?.email;
  const [pick, setPick] = useState<{ id: string; name: string; role: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function save() {
    if (!pick) return;
    setBusy(true);
    try {
      await call(`/admin/users/${pick.id}/role`, { method: "PATCH", body: JSON.stringify({ role: pick.role }) });
      toast.success("Role updated");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(false);
      setPick(null);
      reload();
    }
  }

  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Manage Users" sub="Change a user's role. You cannot change your own." />
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[#eedfc7] text-xs uppercase">
            <tr><th className="p-3">Photo</th><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Joined</th><th className="p-3">Role</th></tr>
          </thead>
          <tbody>
            {data?.map((u) => (
              <tr key={u._id} className="border-t border-[#e9ddca]">
                <td className="p-3"><Avatar name={u.name} image={u.image} size={36} /></td>
                <td className="p-3 font-semibold">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{fmtDate(u.createdAt)}</td>
                <td className="p-3">
                  <select
                    className="input w-auto py-1.5"
                    value={u.role || "customer"}
                    disabled={u.email === me}
                    onChange={(e) => setPick({ id: u._id, name: u.name, role: e.target.value })}
                  >
                    {["customer", "technician", "admin"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConfirmModal
        open={!!pick}
        title="Change role?"
        text={pick ? `Make ${pick.name} a ${pick.role}.` : ""}
        busy={busy}
        onConfirm={save}
        onClose={() => setPick(null)}
      />
    </div>
  );
}
