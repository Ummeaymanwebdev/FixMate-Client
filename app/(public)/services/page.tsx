import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { categories } from "@/lib/constants";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
type P = Record<string, string | undefined>;

export default async function Services({ searchParams }: { searchParams: Promise<P> }) {
  const p = await searchParams;
  const q = new URLSearchParams();
  for (const k of ["search", "category", "mode", "sort", "page"]) if (p[k]) q.set(k, p[k]!);
  let d: any = { services: [], pages: 1, page: 1, total: 0 };
  try {
    const r = await fetch(`${API}/services?${q}`, { cache: "no-store" });
    if (r.ok) d = await r.json();
  } catch {}
  const link = (page: number) => {
    const n = new URLSearchParams(q);
    n.set("page", String(page));
    return `/services?${n}`;
  };

  return (
    <div className="container py-12">
      <h1 className="section-title">Browse Repair Services</h1>
      <p className="mt-2 text-[#655c49]">Find the right technician for your device or home appliance.</p>
      {/* a plain GET form: filters live in the URL, so reload and sharing keep them */}
      <form className="mt-7 grid gap-3 rounded-2xl bg-[#fff8ed] p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input className="input lg:col-span-2" name="search" defaultValue={p.search} placeholder="Search title or category" />
        <select className="input" name="category" defaultValue={p.category || ""}>
          <option value="">All categories</option>
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select className="input" name="mode" defaultValue={p.mode || ""}>
          <option value="">All modes</option>
          <option>Home Visit</option>
          <option>Shop Drop-off</option>
        </select>
        <select className="input" name="sort" defaultValue={p.sort || "newest"}>
          <option value="newest">Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
        <button className="btn btn-primary sm:col-span-2 lg:col-span-4">Apply Filters</button>
        <Link href="/services" className="btn btn-outline">
          Reset
        </Link>
      </form>
      <p className="mt-7 text-sm text-[#655c49]">{d.total} services found</p>
      {d.services.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.services.map((s: any) => (
            <ServiceCard key={s._id} service={s} />
          ))}
        </div>
      ) : (
        <div className="card mt-5 p-12 text-center">
          <h2 className="text-xl font-bold">No services found</h2>
          <p className="mt-2 text-[#655c49]">Try another keyword or remove some filters.</p>
        </div>
      )}
      {d.pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          {d.page > 1 && (
            <Link className="btn btn-outline" href={link(d.page - 1)}>
              ← Previous
            </Link>
          )}
          <span className="text-sm font-semibold">
            Page {d.page} of {d.pages}
          </span>
          {d.page < d.pages && (
            <Link className="btn btn-outline" href={link(d.page + 1)}>
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
