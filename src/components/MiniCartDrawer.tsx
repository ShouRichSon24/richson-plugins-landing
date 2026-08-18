"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { trackCheckout } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CartIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons";

// Mini-cart drawer (F7, §7.9) — item addon/model (bukan plugin utama, §7.4),
// total & tombol checkout. Empty state: ilustrasi + CTA "Belanja sekarang".
// PENDING §12.3: tombol checkout adalah stub sampai payment gateway final.
function EmptyCartArtwork() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-28 w-28"
      aria-hidden="true"
      fill="none"
    >
      <rect x="34" y="40" width="52" height="58" rx="8" fill="#1c1c1c" />
      <rect x="42" y="34" width="36" height="10" rx="3" fill="#262626" />
      <path d="M50 44v-8a10 10 0 0 1 20 0v8" stroke="#d9626b" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="60" width="12" height="12" rx="2" fill="#ffeb99" />
      <rect x="62" y="62" width="10" height="10" rx="2" fill="#ffc27a" />
      <rect x="52" y="78" width="10" height="10" rx="2" fill="#ec9a6d" />
      <circle cx="98" cy="26" r="3" fill="#ffc27a" />
      <circle cx="22" cy="84" r="2.5" fill="#d9626b" />
    </svg>
  );
}

export default function MiniCartDrawer() {
  const {
    lines,
    isOpen,
    closeCart,
    setQty,
    removeFromCart,
    count,
    subtotal,
  } = useCart();
  const [checkoutNote, setCheckoutNote] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const goShopping = () => {
    closeCart();
    const target = document.getElementById("addons");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCheckout = () => {
    trackCheckout(count, subtotal);
    setCheckoutNote(true);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-500 ease-spring",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-md transition-transform duration-700 ease-spring",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full flex-col bg-ink-900 shadow-[-40px_0_80px_-40px_rgba(0,0,0,0.6)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-mango">
                <CartIcon size={19} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Cart
                </h2>
                <p className="font-pixel text-[9px] uppercase tracking-[0.2em] text-white/40">
                  {count} item{count !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-500 ease-spring hover:text-white"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* Body */}
          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <EmptyCartArtwork />
              <h3 className="mt-6 font-display text-xl font-bold text-white">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/45">
                No addons or models here yet. Start with your favorite
                expansions!
              </p>
              <button
                type="button"
                onClick={goShopping}
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-coral py-2.5 pl-6 pr-2.5 text-sm font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.03] active:scale-[0.98]"
              >
                Start shopping
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-coral transition-transform duration-700 ease-spring group-hover:translate-x-0.5">
                  <ArrowRightIcon size={15} />
                </span>
              </button>
            </div>
          ) : (
            <ul className="flex-1 divide-y divide-white/[0.07] overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex items-center gap-4 py-4">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold text-ink-950"
                    style={{ background: line.product.accent }}
                    aria-hidden="true"
                  >
                    {line.product.glyph}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-white">
                      {line.product.name}
                    </h3>
                    <p className="font-pixel text-[9px] text-white/40">
                      {formatPrice(line.product.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty - 1)}
                        aria-label={`Decrease ${line.product.name} quantity`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 ease-spring hover:text-white"
                      >
                        <MinusIcon size={12} />
                      </button>
                      <span className="font-pixel text-[10px] text-white">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty + 1)}
                        aria-label={`Increase ${line.product.name} quantity`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 ease-spring hover:text-white"
                      >
                        <PlusIcon size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.key)}
                        aria-label={`Remove ${line.product.name}`}
                        className="ml-auto flex h-7 w-7 items-center justify-center rounded-full text-white/40 transition-colors duration-300 ease-spring hover:text-coral"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Footer */}
          {lines.length > 0 && (
            <div className="border-t border-white/10 px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/55">Subtotal</span>
                <span className="font-pixel text-base text-white">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                className="group mt-4 inline-flex w-full items-center justify-between rounded-full bg-mango py-3 pl-6 pr-3 text-base font-bold text-ink-950 transition-all duration-500 ease-spring hover:scale-[1.01] active:scale-[0.98]"
              >
                Checkout
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-950 text-mango transition-transform duration-700 ease-spring group-hover:translate-x-0.5">
                  <ArrowRightIcon size={16} />
                </span>
              </button>
              {checkoutNote && (
                <p className="mt-3 rounded-xl bg-white/5 px-4 py-3 text-xs leading-relaxed text-mango">
                  Stub — checkout page &amp; payment gateway pending decision
                  §12.3 (IDR/global, Midtrans/Stripe/PayPal).
                </p>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}