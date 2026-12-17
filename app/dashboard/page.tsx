"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui";
import { authClient } from "@/lib/auth-client";

// /dashboard -> your own role dashboard
export default function DashboardIndex() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  useEffect(() => {
    if (!isPending && session?.user) router.replace(`/dashboard/${(session.user as any).role || "customer"}`);
  }, [isPending, session, router]);
  return <Spinner className="py-40" />;
}
