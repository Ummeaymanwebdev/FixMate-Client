
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  LayoutDashboard,
  ClipboardList,
  Wallet,
  Users,
  Wrench,
  Package,
  PlusCircle,
  UserRound,
  House,
  Menu,
  X,
  LogOut,
  Inbox,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { Avatar, RoleBadge } from "@/components/ui";

type MenuItem = [string, string, React.ElementType];

const MENU: Record<string, MenuItem[]> = {
  customer: [
    ["Overview", "/dashboard/customer", LayoutDashboard],
    ["My Bookings", "/dashboard/customer/bookings", ClipboardList],
    ["Payment History", "/dashboard/customer/payments", Wallet],
  ],
  technician: [
    ["Overview", "/dashboard/technician", LayoutDashboard],
    ["Add Service", "/dashboard/technician/add-service", PlusCircle],
    ["My Services", "/dashboard/technician/my-services", Package],
    ["Manage Requests", "/dashboard/technician/requests", Inbox],
  ],
  admin: [
    ["Overview", "/dashboard/admin", LayoutDashboard],
    ["Manage Users", "/dashboard/admin/users", Users],
    ["Service Approval", "/dashboard/admin/services", Wrench],
    ["All Bookings", "/dashboard/admin/bookings", ClipboardList],
    ["Transactions", "/dashboard/admin/transactions", Wallet],
  ],
};

// Dashboard layout: collapsible sidebar + top bar (no public navbar/footer)
type DashboardUser = {
  name: string;
  image?: string | null;
};

export default function DashboardShell({
  role,
  user,
  children,
}: {
  role: string;
  user: DashboardUser;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => setOpen(false), [path]);

  const items: MenuItem[] = [
    ...(MENU[role] || MENU.customer),
    ["Update Profile", "/dashboard/profile", UserRound],
  ];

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

  return (
    <div className="min-h-screen bg-[#f6ecda]">
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#30351d] p-5 text-white transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-black"
          >
            <Wrench className="text-[#ce7f20]" />
            Fix<span className="text-[#ce7f20]">Mate</span>
          </Link>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <p className="mt-8 px-3 text-xs font-black uppercase tracking-wider text-[#e7a03e]">
          {role} workspace
        </p>

        <nav className="mt-2 flex-1 space-y-1 overflow-y-auto">
          {items.map(([name, href, Icon]) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${
                path === href
                  ? "bg-[#ce7f20] text-[#211b0d]"
                  : "hover:bg-white/10"
              }`}
            >
              <Icon size={18} />
              {name}
            </Link>
          ))}
        </nav>

        <button
          onClick={signOut}
          disabled={signingOut}
          className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-300 hover:bg-white/10 disabled:opacity-50"
        >
          <LogOut size={18} />
          {signingOut ? "Signing out..." : "Sign Out"}
        </button>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#e2d0b2] bg-[#fff9ef] px-4 sm:px-6">
          <button
            className="rounded-lg border border-[#d9c9ad] p-2 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <Link
            href="/"
            className="hidden items-center gap-2 text-sm font-semibold text-[#607938] sm:flex"
          >
            <House size={17} />
            Back to Home
          </Link>

          <div className="ml-auto flex items-center gap-3">
            <Link href="/" className="sm:hidden" aria-label="Home">
              <House size={20} />
            </Link>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold leading-tight">{user.name}</p>
              <RoleBadge role={role} />
            </div>

            <Link href="/dashboard/profile" aria-label="Profile">
              <Avatar name={user.name} image={user.image} size={40} />
            </Link>
          </div>
        </header>

        <main className="w-full p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
