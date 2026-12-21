"use client";
import { ReactNode, JSX } from "react";
import { STATUS_STYLE } from "@/lib/constants";

export function StatusBadge({ value }: { value: string }): React.JSX.Element {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${STATUS_STYLE[value] || "bg-gray-100 text-gray-600"}`}>
      {value}
    </span>
  );
}

export function Spinner({ className = "py-16" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#607938]/25 border-t-[#607938]" />
    </div>
  );
}

export function Empty({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="card p-12 text-center">
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="mt-2 text-sm text-[#655c49]">{text}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="card p-8 text-center">
      <p className="font-bold text-red-700">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary mt-4">
          Try again
        </button>
      )}
    </div>
  );
}

export function PageTitle({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-black">{title}</h2>
        {sub && <p className="mt-1 text-sm text-[#655c49]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="card p-6">
      <p className="text-sm text-[#655c49]">{label}</p>
      <p className="mt-3 text-3xl font-black text-[#607938]">{value}</p>
    </div>
  );
}

export function ConfirmModal({
  open, title, text, confirmLabel = "Confirm", busy, onConfirm, onClose, children,
}: {
  open: boolean; title: string; text?: string; confirmLabel?: string; busy?: boolean;
  onConfirm: () => void; onClose: () => void; children?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-[#fff9ef] p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-black">{title}</h3>
        {text && <p className="mt-2 text-sm text-[#655c49]">{text}</p>}
        {children}
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn btn-outline" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={onConfirm} disabled={busy}>
            {busy ? "Please wait..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const ROLE_STYLE: Record<string, string> = {
  customer: "bg-blue-100 text-blue-700",
  technician: "bg-amber-100 text-amber-700",
  admin: "bg-purple-100 text-purple-700",
};
export function RoleBadge({ role }: { role: string }): React.JSX.Element {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${ROLE_STYLE[role] || "bg-gray-100 text-gray-600"}`}>
      {role}
    </span>
  );
}

export function Avatar({ name, image, size = 40 }: { name?: string; image?: string | null; size?: number }) {
  const s = { width: size, height: size };
  if (image) return <img src={image} alt={name || "avatar"} style={s} className="rounded-full object-cover" />;
  return (
    <span style={s} className="grid shrink-0 place-items-center rounded-full bg-[#607938] font-black text-white">
      {(name || "?").trim()[0]?.toUpperCase()}
    </span>
  );
}
