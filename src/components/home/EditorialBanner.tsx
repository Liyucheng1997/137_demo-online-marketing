"use client";

import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

export default function EditorialBanner() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      <div className="relative aspect-[4/5] md:aspect-auto">
        <Image
          src={img.editorialStreet}
          alt="Street style editorial"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-start justify-center gap-6 bg-sage/15 px-8 py-16 md:px-16 md:py-0">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-clay-dark">
            The Journal — Issue 04
          </p>
          <h2 className="max-w-md font-display text-4xl leading-[1.05] md:text-5xl">
            Dressing for <span className="italic">the in-between</span> seasons
          </h2>
          <p className="mt-6 max-w-md text-ink-soft leading-relaxed">
            Our design team traveled from Lisbon to Seoul to study how real
            people layer for shifting climates. The result: a capsule built on
            texture, not temperature.
          </p>
          <Link
            href="#journal"
            className="btn-press mt-8 inline-block border-b border-ink pb-1 text-[13px] uppercase tracking-[0.1em] hover:border-clay hover:text-clay-dark"
          >
            Read the Story →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
