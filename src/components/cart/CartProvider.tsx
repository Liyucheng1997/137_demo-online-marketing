"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/images";

export interface CartLine {
  product: Product;
  quantity: number;
  size: string;
}

interface CartContextValue {
  lines: CartLine[];
  isOpen: boolean;
  lastAdded: number;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size?: string, quantity?: number) => void;
  removeLine: (slug: string, size: string) => void;
  updateQuantity: (slug: string, size: string, quantity: number) => void;
  subtotal: number;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(0);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback(
    (product: Product, size: string = "M", quantity: number = 1) => {
      setLines((prev) => {
        const existing = prev.find(
          (l) => l.product.slug === product.slug && l.size === size
        );
        if (existing) {
          return prev.map((l) =>
            l.product.slug === product.slug && l.size === size
              ? { ...l, quantity: l.quantity + quantity }
              : l
          );
        }
        return [...prev, { product, quantity, size }];
      });
      setLastAdded(Date.now());
      setIsOpen(true);
    },
    []
  );

  const removeLine = useCallback((slug: string, size: string) => {
    setLines((prev) =>
      prev.filter((l) => !(l.product.slug === slug && l.size === size))
    );
  }, []);

  const updateQuantity = useCallback(
    (slug: string, size: string, quantity: number) => {
      setLines((prev) =>
        prev
          .map((l) =>
            l.product.slug === slug && l.size === size
              ? { ...l, quantity: Math.max(0, quantity) }
              : l
          )
          .filter((l) => l.quantity > 0)
      );
    },
    []
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    [lines]
  );
  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const value: CartContextValue = {
    lines,
    isOpen,
    lastAdded,
    openCart,
    closeCart,
    addToCart,
    removeLine,
    updateQuantity,
    subtotal,
    count,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
