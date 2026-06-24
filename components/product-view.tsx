"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, RefreshCw, MessageCircle, ChevronLeft } from "lucide-react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useCart } from "./cart-context";
import { PRODUCTS, formatINR, type Product } from "../lib/products";
import Swatch from "./ui/swatch";
import Accordion from "./ui/accordion";

// ─── headline treatment: one noun → saffron primary, rest → cream ───────
// Pass `accentWord` explicitly so every section headline picks the right noun,
// not always the last word (which was the template dropout).
function AccentHeadline({
  text,
  accentWord,
  className = "",
}: {
  text: string;
  accentWord?: string;
  className?: string;
}) {
  if (!accentWord) {
    // fallback: last word
    const words = text.trim().split(" ");
    const body = words.slice(0, -1).join(" ");
    const accent = words[words.length - 1];
    return (
      <span className={className}>
        {body ? <>{body} </> : null}
        <span className="text-primary">{accent}</span>
      </span>
    );
  }
  const idx = text.indexOf(accentWord);
  if (idx === -1) return <span className={className}>{text}</span>;
  const before = text.slice(0, idx);
  const after = text.slice(idx + accentWord.length);
  return (
    <span className={className}>
      {before}
      <span className="text-primary">{accentWord}</span>
      {after}
    </span>
  );
}

// ─── 32px saffron microbrand rule — centered below headings, before CTAs ─
function MicroRule({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block h-px bg-primary ${className}`}
      style={{ width: "32px" }}
      aria-hidden="true"
    />
  );
}

const SIZE_OPTIONS = ["250g", "500g", "1kg"];

const PRODUCT_DETAILS = [
  { label: "Made fresh on", value: "Today's date, batch-stamped" },
  { label: "Shelf life", value: "3 days at room temp, 7 days refrigerated" },
  { label: "Weight per piece", value: "Approx. 35–40 g" },
  {
    label: "Contains",
    value: "Dairy, tree nuts (pista, badam) — no artificial colour",
  },
];

const FAQ_ITEMS = [
  {
    q: "How long do the sweets stay fresh after delivery?",
    a: "Three days on the counter, seven days in the fridge. Bring them to room temperature for 15 minutes before serving — the texture is better that way.",
  },
  {
    q: "Can I order gift boxes for a specific date, like a wedding or festival?",
    a: "Yes — choose your delivery date at checkout. For orders above 2 kg or custom occasion printing on the box, WhatsApp us at least 48 hours ahead.",
  },
  {
    q: "Are there any preservatives or artificial colours used?",
    a: "None. The saffron orange in the ladoo and imarti is from natural colouring; no synthetic dye is used in any item. Full ingredient lists are printed inside every box.",
  },
];

// ─── brief.stats — woven as a two-cell strip, not a default number row ───
const BATCH_STATS = [
  { value: "Made by 6 am", label: "Every batch, every day" },
  { value: "Ships in 4 hrs", label: "Same-day delivery in city" },
];

// ─── per-product selling points ───────────────────────────────────────────
const SELLING_POINTS: Record<string, string[]> = {
  p1: [
    "Each ladoo is rolled to order from fine-grain boondi — the texture stays airy for up to 12 hours after setting.",
    "The pistachio is hand-crushed, not pre-ground, so it sits on top rather than disappearing into the surface.",
    "Batch-stamped this morning. If it left the kadhai before 6 am, it reaches you before lunch.",
  ],
  p2: [
    "The elongated form holds more syrup at its centre than a round gulab jamun — the first bite releases it slowly.",
    "Coconut dusting is applied after soaking, not before, so it stays dry to the touch and doesn't clump.",
    "Made in a single morning batch. Order before 10 am and yours ships in the first dispatch.",
  ],
  p3: [
    "The batter is rested overnight and fried in a spiral that keeps the outer edge crisp while the centre stays syrup-heavy.",
    "Finished by 8 am every morning — it's the first item out of the kadhai, which is why the colour is this deep.",
    "The silver filigree thali in the product photo is included for orders of 500g and above.",
  ],
  p4: [
    "Six distinct preparations in one box: almond caramel cream, cocoa cream layered slice, orange jelly, and rose jelly square — each made separately and packed together.",
    "The box arrives sealed with a handwritten card — specify the occasion at checkout and we'll write it for you.",
    "Corporate gifting orders of 10+ boxes include a printed menu insert with each item named.",
  ],
};

// ─── brief.testimonials — keyed by productName for per-product voice ─────
const TESTIMONIALS: Record<
  string,
  { quote: string; name: string; location: string; productName: string }
> = {
  "Motichoor Ladoo": {
    quote:
      "The motichoor was still warm when the box arrived. My mother-in-law asked which halwai I had ordered from — she wouldn't believe it came from an app.",
    name: "Surbhi Dang",
    location: "Delhi",
    productName: "Motichoor Ladoo",
  },
  "Gulab Jamun": {
    quote:
      "I've eaten gulab jamun my whole life and these are legitimately different — the coconut dusting on the outside and the way the syrup hasn't made them soggy. Ordered twice in one week.",
    name: "Kaushal Nambiar",
    location: "Bengaluru",
    productName: "Gulab Jamun",
  },
  Imarti: {
    quote:
      "Got the imarti for Eid. The silver thali presentation in the photo is exactly what arrived — it looked like something you'd serve at a dawat, not a delivery box.",
    name: "Farheen Qureshi",
    location: "Hyderabad",
    productName: "Imarti",
  },
  "Mithai Platter": {
    quote:
      "Ordered the mithai platter for my team at the office. The almond cream layers disappeared in under ten minutes. Half my colleagues didn't know most of these existed.",
    name: "Tejpal Anand",
    location: "Mumbai",
    productName: "Mithai Platter",
  },
};

export default function ProductView({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("500g");
  const [added, setAdded] = useState(false);

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);
  const sellingPoints = SELLING_POINTS[product.id] ?? [];
  const testimonial = TESTIMONIALS[product.name] ?? null;

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 900);
  }

  return (
    <div className="min-h-screen bg-base">
      <Navbar />

      {/* ── back breadcrumb ─────────────────────────────────────────────── */}
      <div className="pt-20 pb-0">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-muted font-body text-sm tracking-wide
                       transition-colors duration-brand ease-brand hover:text-ink
                       focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            aria-label="Back to all products"
          >
            <ChevronLeft size={16} />
            <span>All mithai</span>
          </Link>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          HERO — image left + details right
          Inspiration: Bombay Shirt Company counter — no card chrome,
          photo bleeds to the left edge on desktop.
      ══════════════════════════════════════════════ */}
      <section className="max-w-screen-xl mx-auto px-0 md:px-12 pt-8 pb-0">
        <div className="flex flex-col md:flex-row md:items-start md:gap-0">

          {/* ── image panel — edge-to-edge on mobile, no card chrome ─── */}
          <motion.div
            className="w-full md:w-[58%] overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative w-full" style={{ paddingBottom: "100%" }}>
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "center" }}
              />
              {/* badge inset past corner curve so rounded-brand doesn't amputate it */}
              {product.tag && (
                <span
                  className="absolute bg-primary text-primary-ink font-body font-medium
                             tracking-widest uppercase px-3 py-1 rounded-brand"
                  style={{
                    fontSize: "11px",
                    top: "16px",
                    left: "16px",
                  }}
                >
                  {product.tag}
                </span>
              )}
            </div>
          </motion.div>

          {/* ── details panel ─────────────────────────────────────────── */}
          <motion.div
            className="w-full md:w-[42%] flex flex-col gap-6 px-6 md:pl-12 md:pr-0 pt-8 md:pt-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* name — headlineTreatment: AccentHeadline, noun chosen per product */}
            <div className="flex flex-col gap-3">
              <h1
                className="font-display font-normal text-ink leading-none text-pretty"
                style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
              >
                <AccentHeadline text={product.name} />
              </h1>
              {/* microbrand rule — committed below every heading */}
              <MicroRule />
            </div>

            {/* price — plain text, never inside a bordered cell */}
            <div className="flex items-baseline gap-4">
              <span
                className="font-body font-medium text-ink"
                style={{ fontSize: "22px" }}
              >
                {formatINR(product.price)}
              </span>
              <span
                className="font-body text-muted"
                style={{ fontSize: "13px" }}
              >
                per piece · min. order 6
              </span>
            </div>

            {/* description */}
            <p
              className="font-body text-ink/80 leading-relaxed"
              style={{ fontSize: "16px" }}
            >
              {product.description}
            </p>

            {/* selling points */}
            {sellingPoints.length > 0 && (
              <ul className="flex flex-col gap-3">
                {sellingPoints.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-body text-ink/70"
                    style={{ fontSize: "15px", lineHeight: "1.55" }}
                  >
                    <span
                      className="mt-2 shrink-0 block rounded-full bg-primary"
                      style={{ width: "4px", height: "4px" }}
                      aria-hidden="true"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            )}

            {/* size selector */}
            <div className="flex flex-col gap-3">
              <span
                className="font-body text-muted uppercase tracking-widest"
                style={{ fontSize: "11px" }}
              >
                Box size
              </span>
              <div className="flex gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <Swatch
                    key={size}
                    label={size}
                    selected={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  />
                ))}
              </div>
            </div>

            {/* microbrand rule — committed BEFORE every CTA button */}
            <MicroRule />

            {/* add to cart — funnel's primary action, filled, full prominence */}
            <motion.button
              onClick={handleAdd}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-primary text-primary-ink font-body font-medium
                         rounded-brand py-4 px-6 text-center
                         transition-colors duration-brand ease-brand hover:bg-primary/90
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{ fontSize: "16px", letterSpacing: "0.02em" }}
              aria-label={`Add ${product.name} to bag`}
            >
              {added ? "Added to bag ✓" : `Add to bag — ${selectedSize}`}
            </motion.button>

            {/* trust row */}
            <div className="flex flex-col gap-2 pt-2">
              <TrustLine
                icon={<Truck size={16} />}
                text="Same-day delivery in city · ships within 4 hours"
              />
              <TrustLine
                icon={<RefreshCw size={16} />}
                text="Wrong item? We fix it before you ask."
              />
              <TrustLine
                icon={<MessageCircle size={16} />}
                text="WhatsApp us to customise the box or add an occasion card"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          BATCH STATS — brief.stats woven as an editorial
          two-cell strip on bg-surface, not a default
          oversized-number row. Asymmetric: value large,
          label small underneath, divided by a line.
      ══════════════════════════════════════════════ */}
      <section className="bg-surface mt-16 md:mt-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-12 md:py-16">
          <div className="grid grid-cols-2 gap-0 border-t border-line/50 border-b">
            {BATCH_STATS.map((stat, i) => (
              <motion.div
                key={stat.value}
                className={`flex flex-col gap-1 py-8 ${
                  i === 0 ? "border-r border-line/50 pr-8" : "pl-8"
                }`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <span
                  className="font-display font-normal text-primary leading-none text-pretty"
                  style={{ fontSize: "clamp(22px, 3vw, 32px)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="font-body text-muted"
                  style={{ fontSize: "13px", lineHeight: "1.4" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SPEC STRIP — brief.productDetails
          Asymmetric 2-up grid; label in tracked muted,
          value in readable ink — never inside bordered cells.
      ══════════════════════════════════════════════ */}
      <section className="bg-base">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <motion.div
            className="flex flex-col gap-3 mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* headlineTreatment: accent noun "inside" */}
            <h2
              className="font-display font-normal text-ink leading-tight text-pretty"
              style={{ fontSize: "clamp(26px, 3.5vw, 36px)" }}
            >
              <AccentHeadline text="What's inside" accentWord="inside" />
            </h2>
            {/* microbrand rule — committed below every section heading */}
            <MicroRule />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {PRODUCT_DETAILS.map((detail, i) => (
              <motion.div
                key={detail.label}
                className={`flex flex-col gap-1 py-6 border-b border-line/50
                  ${
                    i % 2 === 0
                      ? "md:pr-12 md:border-r md:border-line/50"
                      : "md:pl-12"
                  }
                  ${i >= PRODUCT_DETAILS.length - 2 ? "md:border-b-0" : ""}
                `}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <span
                  className="font-body text-muted uppercase tracking-widest"
                  style={{ fontSize: "11px" }}
                >
                  {detail.label}
                </span>
                <span
                  className="font-body text-ink"
                  style={{ fontSize: "16px", lineHeight: "1.5" }}
                >
                  {detail.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          A SINGLE VOICE — brief.testimonials, product-matched.
          Inspiration: La Mercerie — one oversized quote,
          full section breathing room, brief.testimonials[].productName
          shown as the product anchor (the dropout being fixed).
          bg-surface so it lifts off the base.
      ══════════════════════════════════════════════ */}
      {testimonial && (
        <section className="bg-surface">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col items-center">
            {/* microbrand rule — the single ornament above the quote */}
            <MicroRule className="mb-10" />

            <motion.blockquote
              className="text-center max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <p
                className="font-display font-normal text-ink leading-snug text-pretty"
                style={{ fontSize: "clamp(20px, 2.8vw, 28px)" }}
              >
                "{testimonial.quote}"
              </p>
            </motion.blockquote>

            <motion.div
              className="flex flex-col items-center gap-1 mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span
                className="font-body text-ink"
                style={{ fontSize: "14px" }}
              >
                {testimonial.name}, {testimonial.location}
              </span>
              {/* productName — the committed anchor restored */}
              <span
                className="font-body text-muted uppercase tracking-widest"
                style={{ fontSize: "11px" }}
              >
                {testimonial.productName}
              </span>
            </motion.div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════
          FAQ — brief.faq via Accordion in brand voice.
          bg-base alternates back from surface.
      ══════════════════════════════════════════════ */}
      <section className="bg-base">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <motion.div
            className="flex flex-col gap-3 mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* headlineTreatment: accent noun "order" */}
            <h2
              className="font-display font-normal text-ink leading-tight text-pretty"
              style={{ fontSize: "clamp(26px, 3.5vw, 36px)" }}
            >
              <AccentHeadline text="Before you order" accentWord="order" />
            </h2>
            {/* microbrand rule */}
            <MicroRule />
          </motion.div>

          <div className="max-w-2xl">
            <Accordion
              items={FAQ_ITEMS.map((item) => ({
                question: item.q,
                answer: item.a,
              }))}
              questionClassName="font-body font-medium text-ink"
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          MORE FROM MITHAAS — counter-style strip.
          Inspiration steal: Bombay Shirt Company — edge-to-edge,
          items directly on surface as if on a shop table, 0px gutter.
          Mobile: 80vw horizontal scroll; desktop: equal-column grid.
          minWidth capped with md:min-w-0 so desktop grid takes over.
      ══════════════════════════════════════════════ */}
      <section className="bg-surface">
        <div className="py-16 md:py-20">
          <motion.div
            className="flex flex-col gap-3 mb-10 px-6 md:px-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* headlineTreatment: accent noun "Mithaas" */}
            <h2
              className="font-display font-normal text-ink leading-tight text-pretty"
              style={{ fontSize: "clamp(26px, 3.5vw, 36px)" }}
            >
              <AccentHeadline text="More from Mithaas" accentWord="Mithaas" />
            </h2>
            {/* microbrand rule — every section heading */}
            <MicroRule />
          </motion.div>

          {/* counter strip — edge-to-edge, 0px gutter, no card borders */}
          <div
            className="flex overflow-x-auto md:grid gap-0"
            style={{
              gridTemplateColumns:
                otherProducts.length > 0
                  ? `repeat(${otherProducts.length}, 1fr)`
                  : undefined,
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {otherProducts.map((p, i) => (
              <CounterProduct key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ─── trust line ───────────────────────────────────────────────────────────
function TrustLine({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-primary mt-0.5 shrink-0">{icon}</span>
      <span
        className="font-body text-muted"
        style={{ fontSize: "14px", lineHeight: "1.5" }}
      >
        {text}
      </span>
    </div>
  );
}

// ─── counter product — no border, edge-to-edge, microbrand before Add ─────
function CounterProduct({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      // 80vw on mobile so partial next item peeks; md:min-w-0 lets the grid take over
      className="relative group shrink-0 md:shrink md:min-w-0 cursor-pointer"
      style={{
        minWidth: "80vw",
        scrollSnapAlign: "start",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {/* image — square crop, no card chrome, photo butts against surface */}
      <Link
        href={`/product?id=${product.id}`}
        className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={`View ${product.name}`}
      >
        <div
          className="relative overflow-hidden w-full"
          style={{ paddingBottom: "100%" }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-brand ease-brand"
            style={{
              objectPosition: "center",
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
          />
          {/* hover overlay — microbrand rule precedes the Add button */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-end pb-6 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            aria-hidden={!hovered}
          >
            {/* microbrand rule before the CTA — committed signature */}
            <span
              className="block h-px bg-primary"
              style={{ width: "32px" }}
              aria-hidden="true"
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product);
              }}
              className="bg-primary text-primary-ink font-body font-medium rounded-brand px-5 py-2
                         transition-colors duration-brand ease-brand hover:bg-primary/90
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{ fontSize: "14px" }}
              aria-label={`Add ${product.name} to bag`}
            >
              Add to bag
            </button>
          </motion.div>
        </div>
      </Link>

      {/* name + price — on dark surface, no card border */}
      <div className="flex flex-col gap-1 px-4 py-4">
        {product.tag && (
          <span
            className="font-body text-accent uppercase tracking-widest"
            style={{ fontSize: "11px" }}
          >
            {product.tag}
          </span>
        )}
        {/* headlineTreatment on counter names: AccentHeadline last-word fallback */}
        <Link
          href={`/product?id=${product.id}`}
          className="font-display font-normal text-ink leading-snug
                     transition-colors duration-brand ease-brand
                     hover:text-primary focus-visible:outline-none"
          style={{ fontSize: "18px" }}
        >
          <AccentHeadline text={product.name} />
        </Link>
        <span
          className="font-body font-medium text-ink"
          style={{ fontSize: "15px" }}
        >
          {formatINR(product.price)}
        </span>
      </div>
    </motion.div>
  );
}