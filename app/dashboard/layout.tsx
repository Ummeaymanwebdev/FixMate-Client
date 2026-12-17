"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import DashboardShell from "@/components/DashboardShell";
import { Spinner } from "@/components/ui";
import { authClient } from "@/lib/auth-client";

const ROLES = ["customer", "technician", "admin"];

// Guards every dashboard route: logged-out -> /sign-in, wrong role area -> own dashboard
export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as any;
  const role = user?.role || "customer";
  const seg = pathname.split("/")[2];
  const wrongArea = ROLES.includes(seg) && seg !== role;

  useEffect(() => {
    if (isPending) return; // never bounce while the session is still loading (reload safe)
    if (!user) router.replace(`/sign-in?callbackURL=${encodeURIComponent(pathname)}`);
    else if (wrongArea) router.replace(`/dashboard/${role}`);
  }, [isPending, user, wrongArea, role, pathname, router]);

  if (isPending || !user || wrongArea) return <Spinner className="py-40" />;
  return <DashboardShell role={role} user={user}>{children}</DashboardShell>;
}
