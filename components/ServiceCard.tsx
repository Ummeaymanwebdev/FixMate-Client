"use client";

import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { money } from "@/lib/constants";

interface Service {
  _id: string;
  image?: string;
  title: string;
  category: string;
  description: string;
  serviceArea: string;
  basePrice: number;
  technicianName: string;
}

export default function ServiceCard({ service: s }: { service: Service }) {
  return (
    <article className="card flex h-full flex-col">
      <div className="relative h-48 bg-[#e4d5ba]">
        <img
 src={s.image || "https://placehold.co/600x400?text=Service+Image"}
  alt={s.title}
  loading="lazy"
  decoding="async"
  className="h-full w-full object-cover"
  onError={(e) => {
  const fallbackImage =
    "https://placehold.co/600x400?text=Service+Image";

  if (e.currentTarget.src !== fallbackImage) {
    e.currentTarget.src = fallbackImage;
  }
}}
/>
        <span className="absolute left-3 top-3 rounded-full bg-[#ce7f20] px-3 py-1 text-xs font-bold">
          {s.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex justify-between gap-2">
          <h3 className="text-lg font-bold">{s.title}</h3>
          <span className="flex items-center gap-1 text-sm">
            <Star size={14} className="fill-[#ce7f20] text-[#ce7f20]" />
            4.8
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-[#655c49]">
          {s.description}
        </p>

        <div className="mt-auto flex justify-between pt-5 text-sm">
          <span className="flex items-center gap-1 text-[#655c49]">
            <MapPin size={15} />
            {s.serviceArea}
          </span>
          <b className="text-xl text-[#b96b13]">
            {money(s.basePrice)}+
          </b>
        </div>

        <div className="mt-4 flex justify-between border-t border-[#e9ddca] pt-3 text-sm">
          <span>By {s.technicianName}</span>
          <Link
            className="font-bold text-[#607938]"
            href={`/services/${s._id}`}
          >
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}