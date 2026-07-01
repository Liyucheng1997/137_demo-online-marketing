"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronRight, Minus, Plus, Truck } from "lucide-react";
import type { Product } from "@/lib/images";
import { products } from "@/lib/images";
import { useCart } from "@/components/cart/CartProvider";
import ProductCard from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetail({ product }: { product: Product }) {
  const images = [product.image, product.imageAlt];
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <div className="mb-8 flex items-center gap-1.5 text-xs text-ink-soft">
        <Link href="/" className="link-underline">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="link-underline">
          Shop
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative aspect-[4/5] overflow-hidden bg-paper-warm"
          >
            <Image
              src={images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <div className="mt-4 flex gap-3">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative h-20 w-16 overflow-hidden border transition-colors ${
                  activeImage === i ? "border-ink" : "border-line"
                }`}
              >
                <Image
                  src={src}
                  alt={`${product.name} thumbnail ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            {product.isNew && (
              <span className="mb-4 inline-block bg-ink px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-cream">
                New Arrival
              </span>
            )}
            <h1 className="font-display text-4xl leading-tight md:text-5xl">
              {product.name}
            </h1>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xl font-medium">${product.price}</span>
              {product.compareAt && (
                <span className="text-ink-soft line-through">
                  ${product.compareAt}
                </span>
              )}
            </div>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="mb-3 text-[12px] uppercase tracking-[0.1em] text-ink-soft">
                Color
              </p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <span
                    key={c}
                    style={{ backgroundColor: c }}
                    className="h-7 w-7 rounded-full border border-line ring-1 ring-transparent transition-shadow hover:ring-ink"
                  />
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[12px] uppercase tracking-[0.1em] text-ink-soft">
                  Size
                </p>
                <button className="link-underline text-xs text-ink-soft">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`flex h-11 w-11 items-center justify-center border text-sm transition-colors ${
                      size === s
                        ? "border-ink bg-ink text-cream"
                        : "border-line hover:border-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-4 border border-line px-4 py-3">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={14} />
                </button>
                <span className="w-4 text-center text-sm">{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  addToCart(product, size, quantity);
                  setJustAdded(true);
                  setTimeout(() => setJustAdded(false), 1600);
                }}
                className="btn-press flex flex-1 items-center justify-center gap-2 bg-ink py-4 text-[12px] uppercase tracking-[0.14em] text-cream transition-colors hover:bg-clay-dark"
              >
                {justAdded ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={15} /> Added to Bag
                  </motion.span>
                ) : (
                  "Add to Bag"
                )}
              </motion.button>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-line pt-6 text-sm text-ink-soft">
              <Truck size={16} strokeWidth={1.5} />
              Free worldwide shipping on orders over $150
            </div>
          </Reveal>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <Reveal>
            <h2 className="mb-10 font-display text-3xl">
              You May Also <span className="italic">Like</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
