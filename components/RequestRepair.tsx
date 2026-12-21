"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { call } from "@/lib/api";

export default function RequestRepair({ serviceId, technicianEmail }: { serviceId: string; technicianEmail: string }) {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as any;
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ customerPhone: "", address: "", preferredDate: "", problemDescription: "" });
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));
  const today = new Date().toISOString().slice(0, 10);

  if (isPending) return <div className="mt-7 h-12 animate-pulse rounded-full bg-[#e4d5ba]" />;
  if (!user)
    return (
      <>
        <Link href={`/sign-in?callbackURL=${encodeURIComponent(`/services/${serviceId}`)}`} className="btn btn-primary mt-7 w-full">
          Request Repair
        </Link>
        <p className="mt-3 text-center text-xs text-[#655c49]">You will be asked to sign in first.</p>
      </>
    );
  if (user.role !== "customer")
    return (
      <>
        <button disabled className="btn btn-primary mt-7 w-full opacity-50">Request Repair</button>
        <p className="mt-3 rounded-xl bg-[#eedfc7] p-3 text-center text-sm">Only customers can request a repair.</p>
      </>
    );
  if (user.email === technicianEmail)
    return <p className="mt-7 rounded-xl bg-[#eedfc7] p-3 text-center text-sm">This is your own service.</p>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (f.problemDescription.trim().length < 20) return toast.error("Describe the problem in at least 20 characters");
    setBusy(true);
    try {
      await call("/bookings", { method: "POST", body: JSON.stringify({ serviceId, ...f }) });
      toast.success("Repair request sent successfully");
      setSent(true);
      setOpen(false);
    } catch (err: any) {
      toast.error(err.message); // e.g. "You already have an active request for this service"
    } finally {
      setBusy(false);
    }
  }

  if (sent)
    return (
      <div className="mt-7 rounded-xl bg-green-50 p-4 text-center text-sm">
        <p className="font-bold text-green-800">Your request was sent.</p>
        <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-3 w-full">Go to My Bookings</Link>
      </div>
    );
  if (!open)
    return <button onClick={() => setOpen(true)} className="btn btn-primary mt-7 w-full">Request Repair</button>;
  return (
    <form onSubmit={submit} className="mt-7 space-y-3">
      <div>
        <label className="text-xs font-bold">Name</label>
        <input className="input mt-1 bg-[#f1e7d3]" readOnly value={user.name} />
      </div>
      <div>
        <label className="text-xs font-bold">Email</label>
        <input className="input mt-1 bg-[#f1e7d3]" readOnly value={user.email} />
      </div>
      <input className="input" required placeholder="Phone number" value={f.customerPhone} onChange={(e) => set("customerPhone", e.target.value)} />
      <input className="input" required placeholder="Address" value={f.address} onChange={(e) => set("address", e.target.value)} />
      <div>
        <label className="text-xs font-bold">Preferred date</label>
        <input className="input mt-1" required type="date" min={today} value={f.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} />
      </div>
      <textarea
        className="input min-h-28"
        required
        placeholder="Describe the problem (min 20 characters)"
        value={f.problemDescription}
        onChange={(e) => set("problemDescription", e.target.value)}
      />
      <button disabled={busy} className="btn btn-primary w-full">{busy ? "Sending..." : "Send Request"}</button>
      <button type="button" onClick={() => setOpen(false)} className="w-full text-sm text-[#655c49]">Cancel</button>
    </form>
  );
}
