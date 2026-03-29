"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CHROME_WEB_STORE_URL, GITHUB_REPO_URL } from "@/lib/site";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#pipeline" },
  { label: "Security", href: "#architecture" },
  { label: "Engines", href: "#engines" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/80"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[60px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md ring-1 ring-zinc-800">
              <Image
                src="/sentiency-logo.png"
                alt=""
                fill
                className="object-cover"
                sizes="32px"
                priority
              />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Sentiency
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-zinc-400 hover:text-white text-sm transition-colors duration-150 font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white text-sm transition-colors duration-150"
            >
              GitHub
            </Link>
            <Link
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white text-sm transition-colors duration-150"
            >
              Chrome Web Store
            </Link>
            <Link
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-white px-4 py-1.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-teal-500/10 transition-colors duration-150 hover:bg-zinc-100 active:bg-zinc-200"
            >
              Add to Chrome
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-zinc-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-zinc-950 border-b border-zinc-800 md:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-zinc-300 hover:text-white text-sm py-2.5 border-b border-zinc-800/60 last:border-0 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 block text-center bg-white text-zinc-950 text-sm font-semibold px-4 py-2.5 rounded hover:bg-zinc-100 transition-colors w-full"
              >
                Add to Chrome
              </Link>
              <Link
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="block text-center text-zinc-400 hover:text-white text-sm py-2 transition-colors"
              >
                Chrome Web Store listing
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
