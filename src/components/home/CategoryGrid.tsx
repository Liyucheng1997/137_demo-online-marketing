"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <Reveal className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-clay">
            Shop by Category
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            Find your <span className="italic">silhouette</span>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {categories.map((cat, i) => (
          <Reveal key={cat.name} delay={i * 0.08}>
            <Link
              href={`/shop?category=${cat.name}`}
              className="group relative block aspect-[3/4] overflow-hidden bg-paper-warm"
            >
              <motion.div
                className="absolute inset-0"
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                <motion.div
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="font-display text-xl italic text-cream md:text-2xl">
                      {cat.name}
                    </p>
                    <p className="text-xs text-cream/70">{cat.count} pieces</p>
                  </div>
                  <motion.span
                    variants={{
                      rest: { opacity: 0, scale: 0.6, rotate: -30 },
                      hover: { opacity: 1, scale: 1, rotate: 0 },
                    }}
                    transition={{ duration: 0.35 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink"
                  >
                    <ArrowUpRight size={16} />
                  </motion.span>
                </div>
              </motion.div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
