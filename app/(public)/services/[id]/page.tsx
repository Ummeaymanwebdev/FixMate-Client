import { notFound } from "next/navigation";
import { MapPin, Clock } from "lucide-react";
import RequestRepair from "@/components/RequestRepair";
import { Avatar } from "@/components/ui";
import { money } from "@/lib/constants";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let s: any = null;
  try {
    const r = await fetch(`${API}/services/${id}`, { cache: "no-store" });
    if (r.ok) s = await r.json();
  } catch {}
  if (!s) notFound();

  return (
    <div className="container py-12">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <img src={s.image} alt={s.title} className="h-[360px] w-full rounded-3xl object-cover" />
          <span className="mt-6 inline-block rounded-full bg-[#607938]/15 px-4 py-2 text-sm font-bold">{s.category}</span>
          <h1 className="mt-4 text-4xl font-black">{s.title}</h1>
          <p className="mt-4 leading-8 text-[#655c49]">{s.description}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm">
            <span className="flex gap-2">
              <Clock size={18} />
              {s.estimatedDuration}
            </span>
            <span className="flex gap-2">
              <MapPin size={18} />
              {s.serviceArea}
            </span>
            <span className="rounded-full bg-[#ce7f20]/15 px-3 py-1 font-semibold">{s.serviceMode}</span>
          </div>
        </div>
        <aside className="card h-fit p-6">
          <p className="text-sm text-[#655c49]">Starting price</p>
          <p className="mt-1 text-3xl font-black text-[#b96b13]">{money(s.basePrice)}+</p>
          <h2 className="mt-7 font-bold">Technician</h2>
          <div className="mt-3 flex items-center gap-3">
            <Avatar name={s.technician?.name || s.technicianName} image={s.technician?.image} size={48} />
            <p className="font-semibold">{s.technician?.name || s.technicianName}</p>
          </div>
          {s.technician?.area && <p className="mt-1 text-sm text-[#655c49]">{s.technician.area}</p>}
          {s.technician?.bio && <p className="mt-2 text-sm text-[#655c49]">{s.technician.bio}</p>}
          <RequestRepair serviceId={String(s._id)} technicianEmail={s.technicianEmail} />
        </aside>
      </div>
    </div>
  );
}
