"use client";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const { data: session, isPending } = authClient.useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(params.get("role") === "technician" ? "technician" : "customer");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const submitted = useRef(false);

  const rules = [
    ["At least 6 characters", password.length >= 6],
    ["One uppercase letter", /[A-Z]/.test(password)],
    ["One lowercase letter", /[a-z]/.test(password)],
  ] as const;
  const passOk = rules.every((r) => r[1]);
  const nameErr = tried && name.trim().length < 2 ? "Full name is required" : "";
  const emailErr = tried && !EMAIL_RX.test(email) ? "Enter a valid email address" : "";

  useEffect(() => {
    if (!isPending && session?.user && !submitted.current) router.replace("/dashboard");
  }, [isPending, session, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (name.trim().length < 2 || !EMAIL_RX.test(email) || !passOk) return; // never submit an invalid form
    setBusy(true);
    submitted.current = true;
    clearToken();
    // role goes in as an additional field; the server hook only accepts customer / technician
    const r = await authClient.signUp.email({ name: name.trim(), email, password, role } as any);
    setBusy(false);
    if (r.error) {
      submitted.current = false;
      return toast.error(r.error.message || "Sign up failed");
    }
    toast.success("Account created successfully");
    router.push(`/dashboard/${role}`);
    router.refresh();
  }

  return (
    <form onSubmit={submit} noValidate className="card w-full max-w-lg p-8">
      <p className="font-bold text-[#b96b13]">JOIN FIXMATE</p>
      <h1 className="mt-2 text-3xl font-black">Create your account</h1>
      <label className="mt-5 block text-sm font-bold">Full Name</label>
      <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} />
      {nameErr && <p className="mt-1 text-sm text-red-600">{nameErr}</p>}
      <label className="mt-4 block text-sm font-bold">Email</label>
      <input className="input mt-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {emailErr && <p className="mt-1 text-sm text-red-600">{emailErr}</p>}
      <label className="mt-4 block text-sm font-bold">Password</label>
      <input className="input mt-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {(password.length > 0 || tried) && (
        <ul className="mt-2 space-y-1 text-sm">
          {rules.map(([t, ok]) => (
            <li key={t} className={`flex items-center gap-2 ${ok ? "text-green-700" : "text-red-600"}`}>
              {ok ? <Check size={14} /> : <X size={14} />} {t}
            </li>
          ))}
        </ul>
      )}
      <label className="mt-4 block text-sm font-bold">Join as</label>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {["customer", "technician"].map((x) => (
          <button
            type="button"
            key={x}
            onClick={() => setRole(x)}
            className={`rounded-xl border p-3 font-semibold capitalize ${role === x ? "border-[#ce7f20] bg-[#ce7f20]/15" : "border-[#d9c9ad]"}`}
          >
            {x}
          </button>
        ))}
      </div>
      <button disabled={busy} className="btn btn-primary mt-6 w-full">{busy ? "Creating..." : "Create Account"}</button>
      <p className="mt-5 text-center text-sm">
        Already registered? <Link className="font-bold text-[#a85f10]" href="/sign-in">Sign in</Link>
      </p>
    </form>
  );
}

export default function SignUp() {
  return (
    <div className="container grid min-h-[65vh] place-items-center py-12">
      <Suspense fallback={null}><Form /></Suspense>
    </div>
  );
}
