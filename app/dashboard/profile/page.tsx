"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Avatar, ErrorBox, PageTitle, RoleBadge, Spinner } from "@/components/ui";
import { call, uploadImage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { useApi } from "@/lib/useApi";

export default function Profile() {
  const { data, loading, error, reload } = useApi("/users/me");
  const [f, setF] = useState({ name: "", phone: "", area: "", bio: "", image: "" });
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  useEffect(() => {
    if (data) setF({ name: data.name, phone: data.phone, area: data.area, bio: data.bio, image: data.image });
  }, [data]);
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));

  async function photo(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      set("image", await uploadImage(file));
      toast.success("Photo uploaded. Press Save to keep it");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setUploading(false);
    }
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await call("/users/profile", { method: "PATCH", body: JSON.stringify(f) });
      toast.success("Profile updated");
      // refresh the session so the navbar and the dashboard top bar show the new name/photo immediately
      authClient.$store.notify("$sessionSignal");
      reload();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div>
      <PageTitle title="Update Profile" sub="Your name and photo update everywhere without logging out" />
      <form onSubmit={save} className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Avatar name={f.name} image={f.image} size={72} />
          <div>
            <input type="file" accept="image/*" onChange={(e) => photo(e.target.files?.[0])} />
            {uploading && <p className="mt-1 text-sm">Uploading...</p>}
          </div>
        </div>
        <div>
          <label className="text-sm font-bold">Email (read-only)</label>
          <input className="input mt-1 bg-[#f1e7d3]" readOnly value={data.email} />
        </div>
        <div>
          <label className="text-sm font-bold">Role (read-only)</label>
          <div className="input mt-1 bg-[#f1e7d3]"><RoleBadge role={data.role} /></div>
        </div>
        <div><label className="text-sm font-bold">Full name</label><input className="input mt-1" required minLength={2} value={f.name} onChange={(e) => set("name", e.target.value)} /></div>
        <div><label className="text-sm font-bold">Phone</label><input className="input mt-1" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="text-sm font-bold">Area</label><input className="input mt-1" placeholder="e.g. Mirpur, Dhaka" value={f.area} onChange={(e) => set("area", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="text-sm font-bold">Bio</label><textarea className="input mt-1 min-h-24" maxLength={400} value={f.bio} onChange={(e) => set("bio", e.target.value)} /></div>
        <button disabled={busy || uploading} className="btn btn-primary sm:col-span-2">{busy ? "Saving..." : "Save changes"}</button>
      </form>
    </div>
  );
}
