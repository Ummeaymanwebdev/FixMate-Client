"use client";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const { data: session, isPending } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const submitted = useRef(false);
  const emailErr = tried && !EMAIL_RX.test(email) ? "Enter a valid email address" : "";
  const passErr = tried && !password ? "Password is required" : "";

  // an already logged-in user goes straight to the dashboard
  useEffect(() => {
    if (!isPending && session?.user && !submitted.current) router.replace("/dashboard");
  }, [isPending, session, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!EMAIL_RX.test(email) || !password) return;
    setBusy(true);
    submitted.current = true;
    clearToken();
    const r = await authClient.signIn.email({ email, password });
    setBusy(false);
    if (r.error) {
      submitted.current = false;
      return toast.error(r.error.message || "Wrong email or password");
    }
    toast.success("Welcome back");
    router.push(params.get("callbackURL") || "/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit} noValidate className="card w-full max-w-md p-8">
      <p className="font-bold text-[#b96b13]">WELCOME BACK</p>
      <h1 className="mt-2 text-3xl font-black">Sign in to FixMate</h1>
      <label className="mt-6 block text-sm font-bold">Email</label>
      <input className="input mt-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {emailErr && <p className="mt-1 text-sm text-red-600">{emailErr}</p>}
      <label className="mt-4 block text-sm font-bold">Password</label>
      <input className="input mt-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {passErr && <p className="mt-1 text-sm text-red-600">{passErr}</p>}
      <button disabled={busy} className="btn btn-primary mt-6 w-full">{busy ? "Signing in..." : "Sign In"}</button>
      <p className="mt-5 text-center text-sm">
        New to FixMate? <Link className="font-bold text-[#a85f10]" href="/sign-up">Create an account</Link>
      </p>
    </form>
  );
}

export default function SignIn() {
  return (
    <div className="container grid min-h-[65vh] place-items-center py-12">
      <Suspense fallback={null}><Form /></Suspense>
    </div>
  );
}
