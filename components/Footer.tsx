import Link from "next/link";
import { Wrench, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

// the new X logo (not the old Twitter bird)
function XLogo({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const CATS = ["Smartphone", "Laptop & PC", "AC", "Refrigerator", "TV", "Washing Machine", "Electrical"];

export default function Footer() {
  const social = "grid h-9 w-9 place-items-center rounded-full border border-white/25 text-[#e7a03e] hover:bg-[#ce7f20] hover:text-[#211b0d]";
  return (
    <footer className="bg-[#30351d] py-14 text-[#fff9ef]">
      <div className="container grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-3xl font-black">
            <Wrench className="text-[#ce7f20]" />
            Fix<span className="text-[#ce7f20]">Mate</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/70">
            Reliable repairs, verified professionals and a better way to get your devices working again.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className={social}><XLogo /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className={social}><Facebook size={17} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className={social}><Instagram size={17} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}><Linkedin size={17} /></a>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-[#e7a03e]">Quick Links</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/75">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About / How It Works</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-[#e7a03e]">Popular Categories</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/75">
            {CATS.map((x) => (
              <Link key={x} href={`/services?category=${encodeURIComponent(x)}`}>{x}</Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-[#e7a03e]">Contact</h3>
          <div className="mt-4 grid gap-4 text-sm text-white/75">
            <p className="flex gap-2"><Mail size={17} /> support@fixmate.example</p>
            <p className="flex gap-2"><Phone size={17} /> +880 1700-000000</p>
            <p className="flex gap-2"><MapPin size={17} /> Dhaka, Bangladesh</p>
          </div>
        </div>
      </div>
      <div className="container mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} FixMate. All rights reserved.
      </div>
    </footer>
  );
}
