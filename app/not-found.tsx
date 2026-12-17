import Link from "next/link";
import { Wrench, Hammer, Cog } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="container grid min-h-[55vh] place-items-center py-12 text-center">
        <div>
          <div className="relative mx-auto h-24 w-24">
            <Wrench size={64} className="absolute left-0 top-2 -rotate-12 text-[#ce7f20]" />
            <Hammer size={52} className="absolute bottom-0 right-0 rotate-12 text-[#607938]" />
            <Cog size={30} className="absolute right-1 top-0 text-[#533416]" />
          </div>
          <p className="mt-5 text-7xl font-black">404</p>
          <h1 className="mt-3 text-2xl font-bold">This page needs a repair</h1>
          <p className="mt-2 text-[#655c49]">We couldn&apos;t find the page you are looking for.</p>
          <Link href="/" className="btn btn-primary mt-6">Back to Home</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
