"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { img } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

const reviews = [
  {
    name: "Amelia R.",
    location: "London, UK",
    avatar: img.avatarWoman1,
    quote:
      "The fabrics feel genuinely premium and the fit is spot on. Shipping to the UK took just four days — faster than most local brands.",
  },
  {
    name: "Marcus T.",
    location: "Toronto, CA",
    avatar: img.avatarMan1,
    quote:
      "I've reordered three times now. The bomber jacket in particular gets compliments every time I wear it. Customer service was excellent when I needed a size exchange.",
  },
  {
    name: "Diego F.",
    location: "São Paulo, BR",
    avatar: img.avatarMan2,
    quote:
      "Finally a cross-border shop that feels curated instead of overwhelming. The packaging alone felt like a luxury unboxing experience.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center md:px-10">
      <Reveal>
        <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-clay">
          From Our Customers
        </p>
        <h2 className="font-display text-4xl md:text-5xl">
          Loved <span className="italic">worldwide</span>
        </h2>
      </Reveal>

      <div className="relative mt-12 min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-4 flex gap-1 text-clay">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="font-display text-xl italic leading-relaxed md:text-2xl">
              &ldquo;{reviews[index].quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full">
                <Image
                  src={reviews[index].avatar}
                  alt={reviews[index].name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">{reviews[index].name}</p>
                <p className="text-xs text-ink-soft">
                  {reviews[index].location}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {reviews.map((_, i) => (
          <button
            key={i}
            aria-label={`Show review ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-6 bg-ink" : "w-1.5 bg-line"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
