"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { FacebookIcon, InstagramIcon, XIcon } from "@/components/ui/SocialIcons";

const columns = [
  {
    title: "Shop",
    links: ["Women", "Men", "Accessories", "Shoes", "New Arrivals", "Sale"],
  },
  {
    title: "Support",
    links: [
      "Shipping & Returns",
      "Size Guide",
      "Track Order",
      "Contact Us",
      "FAQ",
    ],
  },
  {
    title: "Company",
    links: ["Our Story", "Sustainability", "Careers", "Press", "Wholesale"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl italic">VELOURE</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Considered essentials and statement pieces, delivered worldwide.
              Designed for movement, made to last.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 flex max-w-sm border-b border-cream/30 pb-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent text-sm placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0"
              >
                <motion.span
                  animate={submitted ? { rotate: 45 } : { rotate: 0 }}
                  className="inline-block"
                >
                  <ArrowUpRight size={20} strokeWidth={1.5} />
                </motion.span>
              </button>
            </form>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-xs text-cream/60"
              >
                Thank you — welcome to VELOURE.
              </motion.p>
            )}
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[12px] uppercase tracking-[0.14em] text-cream/50">
                {col.title}
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="link-underline text-sm text-cream/85"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-cream/15 pt-8 md:flex-row">
          <p className="text-xs text-cream/45">
            © 2026 VELOURE Studio. Demo storefront — all rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <InstagramIcon />
            <FacebookIcon />
            <XIcon />
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap font-display text-[18vw] leading-none text-cream/[0.04] -mb-8 text-center"
      >
        VELOURE
      </p>
    </footer>
  );
}
