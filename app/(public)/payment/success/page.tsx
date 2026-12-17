"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { call } from "@/lib/api";
import { money } from "@/lib/constants";

function Status() {
  const p = useSearchParams();
  const [msg, setMsg] = useState("Verifying payment...");
  useEffect(() => {
    const id = p.get("session_id");
    if (!id) return setMsg("No payment session found.");
    call(`/payments/verify?session_id=${encodeURIComponent(id)}`)
      .then((d) => setMsg(`Payment successful: ${money(d.amount)} paid. Transaction ${d.transactionId}`))
      .catch((e) => setMsg(e.message));
  }, [p]);
  return <p className="mt-4 break-all">{msg}</p>;
}

export default function Success() {
  return (
    <div className="container grid min-h-[55vh] place-items-center">
      <div className="card max-w-lg p-10 text-center">
        <h1 className="text-3xl font-black">Payment status</h1>
        <Suspense fallback={<p className="mt-4">Loading...</p>}>
          <Status />
        </Suspense>
        <Link className="btn btn-primary mt-6" href="/dashboard/customer/bookings">
          My Bookings
        </Link>
      </div>
    </div>
  );
}
