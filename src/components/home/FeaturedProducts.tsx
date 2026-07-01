"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { products, type ProductCategory } from "@/lib/images";
import ProductCard from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

const tabs: { label: string; filter: (p: (typeof products)[number]) => boolean }[] = [
  { label: "New Arrivals", filter: (p) => Boolean(p.isNew) },
  { label: "Women", filter: (p) => p.category === ("Women" as ProductCategory) },
  { label: "Men", filter: (p) => p.category === ("Men" as ProductCategory) },
  { label: "Accessories", filter: (p) => p.category === ("Accessories" as ProductCategory) },
];

export default function FeaturedProducts() {
  const [active, setActive] = useState(0);
  const filtered = products.filter(tabs[active].filter).slice(0, 4);
  const shown = filtered.length ? filtered : products.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-clay">
            Curated Selection
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            The <span className="italic">Edit</span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActive(i)}
              className={`relative px-4 py-2 text-[12px] uppercase tracking-[0.08em] transition-colors ${
                active === i ? "text-cream" : "text-ink-soft hover:text-ink"
              }`}
            >
              {active === i && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 -z-10 bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4"
        >
          {shown.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-14 flex justify-center">
        <Link
          href="/shop"
          className="btn-press border border-ink px-8 py-4 text-[12px] uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-cream"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
