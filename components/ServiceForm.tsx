"use client";
import { useState } from "react";
import { toast } from "sonner";
import { categories, modes } from "@/lib/constants";
import { uploadImage } from "@/lib/api";

export type ServiceValues = {
  title: string; category: string; description: string; image: string;
  basePrice: string | number; estimatedDuration: string; serviceMode: string; serviceArea: string;
};
export const emptyService: ServiceValues = {
  title: "", category: categories[0], description: "", image: "", basePrice: "", estimatedDuration: "", serviceMode: modes[0], serviceArea: "",
};

export default function ServiceForm({
  initial = emptyService, submitLabel, onSubmit, technician,
}: { initial?: ServiceValues; submitLabel: string; onSubmit: (v: ServiceValues) => Promise<void>; technician?: { name: string; email: string } }) {
  const [v, setV] = useState<ServiceValues>(initial);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (k: keyof ServiceValues, val: string) => setV((p) => ({ ...p, [k]: val }));

  async function pick(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      set("image", await uploadImage(file));
      toast.success("Image uploaded");
    } catch (e: unknown) {
  toast.error(
    e instanceof Error ? e.message : "Image upload failed"
  );
} finally {
      setUploading(false);
    }
  }
  async function submit(e: React.FormEvent) {
    if (busy || uploading) return;
    e.preventDefault();
    if (!v.image) return toast.error("Please upload a service image");
    setBusy(true);
    try {
      await onSubmit(v);
    } catch (err: unknown) {
  toast.error(
    err instanceof Error ? err.message : "Failed to save service"
  );
} finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {technician && (
        <>
          <div>
            <label className="text-sm font-bold">Technician name</label>
            <input className="input mt-1 bg-[#f1e7d3]" readOnly value={technician.name} />
          </div>
          <div>
            <label className="text-sm font-bold">Technician email</label>
            <input className="input mt-1 bg-[#f1e7d3]" readOnly value={technician.email} />
          </div>
        </>
      )}
      <div className="sm:col-span-2">
        <label className="text-sm font-bold">Service title</label>
        <input className="input mt-1" required minLength={3} value={v.title} onChange={(e) => set("title", e.target.value)} />
      </div>
      <div>
        <label className="text-sm font-bold">Category</label>
        <select className="input mt-1" value={v.category} onChange={(e) => set("category", e.target.value)}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-bold">Service mode</label>
        <select className="input mt-1" value={v.serviceMode} onChange={(e) => set("serviceMode", e.target.value)}>
          {modes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-bold">Base price (USD)</label>
        <input className="input mt-1" required type="number" min="1" step="0.01" value={v.basePrice} onChange={(e) => set("basePrice", e.target.value)} />
      </div>
      <div>
        <label className="text-sm font-bold">Estimated duration</label>
        <input className="input mt-1" required placeholder="e.g. 2-3 hours" value={v.estimatedDuration} onChange={(e) => set("estimatedDuration", e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-bold">Service area</label>
        <input className="input mt-1" required placeholder="e.g. Dhanmondi, Dhaka" value={v.serviceArea} onChange={(e) => set("serviceArea", e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-bold">Description</label>
        <textarea className="input mt-1 min-h-28" required minLength={10} value={v.description} onChange={(e) => set("description", e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-bold">Service image</label>
        <div className="mt-1 flex flex-wrap items-center gap-4">
          <input type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} />
          {uploading && <span className="text-sm">Uploading...</span>}
          {v.image && <img src={v.image} alt="preview" className="h-20 w-28 rounded-lg object-cover" />}
        </div>
      </div>
      <button disabled={busy || uploading} className="btn btn-primary sm:col-span-2">
        {busy ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
