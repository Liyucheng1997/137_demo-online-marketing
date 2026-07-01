"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/images";
import { useCart } from "@/components/cart/CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-paper-warm"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <Image
          src={product.imageAlt}
          alt={`${product.name} alternate view`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {product.isNew && (
          <span className="absolute left-3 top-3 bg-ink px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-cream">
            New
          </span>
        )}
        {product.compareAt && (
          <span className="absolute left-3 top-3 bg-clay px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-cream">
            Sale
          </span>
        )}

        <button
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.preventDefault();
            setLiked((v) => !v);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90"
        >
          <motion.span
            animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Heart
              size={15}
              strokeWidth={1.5}
              className={liked ? "fill-clay text-clay" : "text-ink"}
            />
          </motion.span>
        </button>

        <button
          aria-label="Quick add to cart"
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-center gap-2 bg-ink py-3 text-[11px] uppercase tracking-[0.12em] text-cream transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 md:flex"
        >
          <Plus size={13} /> Quick Add
        </button>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="font-display text-base leading-tight hover:text-clay-dark"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-ink-soft">{product.category}</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium">${product.price}</span>
          {product.compareAt && (
            <span className="text-xs text-ink-soft line-through">
              ${product.compareAt}
            </span>
          )}
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {product.colors.map((c) => (
          <span
            key={c}
            style={{ backgroundColor: c }}
            className="h-3.5 w-3.5 rounded-full border border-line"
          />
        ))}
      </div>
    </div>
  );
}
