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
import { products as ALL_PRODUCTS, type Product } from "@/data/products";
import { useTenant } from "./TenantProvider";
import { cartKey } from "@/lib/tenant-storage";

export type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  addItem: (product: Product, qty?: number) => void;
  updateQty: (slug: string, qty: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartState | null>(null);

type Persisted = { slug: string; qty: number }[];

const readStorage = (key: string): Persisted => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { tenant, isPreview } = useTenant();
  const storageKey = cartKey(tenant.slug);

  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const persisted = readStorage(storageKey);
    if (persisted.length > 0) {
      const rebuilt: CartItem[] = persisted
        .map(({ slug, qty }) => {
          const product = ALL_PRODUCTS.find((p) => p.slug === slug);
          return product ? { product, qty } : null;
        })
        .filter((x): x is CartItem => Boolean(x));
      setItems(rebuilt);
    } else {
      setItems([]);
    }
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const slim: Persisted = items.map((i) => ({ slug: i.product.slug, qty: i.qty }));
      window.localStorage.setItem(storageKey, JSON.stringify(slim));
    } catch {
      /* ignore */
    }
  }, [items, hydrated, storageKey]);

  const addItem = useCallback(
    (product: Product, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.slug === product.slug);
        if (existing) {
          return prev.map((i) =>
            i.product.slug === product.slug ? { ...i, qty: i.qty + qty } : i,
          );
        }
        return [...prev, { product, qty }];
      });
      if (!isPreview) setIsOpen(true);
    },
    [isPreview],
  );

  const updateQty = useCallback((slug: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.product.slug !== slug)
        : prev.map((i) => (i.product.slug === slug ? { ...i, qty } : i)),
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.product.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartState>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    return {
      items,
      count,
      total,
      isOpen,
      addItem,
      updateQty,
      removeItem,
      clear,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    };
  }, [items, isOpen, addItem, updateQty, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartState => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
