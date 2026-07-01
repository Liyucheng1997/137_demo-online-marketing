"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { img } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/SocialIcons";

const gallery = [
  img.editorialGold,
  img.productStreetwear,
  img.editorialHike,
  img.productBomber,
  img.editorialDenim,
  img.productHeels,
];

export default function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <Reveal className="mb-10 flex flex-col items-center gap-2 text-center">
        <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-clay">
          <InstagramIcon size={14} /> @veloure.studio
        </p>
        <h2 className="font-display text-4xl md:text-5xl">
          Styled by <span className="italic">you</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
        {gallery.map((src, i) => (
          <Reveal key={src} delay={i * 0.05} className="relative aspect-square overflow-hidden">
            <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }} className="relative h-full w-full">
              <Image
                src={src}
                alt="Customer styled look"
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                className="object-cover"
              />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
