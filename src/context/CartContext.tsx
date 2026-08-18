"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/data";

export interface CartLine {
  key: string;
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
}

const STORAGE_KEY = "richson:guest-cart";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Hydrate guest cart dari localStorage (SSR-safe: render awal kosong).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      /* corrupt storage -> ignore */
    }
    setHydrated(true);
  }, []);

  // Persist setiap perubahan (F5 — guest cart bertahan lintas sesi di device sama).
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage full / disabled -> ignore */
    }
  }, [lines, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback((product: Product, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.key === product.id);
      if (existing) {
        return prev.map((l) =>
          l.key === product.id ? { ...l, qty: l.qty + qty } : l,
        );
      }
      return [...prev, { key: product.id, product, qty }];
    });
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const count = useMemo(
    () => lines.reduce((acc, l) => acc + l.qty, 0),
    [lines],
  );
  const subtotal = useMemo(
    () => lines.reduce((acc, l) => acc + l.product.price * l.qty, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      isOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      count,
      subtotal,
    }),
    [
      lines,
      isOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      count,
      subtotal,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}

// ---------------------------------------------------------------------------
// Merge guest cart ke akun saat login (PRD §9 / F5).
// PENDING §12.3/12.4 + backend auth & cart API: implementasi ini masih stub.
// Flow final: panggil API login -> ambil cart akun -> gabung dengan guest cart
// (dedupe by product.id, qty dijumlahkan) -> simpan ke backend -> clear guest.
// ---------------------------------------------------------------------------
export async function mergeGuestCartIntoAccount(): Promise<void> {
  // eslint-disable-next-line no-console
  console.warn(
    "[cart] mergeGuestCartIntoAccount(): backend auth belum tersedia (PRD §12).",
  );
}