
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import {
  Smartphone,
  Laptop,
  Snowflake,
   Refrigerator,
  Tv,
  WashingMachine,
  Plug,
  MoreHorizontal,
  ShieldCheck,
  Search,
  ArrowRight,
  Zap,
  CreditCard,
  Headphones,
} from "lucide-react";

import ServiceCard from "@/components/ServiceCard";

// Category icon type
const cats: [string, LucideIcon][] = [
  ["Smartphone", Smartphone],
  ["Laptop & PC", Laptop],
  ["AC", Snowflake],
  ["Refrigerator",   Refrigerator],
  ["TV", Tv],
  ["Washing Machine", WashingMachine],
  ["Electrical", Plug],
  ["More Services", MoreHorizontal],
];

// Featured services
async function featured() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/services`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();

    if (!Array.isArray(data.services)) {
      return [];
    }

    return data.services.slice(0, 6);
  } catch {
    return [];
  }
}

export default async function Home() {
  const services = await featured();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-[#eedfc7]">
        <div className="container grid min-h-[455px] items-center gap-8 py-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#607938]/15 px-4 py-2 text-sm font-bold text-[#3c4b24]">
              <ShieldCheck size={17} />
              Trusted by 50K+ Customers
            </span>

            <h1 className="max-w-[620px] text-5xl font-black leading-[1.06] tracking-[-.055em] sm:text-6xl">
              Fix Your Devices &amp; Home Appliances with{" "}
              <span className="text-[#ce7f20]">FixMate</span>
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-8 text-[#514936]">
              Book verified technicians for all your repair needs — quickly,
              safely, and hassle-free.
            </p>

            <form
              action="/services"
              className="mt-7 flex max-w-[690px] items-center rounded-full bg-white p-2 shadow-lg"
            >
              <Search className="ml-3 shrink-0" />

              <input
                name="search"
                placeholder="Search for services (e.g. AC repair, laptop service...)"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
              />

              <button className="btn btn-primary">
                Search <ArrowRight size={17} />
              </button>
            </form>
          </div>

          <div className="relative">
            <img
              src="https://i.ibb.co.com/1GcwJ4Sw/Fix-Mate-Hero-Banner.png"
              alt="FixMate Home Repair Technician"
              className="h-[340px] w-full rounded-[34px] object-cover shadow-2xl lg:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-[#607938] p-4 font-bold text-white shadow-xl">
              Repair Made Simple
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container relative z-10">
        <div className="grid grid-cols-2 overflow-hidden rounded-[22px] bg-[#30351d] text-white shadow-xl sm:grid-cols-4 lg:grid-cols-8">
          {cats.map(([name, Icon], i) => (
            <Link
              key={name}
              href={
                i === 7
                  ? "/services"
                  : `/services?category=${encodeURIComponent(name)}`
              }
              className="group flex min-h-[116px] flex-col items-center justify-center gap-3 border-b border-r border-white/15 px-3 py-5 text-center hover:bg-[#607938]"
            >
              <Icon
                className="text-[#e6a03d] group-hover:scale-110"
                size={29}
              />

              <span className="text-sm font-semibold">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Services */}
      <section className="container py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <span className="mb-2 block h-1.5 w-12 rounded-full bg-[#ce7f20]" />

            <h2 className="section-title">Popular Repair Services</h2>

            <p className="mt-2 text-[#655c49]">
              Highly rated and frequently booked services
            </p>
          </div>

          <Link
            href="/services"
            className="btn btn-outline border-[#a96518] text-[#6a431b]"
          >
            View All Services →
          </Link>
        </div>

        {services.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s: any) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <h3 className="text-xl font-bold">
              Services are getting ready
            </h3>

            <p className="mt-2 text-[#655c49]">
              Run the server and seed command to load demo services.
            </p>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-[#fff8ed] py-16">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">How FixMate Works</h2>

            <p className="mt-2 text-[#655c49]">
              Four simple steps to get your device back in shape
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Find a Service", "Browse trusted repair services near you."],
              ["02", "Send a Request", "Tell us what needs to be fixed."],
              ["03", "Technician Fixes It", "Track the job as work progresses."],
              ["04", "Pay After Completion", "Pay securely when the work is done."],
            ].map(([n, t, d]) => (
              <article className="card p-6" key={n}>
                <b className="text-4xl text-[#ce7f20]">{n}</b>

                <h3 className="mt-4 text-xl font-bold">{t}</h3>

                <p className="mt-2 leading-7 text-[#655c49]">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose FixMate */}
      <section className="bg-[#30351d] py-9 text-white">
        <div className="container grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [ShieldCheck, "Verified Technicians", "Skilled and background-checked"],
            [Zap, "Fast Booking", "Get help without the hassle"],
            [CreditCard, "Secure Payment", "Pay only after service"],
            [Headphones, "24/7 Support", "We're here to help anytime"],
          ].map(([Icon, t, d]: any) => (
            <div className="flex items-center gap-4" key={t}>
              <Icon size={37} className="text-[#e6a03d]" />

              <div>
                <h3 className="font-bold">{t}</h3>

                <p className="text-sm text-white/65">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
