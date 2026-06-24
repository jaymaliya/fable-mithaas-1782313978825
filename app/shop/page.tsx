"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import { useCart } from "../../components/cart-context";
import { PRODUCTS, formatINR } from "../../lib/products";
import { ShoppingBag, ArrowRight } from "lucide-react";

// ─── Derive filter tags ────────────────────────────────────────────────────────
const ALL_TAGS = Array.from(
  new Set(PRODUCTS.map((p) => p.tag).filter(Boolean))
) as string[];
const FILTERS = ["All", ...ALL_TAGS];

// ─── Microbrand rule ──────────────────────────────────────────────────────────
function SaffronRule() {
  return (
    <span
      className="block h-px bg-primary mx-auto"
      style={{ width: "32px" }}
      aria-hidden="true"
    />
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
interface CardProps {
  product: (typeof PRODUCTS)[number];
  priority?: boolean;
  tall?: boolean;
}

function ProductCard({ product, tall = false }: CardProps) {
  const { addItem, openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative flex flex-col bg-surface overflow-hidden rounded-brand"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Photo ── */}
      <Link
        href={`/product?id=${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{ aspectRatio: tall ? "3/4" : "1/1" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-brand ease-brand"
          style={{
            transform: hovered ? "scale(1.06)" : "scale(1)",
          }}
        />

        {/* Tag badge — inset so radius doesn't clip */}
        {product.tag && (
          <span
            className="absolute top-4 left-4 font-body text-primary-ink bg-primary px-2 py-0.5 rounded-brand"
            style={{ fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase" }}
          >
            {product.tag}
          </span>
        )}

        {/* Hover action strip */}
        <motion.div
          className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 bg-ink/80"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-hidden={!hovered}
        >
          <span className="font-body text-base text-sm font-medium" style={{ color: "inherit" }}>
            <span className="text-primary-ink">View details</span>
          </span>
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="flex items-center gap-2 bg-primary text-primary-ink font-body text-sm font-medium px-4 py-1.5 rounded-brand transition-opacity duration-brand hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ShoppingBag size={14} />
            {added ? "Added" : "Add to bag"}
          </button>
        </motion.div>
      </Link>

      {/* ── Meta ── */}
      <div className="px-4 py-4 flex flex-col gap-1">
        <Link
          href={`/product?id=${product.id}`}
          className="font-display font-normal text-ink hover:text-primary transition-colors duration-brand focus-visible:outline-none focus-visible:underline"
          style={{ fontSize: "20px", lineHeight: 1.25 }}
        >
          {product.name}
        </Link>
        <p
          className="font-body text-muted leading-relaxed"
          style={{ fontSize: "13px" }}
        >
          {product.description.split(".")[0]}.
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="font-body font-medium text-ink" style={{ fontSize: "16px" }}>
            {formatINR(product.price)}
          </span>
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="font-body text-primary underline underline-offset-4 hover:text-ink transition-colors duration-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-sm"
            style={{ fontSize: "13px" }}
          >
            {added ? "In your bag" : "+ add to bag"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const filtered =
    activeFilter === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.tag === activeFilter);

  return (
    <div className="min-h-screen bg-base">
      <Navbar />

      {/* ─── Nav spacer ─── */}
      <div style={{ height: "64px" }} aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════════════
          SHOP HEADER
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={headerRef}
        className="relative bg-base pt-20 pb-16 md:pt-28 md:pb-20 overflow-hidden"
      >
        {/* Ambient texture line */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-line/60"
          aria-hidden="true"
        />

        <motion.div
          className="max-w-screen-xl mx-auto px-6 md:px-12"
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Eyebrow */}
          <p
            className="font-body text-muted mb-4"
            style={{ fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}
          >
            today's selection
          </p>

          {/* Headline with color accent */}
          <h1
            className="font-display font-normal text-ink text-pretty leading-none mb-4"
            style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
          >
            Order what's{" "}
            <span className="text-primary">fresh</span>
          </h1>

          {/* Microbrand rule */}
          <div className="mb-5">
            <SaffronRule />
          </div>

          {/* Standfirst */}
          <p
            className="font-body text-muted text-pretty max-w-xl leading-relaxed"
            style={{ fontSize: "16px", lineHeight: "1.55" }}
          >
            Every item is made the same morning it ships. Scroll through
            today's batch — what you see is what's in the kadhai right now.
          </p>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          STATS STRIP  (designed moment, not the default 3-up row)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-surface border-t border-b border-line">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-line">
            {/* Stat 1 */}
            <div className="py-6 sm:py-5 sm:pr-10 md:pr-16 flex flex-col gap-0.5">
              <span
                className="font-display font-normal text-primary"
                style={{ fontSize: "24px", lineHeight: 1.1 }}
              >
                Made by 6 am
              </span>
              <span
                className="font-body text-muted"
                style={{ fontSize: "13px" }}
              >
                Every batch, every day
              </span>
            </div>
            {/* Stat 2 */}
            <div className="py-6 sm:py-5 sm:px-10 md:px-16 flex flex-col gap-0.5">
              <span
                className="font-display font-normal text-primary"
                style={{ fontSize: "24px", lineHeight: 1.1 }}
              >
                Ships in 4 hrs
              </span>
              <span
                className="font-body text-muted"
                style={{ fontSize: "13px" }}
              >
                Same-day delivery in city
              </span>
            </div>
            {/* Product detail: shelf life — surfaced here as a buying signal */}
            <div className="py-6 sm:py-5 sm:pl-10 md:pl-16 flex flex-col gap-0.5">
              <span
                className="font-display font-normal text-ink"
                style={{ fontSize: "24px", lineHeight: 1.1 }}
              >
                3–7 days
              </span>
              <span
                className="font-body text-muted"
                style={{ fontSize: "13px" }}
              >
                Shelf life — room temp to fridge
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FILTER PILLS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-base pt-12 pb-8">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by occasion"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                aria-pressed={activeFilter === f}
                className={[
                  "font-body rounded-brand border transition-colors duration-brand px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary relative",
                  activeFilter === f
                    ? "bg-primary text-primary-ink border-primary"
                    : "bg-transparent text-muted border-line hover:border-primary/60 hover:text-ink",
                ].join(" ")}
                style={{ fontSize: "13px" }}
              >
                {f}
                {/* microbrand underscore on active */}
                {activeFilter === f && (
                  <span
                    className="absolute -bottom-px left-1/2 -translate-x-1/2 h-px bg-primary"
                    style={{ width: "32px" }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PRODUCT GRID  — asymmetric editorial layout
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-base pb-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-body text-muted py-20 text-center"
                style={{ fontSize: "16px" }}
              >
                Nothing in that category today — check back tomorrow.
              </motion.p>
            ) : filtered.length === 1 ? (
              // ── Single item: wide featured card ──
              <motion.div
                key="single"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-lg"
              >
                <ProductCard product={filtered[0]} tall />
              </motion.div>
            ) : filtered.length === 2 ? (
              // ── Two items: side by side, left slightly taller ──
              <motion.div
                key="two"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} tall={i === 0} />
                ))}
              </motion.div>
            ) : filtered.length === 3 ? (
              // ── Three items: 1 large left + 2 stacked right ──
              <motion.div
                key="three"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="md:row-span-2">
                  <ProductCard product={filtered[0]} tall />
                </div>
                {filtered.slice(1).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </motion.div>
            ) : (
              // ── Four items: asymmetric 2-row editorial bento ──
              <motion.div
                key="all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4"
              >
                {/* Row 1 — p1 large (8 cols) + p2 smaller (4 cols) */}
                <div className="md:col-span-8">
                  <ProductCard product={filtered[0]} tall />
                </div>
                <div className="md:col-span-4">
                  <ProductCard product={filtered[1]} />
                </div>

                {/* Row 2 — p3 smaller (4 cols) + p4 large (8 cols) */}
                <div className="md:col-span-4">
                  <ProductCard product={filtered[2]} />
                </div>
                <div className="md:col-span-8">
                  <ProductCard product={filtered[3]} tall />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PRODUCT DETAILS STRIP  — designed into a horizontal fact band
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-surface border-t border-line py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <h2
            className="font-display font-normal text-ink text-pretty mb-3"
            style={{ fontSize: "clamp(28px, 3.5vw, 36px)", lineHeight: 1.2 }}
          >
            What's{" "}<span className="text-primary">inside</span> every box
          </h2>
          <SaffronRule />

          {/* Facts grid — unequal two-column with offset rhythm */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12 max-w-2xl">
            {[
              { label: "Made fresh on", value: "Today's date, batch-stamped" },
              { label: "Shelf life", value: "3 days at room temp, 7 days refrigerated" },
              { label: "Weight per piece", value: "Approx. 35–40 g" },
              { label: "Contains", value: "Dairy, tree nuts (pista, badam) — no artificial colour" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <span
                  className="font-body text-muted"
                  style={{ fontSize: "11px", letterSpacing: "0.07em", textTransform: "uppercase" }}
                >
                  {label}
                </span>
                <span
                  className="font-body text-ink"
                  style={{ fontSize: "15px", lineHeight: "1.5" }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SINGLE VOICE  (testimonial — proof before checkout)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-base py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <SaffronRule />
            <blockquote
              className="font-display font-normal text-ink text-pretty mt-8 mb-6"
              style={{ fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.45, fontStyle: "italic" }}
            >
              &ldquo;The motichoor was still warm when the box arrived. My mother-in-law asked which halwai I had ordered from — she wouldn't believe it came from an app.&rdquo;
            </blockquote>
            <div className="flex flex-col items-center gap-0.5">
              <span
                className="font-body text-ink"
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                Surbhi Dang, Delhi
              </span>
              <span
                className="font-body text-muted"
                style={{ fontSize: "13px" }}
              >
                Motichoor Ladoo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA BAND — gift boxes redirect
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-surface border-t border-line py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-lg">
            <h2
              className="font-display font-normal text-ink text-pretty"
              style={{ fontSize: "clamp(26px, 3vw, 36px)", lineHeight: 1.2 }}
            >
              Gifting for a{" "}<span className="text-primary">darbar</span>?
            </h2>
            <SaffronRule />
            <p
              className="font-body text-muted leading-relaxed"
              style={{ fontSize: "15px", lineHeight: "1.55" }}
            >
              Custom gift boxes for Diwali, weddings, and Eid. Choose your
              occasion, pick the assortment, and we'll add a handwritten card.
              WhatsApp us 48 hours ahead for orders above 2 kg.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3">
            {/* microbrand rule before CTA */}
            <SaffronRule />
            <Link
              href="/#gift-the-occasion"
              className="inline-flex items-center gap-2 bg-primary text-primary-ink font-body font-medium px-6 py-3 rounded-brand transition-opacity duration-brand hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{ fontSize: "15px" }}
            >
              See gift box options
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}