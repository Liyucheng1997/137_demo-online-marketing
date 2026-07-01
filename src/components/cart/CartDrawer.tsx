"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, updateQuantity, removeLine } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-ink/40"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-xl">Your Bag ({lines.length})</h2>
              <button aria-label="Close cart" onClick={closeCart}>
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <ShoppingBag size={40} strokeWidth={1} className="text-ink-soft" />
                <p className="text-ink-soft">Your bag is currently empty.</p>
                <button
                  onClick={closeCart}
                  className="btn-press mt-2 border border-ink px-6 py-3 text-[12px] uppercase tracking-[0.1em]"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <AnimatePresence initial={false}>
                  {lines.map((line) => (
                    <motion.div
                      key={`${line.product.slug}-${line.size}`}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex gap-4 border-b border-line py-5"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-paper-warm">
                        <Image
                          src={line.product.image}
                          alt={line.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-base leading-tight">
                              {line.product.name}
                            </p>
                            <p className="mt-1 text-xs text-ink-soft">
                              Size {line.size}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              removeLine(line.product.slug, line.size)
                            }
                            className="text-ink-soft hover:text-ink"
                            aria-label="Remove item"
                          >
                            <X size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 border border-line px-2 py-1">
                            <button
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateQuantity(
                                  line.product.slug,
                                  line.size,
                                  line.quantity - 1
                                )
                              }
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-4 text-center text-sm">
                              {line.quantity}
                            </span>
                            <button
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateQuantity(
                                  line.product.slug,
                                  line.size,
                                  line.quantity + 1
                                )
                              }
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <p className="font-medium">
                            ${line.product.price * line.quantity}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-6">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-ink-soft">Subtotal</span>
                  <span className="font-display text-lg">${subtotal}</span>
                </div>
                <button className="btn-press w-full bg-ink py-4 text-[12px] uppercase tracking-[0.14em] text-cream transition-colors hover:bg-clay-dark">
                  Checkout
                </button>
                <p className="mt-3 text-center text-[11px] text-ink-soft">
                  Shipping & taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
