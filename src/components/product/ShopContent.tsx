"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { products, type ProductCategory } from "@/lib/images";
import ProductCard from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

const categoryOptions: ProductCategory[] = [
  "Women",
  "Men",
  "Accessories",
  "Shoes",
];
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low"];

export default function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as
    | ProductCategory
    | null;

  const [activeCategories, setActiveCategories] = useState<ProductCategory[]>(
    initialCategory ? [initialCategory] : []
  );
  const [sort, setSort] = useState(sortOptions[0]);
  const [onlyNew, setOnlyNew] = useState(false);

  const toggleCategory = (cat: ProductCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const categoryMatch =
        activeCategories.length === 0 || activeCategories.includes(p.category);
      const newMatch = !onlyNew || p.isNew;
      return categoryMatch && newMatch;
    });
    if (sort === "Price: Low to High") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "Price: High to Low") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategories, sort, onlyNew]);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 md:px-10">
      <Reveal className="mb-10">
        <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-clay">
          All Products
        </p>
        <h1 className="font-display text-5xl md:text-6xl">
          Shop the <span className="italic">Collection</span>
        </h1>
      </Reveal>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-28 flex flex-col gap-8">
            <div>
              <p className="mb-4 text-[12px] uppercase tracking-[0.14em] text-ink-soft">
                Category
              </p>
              <div className="flex flex-col gap-3">
                {categoryOptions.map((cat) => (
                  <label
                    key={cat}
                    className="flex cursor-pointer items-center gap-3 text-sm"
                  >
                    <span
                      onClick={() => toggleCategory(cat)}
                      className={`flex h-4 w-4 items-center justify-center border transition-colors ${
                        activeCategories.includes(cat)
                          ? "border-ink bg-ink"
                          : "border-line"
                      }`}
                    >
                      {activeCategories.includes(cat) && (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          viewBox="0 0 12 12"
                          className="h-2.5 w-2.5 text-cream"
                        >
                          <path
                            d="M2 6l3 3 5-6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            fill="none"
                          />
                        </motion.svg>
                      )}
                    </span>
                    <span onClick={() => toggleCategory(cat)}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-4 text-[12px] uppercase tracking-[0.14em] text-ink-soft">
                Availability
              </p>
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <span
                  onClick={() => setOnlyNew((v) => !v)}
                  className={`flex h-4 w-4 items-center justify-center border transition-colors ${
                    onlyNew ? "border-ink bg-ink" : "border-line"
                  }`}
                >
                  {onlyNew && (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      viewBox="0 0 12 12"
                      className="h-2.5 w-2.5 text-cream"
                    >
                      <path
                        d="M2 6l3 3 5-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                      />
                    </motion.svg>
                  )}
                </span>
                <span onClick={() => setOnlyNew((v) => !v)}>New Arrivals</span>
              </label>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {activeCategories.map((cat) => (
                  <motion.button
                    key={cat}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => toggleCategory(cat)}
                    className="flex items-center gap-1.5 border border-ink px-3 py-1.5 text-xs uppercase tracking-[0.06em]"
                  >
                    {cat} <X size={12} />
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="text-ink-soft">{filtered.length} items</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-line bg-transparent px-3 py-2 text-xs uppercase tracking-[0.06em] focus:outline-none"
              >
                {sortOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-ink-soft">
              No products match your filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
