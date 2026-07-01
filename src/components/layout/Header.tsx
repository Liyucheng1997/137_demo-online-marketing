"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import AnnouncementBar from "./AnnouncementBar";
import { useCart } from "@/components/cart/CartProvider";

const navLinks = [
  { label: "Women", href: "/shop?category=Women" },
  { label: "Men", href: "/shop?category=Men" },
  { label: "Accessories", href: "/shop?category=Accessories" },
  { label: "Shoes", href: "/shop?category=Shoes" },
  { label: "Journal", href: "#journal" },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (latest > previous && latest > 160) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <motion.header
      variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 w-full"
    >
      <AnnouncementBar />
      <div
        className={`w-full transition-colors duration-500 ${
          scrolled
            ? "bg-paper/90 backdrop-blur-md border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-5 md:px-8">
          <div className="flex items-center gap-6">
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2 lg:hidden"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>

            <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap">
              {navLinks.slice(0, 2).map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="link-underline text-[13px] tracking-[0.08em] uppercase"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/"
            className="font-display justify-self-center text-xl tracking-[0.1em] md:text-2xl lg:text-3xl lg:tracking-[0.12em]"
          >
            VELOURE
          </Link>

          <div className="flex items-center justify-end gap-5">
            <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap mr-2">
              {navLinks.slice(2).map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="link-underline text-[13px] tracking-[0.08em] uppercase"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <button aria-label="Search" className="hidden sm:block">
              <Search size={19} strokeWidth={1.5} />
            </button>
            <button
              aria-label="Open cart"
              onClick={openCart}
              className="relative"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-clay text-[9px] font-medium text-cream"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 z-50 h-full w-[82%] max-w-xs bg-cream p-8 lg:hidden"
            >
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="mb-10"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
              <ul className="flex flex-col gap-6">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-display text-3xl italic"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
