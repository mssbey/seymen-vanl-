"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Süreç", href: "#surec" },
  { label: "Sertifikalar", href: "#sertifikalar" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/75 backdrop-blur-2xl shadow-soft border-b border-white/40 py-3"
          : "bg-white/30 backdrop-blur-md py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#hero" className="flex items-center group min-w-0 flex-shrink">
          <Image
            src="/LOGO.png"
            alt="Seymen Vanlı logo"
            width={200}
            height={100}
            className="h-14 sm:h-20 md:h-[100px] w-auto max-w-[200px] sm:max-w-none object-contain group-hover:scale-105 transition-transform duration-500"
            priority
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-ink-light hover:text-primary px-3.5 py-2 rounded-lg hover:bg-primary/5 transition-all duration-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://wa.me/905000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 btn-gradient !px-5 !py-2.5 !text-[13px]"
          >
            Randevu Al
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex-shrink-0 p-2.5 rounded-xl bg-white/70 border border-gray-200/70 shadow-sm hover:bg-primary/5 transition-colors"
          aria-label="Menü"
        >
          <svg className="w-6 h-6 text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-2xl border-t border-gray-100/60 overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium text-ink-light hover:text-primary hover:bg-primary/5 rounded-lg px-3 py-2.5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://wa.me/905000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center btn-gradient mt-3 w-full"
              >
                Randevu Al
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
