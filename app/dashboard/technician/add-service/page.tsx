"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import ServiceForm from "@/components/ServiceForm";
import { PageTitle } from "@/components/ui";
import { call } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function AddService() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const u = session?.user as any;
  return (
    <div>
      <PageTitle title="Add Service" sub="New services stay pending until an admin approves them" />
      <div className="card max-w-3xl p-6">
        <ServiceForm
          technician={u && { name: u.name, email: u.email }}
          submitLabel="Submit for approval"
          onSubmit={async (v) => {
            await call("/services", { method: "POST", body: JSON.stringify(v) });
            toast.success("Service added, waiting for admin approval");
            router.push("/dashboard/technician/my-services");
          }}
        />
      </div>
    </div>
  );
}
