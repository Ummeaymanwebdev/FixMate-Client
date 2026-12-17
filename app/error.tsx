"use client";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container grid min-h-[60vh] place-items-center text-center">
      <div>
        <AlertTriangle size={56} className="mx-auto text-[#ce7f20]" />
        <h1 className="mt-4 text-3xl font-black">Something went wrong</h1>
        <p className="mt-3 text-[#655c49]">An unexpected error happened. Please try again.</p>
        {error?.digest && <p className="mt-1 text-xs text-[#655c49]">Ref: {error.digest}</p>}
        <button onClick={() => reset()} className="btn btn-primary mt-5">Try Again</button>
      </div>
    </div>
  );
}
