import type { InputHTMLAttributes } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`min-h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-base text-slate-950 outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:focus:border-amber-300 ${className}`}
      {...props}
    />
  );
}
