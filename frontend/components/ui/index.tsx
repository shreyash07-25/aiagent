"use client";
import { ReactNode } from "react";
import { Inbox, Loader2, X } from "lucide-react";

export const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>
);

export function Button({ variant = "primary", className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  const c = { primary: "bg-indigo-600 text-white hover:bg-indigo-700", ghost: "border border-slate-300 text-slate-700 hover:bg-slate-50", danger: "text-red-600 hover:bg-red-50" }[variant];
  return <button {...p} className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition disabled:opacity-50 ${c} ${className}`} />;
}

export const Badge = ({ tone, children }: { tone: "green" | "gray" | "red" | "blue"; children: ReactNode }) => {
  const t = { green: "bg-emerald-50 text-emerald-700", gray: "bg-slate-100 text-slate-600", red: "bg-red-50 text-red-700", blue: "bg-indigo-50 text-indigo-700" }[tone];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${t}`}>{children}</span>;
};

export const PageHeader = ({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
    <div><h1 className="text-2xl font-semibold text-slate-900">{title}</h1><p className="text-sm text-slate-500">{sub}</p></div>
    {action}
  </div>
);

export const Spinner = () => <div className="flex justify-center p-10 text-indigo-600"><Loader2 className="animate-spin" /></div>;

export const Empty = ({ text }: { text: string }) => (
  <div className="flex flex-col items-center gap-2 p-10 text-center text-sm text-slate-500"><Inbox className="h-8 w-8 text-slate-300" />{text}</div>
);

export const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block space-y-1"><span className="text-sm font-medium text-slate-700">{label}</span>{children}{error && <span className="block text-xs text-red-600">{error}</span>}</label>
);

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button></div>
        {children}
      </div>
    </div>
  );
}
