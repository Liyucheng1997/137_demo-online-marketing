"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="noise-overlay relative overflow-hidden bg-clay px-6 py-24 text-cream md:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.2em] text-cream/70">
            Join the List
          </p>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Get 15% off your <span className="italic">first order</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-cream/80">
            Sign up for early access to new drops, styling edits, and members-only
            offers.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="mx-auto mt-8 flex max-w-md items-center gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-cream/40 bg-transparent px-5 py-4 text-sm placeholder:text-cream/60 focus:border-cream focus:outline-none"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.95 }}
              className="btn-press flex h-[52px] w-[52px] shrink-0 items-center justify-center bg-ink text-cream"
              aria-label="Subscribe"
            >
              {done ? (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  <Check size={18} />
                </motion.span>
              ) : (
                <ArrowRight size={18} />
              )}
            </motion.button>
          </form>
          {done && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-cream/85"
            >
              You&apos;re on the list — check your inbox for your code.
            </motion.p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
