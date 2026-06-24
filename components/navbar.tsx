"use client";

import Link from "next/link";
import { useCart } from "./cart-context";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const LEFT_LINKS = [
  { label: "Menu", href: "/#the-counter" },
  { label: "Gift Boxes", href: "/#gift-the-occasion" },
];

const RIGHT_LINKS = [
  { label: "About", href: "/#made-this-morning" },
  { label: "Order Now", href: "/shop" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export default function Navbar() {
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route-level escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ─── Nav bar ─── */}
      <header
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 bg-base"
        style={{ height: "64px" }}
      >
        {/*
          Desktop layout:
          [left-links 48px gap] ── [wordmark centered] ── [right-links 48px gap] ── [bag (n)]
          We use a grid of three equal sections so the wordmark is truly centred.
        */}
        <div className="hidden md:grid h-full items-center px-8"
          style={{ gridTemplateColumns: "1fr auto 1fr" }}
        >
          {/* Left links */}
          <nav aria-label="Primary navigation left" className="flex items-center" style={{ gap: "48px" }}>
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-ink/80 hover:text-ink transition-colors duration-brand ease-brand
                           text-[13px] tracking-wide relative group"
              >
                {link.label}
                <span
                  className="absolute -bottom-px left-0 h-px bg-primary transition-all duration-brand ease-brand"
                  style={{ width: "0" }}
                  aria-hidden="true"
                />
                <style>{`
                  a:hover span { width: 100%; }
                `}</style>
              </Link>
            ))}
          </nav>

          {/* Wordmark — dead centre */}
          <Link
            href="/"
            aria-label="Mithaas — home"
            className="font-display text-ink hover:text-primary transition-colors duration-brand ease-brand whitespace-nowrap select-none"
            style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.01em" }}
          >
            Mithaas
          </Link>

          {/* Right links + cart */}
          <nav aria-label="Primary navigation right" className="flex items-center justify-end" style={{ gap: "48px" }}>
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-ink/80 hover:text-ink transition-colors duration-brand ease-brand
                           text-[13px] tracking-wide"
              >
                {link.label}
              </Link>
            ))}

            {/* Cart affordance — plain small-caps text, flush right */}
            <button
              onClick={openCart}
              aria-label={`Open bag, ${count} item${count !== 1 ? "s" : ""}`}
              className="font-body text-ink/90 hover:text-primary transition-colors duration-brand ease-brand
                         text-[12px] tracking-widest uppercase cursor-pointer bg-transparent border-0 p-0"
            >
              bag ({count})
            </button>
          </nav>
        </div>

        {/* ─── Mobile bar ─── */}
        <div className="md:hidden flex items-center justify-between h-full px-5">
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="text-ink/80 hover:text-ink transition-colors duration-brand ease-brand p-1 -ml-1"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Wordmark centred */}
          <Link
            href="/"
            aria-label="Mithaas — home"
            className="font-display text-ink hover:text-primary transition-colors duration-brand ease-brand absolute left-1/2 -translate-x-1/2"
            style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.01em" }}
          >
            Mithaas
          </Link>

          {/* Cart — flush right */}
          <button
            onClick={openCart}
            aria-label={`Open bag, ${count} item${count !== 1 ? "s" : ""}`}
            className="font-body text-ink/90 hover:text-primary transition-colors duration-brand ease-brand
                       text-[11px] tracking-widest uppercase cursor-pointer bg-transparent border-0 p-0"
          >
            bag ({count})
          </button>
        </div>

        {/* No bottom border — nav dissolves directly into hero photo below */}
      </header>

      {/* ─── Mobile slide-down menu ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-16 left-0 right-0 z-40 bg-base"
            style={{ borderTop: "1px solid" }}
          >
            {/* Thin saffron rule — microbrand signature */}
            <div className="flex justify-center pt-6">
              <span className="block bg-primary" style={{ width: "32px", height: "1px" }} aria-hidden="true" />
            </div>

            <ul className="flex flex-col py-6" role="list">
              {ALL_LINKS.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-6 py-4 font-body text-ink/90
                               hover:text-ink hover:bg-surface transition-colors duration-brand ease-brand
                               text-[15px]"
                  >
                    <span>{link.label}</span>
                    {/* Saffron micro-accent dash on hover area */}
                    <span className="block bg-primary/60" style={{ width: "16px", height: "1px" }} aria-hidden="true" />
                  </Link>
                </li>
              ))}

              {/* Cart in mobile menu too */}
              <li>
                <button
                  onClick={() => { setMobileOpen(false); openCart(); }}
                  className="w-full flex items-center justify-between px-6 py-4 font-body
                             text-primary hover:text-primary/80 hover:bg-surface
                             transition-colors duration-brand ease-brand
                             text-[13px] tracking-widest uppercase bg-transparent border-0 text-left"
                  aria-label={`Open bag, ${count} item${count !== 1 ? "s" : ""}`}
                >
                  <span>bag ({count})</span>
                  <span className="block bg-primary" style={{ width: "32px", height: "1px" }} aria-hidden="true" />
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Backdrop to dismiss mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-ink/40 md:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}