"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { trackBeliLisensi } from "@/lib/analytics";
import { CheckIcon, CloseIcon, ShieldIcon } from "@/components/icons";

// Modal "Beli Lisensi" (F13, §7.9) — flow direct-purchase plugin utama:
// user wajib input domain/IP server target sebelum checkout, divalidasi format.
// PENDING §12.4: valid kalau model lisensi per-domain dikonfirmasi final.
// PENDING §12.3: payment gateway & currency belum final — tombol berhenti di
// state "siap checkout" dan menampilkan catatan.
const DOMAIN_RE =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?::\d{1,5})?$/i;
const IP_RE =
  /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(?::\d{1,5})?$/;

interface LicenseModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function LicenseModal({ product, onClose }: LicenseModalProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (product) {
      setValue("");
      setError(null);
      setDone(false);
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  if (!product) return null;

  const isValid = DOMAIN_RE.test(value.trim()) || IP_RE.test(value.trim());

  const handleSubmit = () => {
    if (!value.trim() || !isValid) {
      setError(
        "Invalid format — use a domain (mc.serverku.net) or server IP (203.0.113.5), optionally with a port.",
      );
      return;
    }
    setError(null);
    setDone(true);
    trackBeliLisensi(product.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="license-modal-title"
    >
      <div
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-xl transition-opacity duration-500 ease-spring"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-lg rounded-[2rem] bg-white/5 p-1.5 ring-1 ring-white/10">
        <div className="rounded-[calc(2rem-0.375rem)] bg-ink-900 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] md:p-8">
          {!done ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-pixel text-[9px] uppercase tracking-[0.22em] text-mango">
                    Direct purchase
                  </p>
                  <h3
                    id="license-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-white"
                  >
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    {formatPrice(product.price)} · lifetime license
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-500 ease-spring hover:text-white"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="mt-6 rounded-2xl bg-white/5 p-4">
                <label
                  htmlFor="server-target"
                  className="block text-sm font-semibold text-white/90"
                >
                  Target server domain / IP
                </label>
                <input
                  id="server-target"
                  ref={inputRef}
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="mc.serverku.net or 203.0.113.5"
                  aria-invalid={error ? true : undefined}
                  className="mt-3 w-full rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-white placeholder:text-white/30 transition-colors duration-300 ease-spring focus:border-mango/70 focus:outline-none"
                />
                {error && (
                  <p className="mt-2 text-sm text-coral">{error}</p>
                )}
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-white/45">
                  <ShieldIcon size={15} className="mt-0.5 shrink-0 text-mango" />
                  License is bound to 1 domain/server (PRD §7.9). A new license
                  is required when moving or adding a server.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="group mt-6 inline-flex w-full items-center justify-between rounded-full bg-mango py-3 pl-6 pr-3 text-base font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.01] active:scale-[0.98]"
              >
                <span>Proceed to Checkout</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-950 text-mango transition-transform duration-700 ease-spring group-hover:translate-x-0.5">
                  →
                </span>
              </button>
            </>
          ) : (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mango/15 text-mango">
                <CheckIcon size={30} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Ready to check out — {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                A license for{" "}
                <strong className="text-white/90">{value.trim()}</strong> will
                be issued after payment.
                <br />
                <span className="text-mango">
                  (Stub — payment gateway &amp; currency pending decision
                  §12.3; per-domain license model pending confirmation §12.4.)
                </span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white/80 transition-all duration-500 ease-spring hover:border-white/40 hover:text-white"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}