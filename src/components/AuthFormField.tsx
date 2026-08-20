"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuthFormFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: ReactNode;
  disabled?: boolean;
}

// Field form auth (login/register) — label + input + pesan error inline.
// Error pakai warna coral, di bawah field terkait (bukan modal/alert generik).
export default function AuthFormField({
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  hint,
  disabled,
}: AuthFormFieldProps) {
  const id = useId();

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-white/90"
        >
          {label}
        </label>
        {hint}
      </div>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-2.5 w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder:text-white/30 transition-colors duration-300 ease-spring focus:outline-none",
          error
            ? "border-coral/70 focus:border-coral"
            : "border-white/10 focus:border-mango/70",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-coral">
          {error}
        </p>
      )}
    </div>
  );
}