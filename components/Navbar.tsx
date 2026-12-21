
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Wrench,
  Menu,
  X,
  LayoutDashboard,
  UserRound,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { Avatar, RoleBadge } from "@/components/ui";

const LINKS = [
  ["Home", "/"],
  ["Services", "/services"],
  ["How It Works", "/about"],
];

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const box = useRef<HTMLDivElement>(null);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as any;

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [path]);
useEffect(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      setMenu(false);
    }
  };

  document.addEventListener("keydown", handleEscape);

  return () => {
    document.removeEventListener("keydown", handleEscape);
  };
}, []); 

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) {
        setMenu(false);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function signOut() {
    if (signingOut) return;

    setSigningOut(true);

    try {
      await authClient.signOut();
      clearToken();
      toast.success("Signed out successfully");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out");
    } finally {
      setSigningOut(false);
    }
  }

  const active = (h: string) =>
    h === "/" ? path === "/" : path.startsWith(h);

  return (
    <header className="sticky top-0 z-50 bg-[#30351d] text-white shadow-lg">
      <div className="container flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-3xl font-black">
          <Wrench className="text-[#ce7f20]" />
          Fix<span className="text-[#ce7f20]">Mate</span>
        </Link>

        <nav className="hidden gap-8 lg:flex">
          {LINKS.map(([n, h]) => (
            <Link
              key={h}
              href={h}
              className={
                active(h)
                  ? "border-b-2 border-[#f3a83e] pb-1 text-[#f3a83e]"
                  : "pb-1 hover:text-[#f3a83e]"
              }
            >
              {n}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/20" />
          ) : user ? (
            <div className="relative" ref={box}>
              <button
                onClick={() => setMenu(!menu)}
                className="flex items-center gap-2 rounded-full border border-white/25 py-1 pl-1 pr-3"
              >
                <Avatar name={user.name} image={user.image} size={36} />
                <ChevronDown size={16} />
              </button>

              {menu && (
                <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl bg-[#fff9ef] text-[#292817] shadow-2xl">
                  <div className="border-b border-[#e2d0b2] p-4">
                    <p className="truncate font-bold">{user.name}</p>
                    <p className="truncate text-xs text-[#655c49]">
                      {user.email}
                    </p>
                    <div className="mt-2">
                      <RoleBadge role={user.role || "customer"} />
                    </div>
                  </div>

                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#eedfc7]"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <Link
                    href="/dashboard/profile"
                    className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#eedfc7]"
                  >
                    <UserRound size={17} />
                    Update Profile
                  </Link>

                  <button
                    onClick={signOut}
                    disabled={signingOut}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-700 hover:bg-[#eedfc7] disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {signingOut ? "Signing out..." : "Sign Out"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link className="btn btn-outline" href="/sign-in">
                Sign In
              </Link>
              <Link className="btn btn-primary" href="/sign-up">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="grid gap-4 bg-[#30351d] p-5 md:hidden">
          {LINKS.map(([n, h]) => (
            <Link
              href={h}
              key={h}
              className={active(h) ? "text-[#f3a83e]" : ""}
            >
              {n}
            </Link>
          ))}

          {user ? (
            <>
              <div className="flex items-center gap-3 border-t border-white/15 pt-4">
                <Avatar name={user.name} image={user.image} size={38} />
                <div>
                  <p className="font-bold">{user.name}</p>
                  <RoleBadge role={user.role || "customer"} />
                </div>
              </div>

              <Link href="/dashboard">Dashboard</Link>
              <Link href="/dashboard/profile">Update Profile</Link>

              <button
                onClick={signOut}
                disabled={signingOut}
                className="text-left text-red-300 disabled:opacity-50"
              >
                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </>
          ) : (
            <>
              <Link href="/sign-in">Sign In</Link>
              <Link href="/sign-up">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
