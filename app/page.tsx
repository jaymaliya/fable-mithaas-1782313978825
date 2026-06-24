"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useCart } from "../components/cart-context";
import { PRODUCTS, formatINR } from "../lib/products";
import Accordion from "../components/ui/accordion";

// ── Microbrand rule — 32 px saffron line; appears below every section heading
// and immediately before every CTA button, per brief.microbrand ──────────────
function SaffronRule({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-px bg-primary ${className}`}
      style={{ width: "32px" }}
    />
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
// Brief: photo-band full-width at 55vh → wordmark in cream (not split) →
// tagline → rule → CTA. Wordmark is a brand mark, not a headline; the
// headlineTreatment lives on sub-headlines only.
function HeroSection() {
  return (
    <section id="hero" className="relative w-full">
      {/* Photo band — full viewport width, ~55vh, no letterboxing */}
      <div
        className="w-full overflow-hidden"
        style={{ height: "55vh", minHeight: "320px" }}
      >
        <img
          src="/product-1.jpg"
          alt="A silver thali of motichoor ladoos, each saffron sphere topped with crushed pistachio, cradled between two hands on a jute surface scattered with rose petals"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% 38%" }}
        />
      </div>

      {/* Monument type zone — dark walnut ground */}
      <div className="w-full bg-base flex flex-col items-center px-4 pt-10 pb-16">
        {/* Wordmark in full cream — it is the brand mark, not a headline */}
        <h1
          className="font-display font-normal text-center leading-none tracking-tight text-ink text-pretty"
          style={{ fontSize: "clamp(52px, 8vw, 120px)" }}
        >
          Mithaas
        </h1>

        <p
          className="font-body text-muted mt-4 text-center max-w-sm leading-relaxed"
          style={{ fontSize: "16px" }}
        >
          Fresh from the kadhai. At your door by noon.
        </p>

        {/* Rule precedes the CTA — microbrand commit */}
        <SaffronRule className="mt-8 mb-5 mx-auto" />

        <Link
          href="/#the-counter"
          className="font-body font-medium text-primary-ink bg-primary rounded-brand px-8 py-3 text-sm tracking-wide transition-all duration-brand ease-brand hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          See today's batch
        </Link>

        {/* Stats inline — brief.stats, not a card grid */}
        <div className="mt-14 flex flex-col sm:flex-row gap-8 sm:gap-16 items-center">
          <div className="text-center">
            <span
              className="font-display text-primary block"
              style={{ fontSize: "28px" }}
            >
              Made by 6 am
            </span>
            <span
              className="font-body text-muted mt-1 block"
              style={{ fontSize: "13px" }}
            >
              Every batch, every day
            </span>
          </div>
          <div
            className="w-px h-8 bg-line hidden sm:block"
            aria-hidden="true"
          />
          <div className="text-center">
            <span
              className="font-display text-primary block"
              style={{ fontSize: "28px" }}
            >
              Ships in 4 hrs
            </span>
            <span
              className="font-body text-muted mt-1 block"
              style={{ fontSize: "13px" }}
            >
              Same-day delivery in city
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── The Counter ───────────────────────────────────────────────────────────────
// Inspiration steal: edge-to-edge, no card borders — items sit on the surface
// as if laid on a shop table (Bombay Shirt Company move).
function CounterSection() {
  const { addItem, openCart } = useCart();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="the-counter" className="w-full bg-surface">
      {/* Section heading — constrained */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 pt-20 pb-10">
        <h2
          className="font-display font-normal text-pretty leading-tight"
          style={{ fontSize: "36px" }}
        >
          <span className="text-ink">Today's</span>{" "}
          <span className="text-primary">counter</span>
        </h2>
        {/* Rule below heading — microbrand */}
        <SaffronRule className="mt-3 mb-5" />
        <p
          className="font-body text-muted max-w-md leading-relaxed"
          style={{ fontSize: "16px" }}
        >
          Every piece made this morning. What you see is what's in stock.
        </p>
      </div>

      {/* Mobile: horizontal scroll — edge-to-edge, no padding-right so items bleed */}
      <div
        className="md:hidden overflow-x-auto pb-8 pl-6"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        <div className="flex" style={{ width: "max-content" }}>
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="relative flex-shrink-0 group"
              style={{ width: "272px", scrollSnapAlign: "start" }}
            >
              <Link href={`/product?id=${product.id}`} className="block">
                <div
                  className="overflow-hidden"
                  style={{ aspectRatio: "1 / 1" }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-brand ease-brand group-hover:scale-105"
                    style={{ objectPosition: "50% 50%" }}
                  />
                </div>
              </Link>

              {product.tag && (
                <span className="absolute top-3 left-3 font-body text-primary-ink bg-primary rounded-brand px-2 py-0.5 text-xs tracking-widest uppercase">
                  {product.tag}
                </span>
              )}

              <div className="pt-4 pb-6 px-1">
                <h3
                  className="font-display font-normal text-ink"
                  style={{ fontSize: "18px" }}
                >
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span
                    className="font-body font-medium text-muted"
                    style={{ fontSize: "14px" }}
                  >
                    {formatINR(product.price)}
                  </span>
                  {/* Rule precedes the add action — microbrand on every interactive element */}
                  <span className="flex items-center gap-2">
                    <SaffronRule />
                    <button
                      onClick={() => {
                        addItem(product);
                        openCart();
                      }}
                      aria-label={`Add ${product.name} to bag`}
                      className="font-body text-primary text-sm underline underline-offset-4 hover:text-ink transition-colors duration-brand ease-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      add
                    </button>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: 4-col edge-to-edge grid — 0 gutter between photos */}
      <div
        className="hidden md:grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}
      >
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="relative group"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Link
              href={`/product?id=${product.id}`}
              aria-label={`View ${product.name}`}
            >
              <div
                className="overflow-hidden"
                style={{ aspectRatio: "1 / 1" }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-brand ease-brand group-hover:scale-105"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
            </Link>

            {/* Hover overlay — quick actions */}
            <AnimatePresence>
              {hoveredId === product.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 flex flex-col items-center justify-end pb-6 gap-3 bg-ink/50"
                >
                  {/* Rule precedes primary CTA — microbrand */}
                  <SaffronRule className="mx-auto" />
                  <button
                    onClick={() => {
                      addItem(product);
                      openCart();
                    }}
                    aria-label={`Add ${product.name} to bag`}
                    className="font-body font-medium text-primary-ink bg-primary rounded-brand px-6 py-2 text-sm transition-all duration-brand ease-brand hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Add to bag
                  </button>
                  <Link
                    href={`/product?id=${product.id}`}
                    className="font-body text-ink/80 text-sm underline underline-offset-4 hover:text-ink transition-colors duration-brand ease-brand"
                  >
                    View details
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tag badge — inset past corner curve */}
            {product.tag && (
              <span className="absolute top-3 left-3 font-body text-primary-ink bg-primary rounded-brand px-2 py-0.5 text-xs tracking-widest uppercase">
                {product.tag}
              </span>
            )}

            <div className="pt-5 pb-8 px-5 bg-surface">
              <h3
                className="font-display font-normal text-ink"
                style={{ fontSize: "20px" }}
              >
                {product.name}
              </h3>
              <div className="flex items-center justify-between mt-3">
                <span
                  className="font-body font-medium text-muted"
                  style={{ fontSize: "14px" }}
                >
                  {formatINR(product.price)}
                </span>
                {/* Rule precedes add action — microbrand on every interactive element */}
                <span className="flex items-center gap-2">
                  <SaffronRule />
                  <button
                    onClick={() => {
                      addItem(product);
                      openCart();
                    }}
                    aria-label={`Add ${product.name} to bag`}
                    className="font-body text-primary text-sm underline underline-offset-4 hover:text-ink transition-colors duration-brand ease-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    add to bag
                  </button>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product detail strip — brief.productDetails rendered as a designed moment */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-10 border-t border-line/60">
        <div className="flex flex-wrap gap-x-12 gap-y-5">
          {[
            { label: "Made fresh on", value: "Today's date, batch-stamped" },
            {
              label: "Shelf life",
              value: "3 days at room temp, 7 days refrigerated",
            },
            { label: "Weight per piece", value: "Approx. 35–40 g" },
            {
              label: "Contains",
              value: "Dairy, tree nuts (pista, badam) — no artificial colour",
            },
          ].map((d) => (
            <div key={d.label} className="flex flex-col gap-1">
              <span
                className="font-body text-muted tracking-widest uppercase"
                style={{ fontSize: "11px" }}
              >
                {d.label}
              </span>
              <span
                className="font-body text-ink"
                style={{ fontSize: "14px" }}
              >
                {d.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Made This Morning ─────────────────────────────────────────────────────────
// Brief: full-bleed photo behind a text panel, "4 hours" in primary at h2 scale.
// headlineTreatment: "morning" is the key noun → primary saffron.
function MadeThisMorningSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      id="made-this-morning"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-base"
      style={{ minHeight: "100vh" }}
    >
      {/* Full-bleed parallax photo */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
        <img
          src="/product-2.jpg"
          alt="Elongated gulab jamun stacked on a white wooden tray, dusted in desiccated coconut and pistachio, warm pearl chandelier pendants glowing in soft bokeh behind them"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% 30%" }}
        />
      </motion.div>

      {/* Left-side gradient — token classes only, for text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-base via-base/75 to-base/5"
        aria-hidden="true"
      />

      {/* Text panel — right 40% on desktop, full-width overlay on mobile */}
      <div className="relative z-10 flex items-center min-h-screen">
        <div className="w-full md:w-5/12 px-6 md:pl-16 md:pr-0 py-24 md:py-0">
          {/* "4 hours" stat */}
          <div className="flex items-end gap-3 mb-6">
            <span
              className="font-display font-normal text-primary leading-none"
              style={{ fontSize: "clamp(64px, 8vw, 100px)" }}
            >
              4
            </span>
            <span
              className="font-display text-ink mb-2"
              style={{ fontSize: "28px" }}
            >
              hours
            </span>
          </div>

          {/* headlineTreatment: "morning" is the noun → primary */}
          <h2
            className="font-display font-normal text-pretty leading-tight mb-4"
            style={{ fontSize: "36px" }}
          >
            <span className="text-ink">Made this</span>{" "}
            <span className="text-primary">morning</span>
          </h2>
          {/* Rule below heading — microbrand */}
          <SaffronRule className="mb-6" />

          <p
            className="font-body text-ink/80 leading-relaxed max-w-xs"
            style={{ fontSize: "16px" }}
          >
            The kadhai goes on before sunrise. Each batch is stamped with the
            morning's date and dispatched within four hours — not because of
            logistics, but because the texture demands it.
          </p>

          <p
            className="font-body text-ink/60 leading-relaxed max-w-xs mt-4"
            style={{ fontSize: "14px" }}
          >
            Gulab jamun that holds its shape through the box.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── A Single Voice ────────────────────────────────────────────────────────────
// Brief: one oversized quote centered in display type at 28px, full breathing
// room, muted byline, no stars, no card border. The 1px saffron rule is the
// only ornament. Secondary voices follow with productName as anchor.
function SingleVoiceSection() {
  const featured = {
    quote:
      "The motichoor was still warm when the box arrived. My mother-in-law asked which halwai I had ordered from — she wouldn't believe it came from an app.",
    name: "Surbhi Dang",
    location: "Delhi",
    productName: "Motichoor Ladoo",
  };

  const secondary = [
    {
      quote:
        "I've eaten gulab jamun my whole life and these are genuinely different — the coconut dusting and the way the syrup hasn't made them soggy. Ordered twice in one week.",
      name: "Kaushal Nambiar",
      location: "Bengaluru",
      productName: "Gulab Jamun",
    },
    {
      quote:
        "Got the imarti for Eid. The silver thali presentation in the photo is exactly what arrived — it looked like something you'd serve at a dawat, not a delivery box.",
      name: "Farheen Qureshi",
      location: "Hyderabad",
      productName: "Imarti",
    },
    {
      quote:
        "The almond cream layers disappeared in under ten minutes. Half my colleagues didn't know most of these existed.",
      name: "Tejpal Anand",
      location: "Mumbai",
      productName: "Mithai Platter",
    },
  ];

  return (
    <section id="a-single-voice" className="w-full bg-base">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-28">
        {/* Featured quote — rule is the only ornament (brief: La Mercerie move) */}
        <div className="flex flex-col items-center text-center">
          <SaffronRule className="mx-auto mb-10" />

          {/* productName as product anchor — brief.testimonials.productName */}
          <span
            className="font-body text-muted tracking-widest uppercase mb-6"
            style={{ fontSize: "11px" }}
          >
            {featured.productName}
          </span>

          <blockquote
            className="font-display font-normal text-ink italic leading-snug text-balance max-w-3xl"
            style={{ fontSize: "clamp(22px, 3vw, 32px)" }}
          >
            &ldquo;{featured.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex items-center gap-2">
            <span className="font-body font-medium text-ink text-sm">
              {featured.name}
            </span>
            <span className="font-body text-muted text-sm">
              &mdash; {featured.location}
            </span>
          </div>
        </div>

        {/* Secondary voices — 3-col with 1px gap, productName as anchor */}
        <div
          className="mt-20 grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "1px" }}
        >
          {secondary.map((t) => (
            <div
              key={t.name}
              className="bg-surface p-8 flex flex-col gap-4"
            >
              {/* productName — brief.testimonials.productName restored */}
              <span
                className="font-body text-muted tracking-widest uppercase"
                style={{ fontSize: "11px" }}
              >
                {t.productName}
              </span>
              <p
                className="font-body text-ink/80 leading-relaxed flex-1"
                style={{ fontSize: "15px" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-line/40">
                <span className="font-body font-medium text-ink text-sm">
                  {t.name}
                </span>
                <span className="font-body text-muted" style={{ fontSize: "13px" }}>
                  {t.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Gift the Occasion ─────────────────────────────────────────────────────────
// Brief: 2-col — left: three stacked occasion labels in Fraunces 800 oversized;
// right: image 4 tall rectangle. headlineTreatment: "occasion" → primary.
function GiftOccasionSection() {
  const occasions = [
    { label: "Diwali", sub: "Box of 24 ladoos, foil-wrapped" },
    { label: "Shaadi", sub: "Custom favour boxes, min. 50" },
    { label: "Eid",   sub: "Imarti & jamun assortment" },
  ];

  return (
    <section id="gift-the-occasion" className="w-full bg-base">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left — occasion labels */}
          <div className="flex flex-col">
            {/* headlineTreatment: "occasion" is the noun → primary */}
            <h2
              className="font-display font-normal text-pretty leading-none mb-3"
              style={{ fontSize: "36px" }}
            >
              <span className="text-ink">Gift the</span>{" "}
              <span className="text-primary">occasion</span>
            </h2>
            {/* Rule below heading — microbrand */}
            <SaffronRule className="mb-10" />

            {occasions.map((occ) => (
              <div
                key={occ.label}
                className="border-t border-line/60 py-6 flex items-baseline justify-between group"
              >
                <span
                  className="font-display font-normal text-ink group-hover:text-primary transition-colors duration-brand ease-brand leading-none"
                  style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
                >
                  {occ.label}
                </span>
                <span
                  className="font-body text-muted text-right leading-snug"
                  style={{ fontSize: "13px", maxWidth: "112px" }}
                >
                  {occ.sub}
                </span>
              </div>
            ))}
            <div className="border-t border-line/60" />

            <p
              className="font-body text-ink/70 leading-relaxed mt-8 max-w-sm"
              style={{ fontSize: "16px" }}
            >
              Custom gift boxes for orders above 2 kg — occasion printing,
              hand-tied ribbon, and a card written to your wording. WhatsApp us
              48 hours ahead.
            </p>

            {/* Rule precedes CTA — microbrand on every interactive element */}
            <div className="mt-8 flex items-center gap-3">
              <SaffronRule />
              <a
                href="https://wa.me/919999999999"
                className="font-body font-medium text-primary text-sm underline underline-offset-4 hover:text-ink transition-colors duration-brand ease-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                WhatsApp to plan your order
              </a>
            </div>
          </div>

          {/* Right — display case image, tall rectangle */}
          <div
            className="overflow-hidden rounded-brand"
            style={{ aspectRatio: "3 / 4" }}
          >
            <img
              src="/product-4.jpg"
              alt="A glass display case showing almond caramel cream bars, tiramisu-style slices, and orange and red jelly squares arranged in rows under warm light"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-brand ease-brand"
              style={{ objectPosition: "60% 40%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Common Questions ──────────────────────────────────────────────────────────
// Brief: bg-surface, generous padding, left-aligned, Accordion component.
// headlineTreatment: "ask" is the active verb/noun → primary.
function CommonQuestionsSection() {
  const faqItems = [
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

  return (
    <section id="common-questions" className="w-full bg-surface">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-24">
        {/* headlineTreatment: "ask" → primary */}
        <h2
          className="font-display font-normal text-pretty leading-tight"
          style={{ fontSize: "36px" }}
        >
          <span className="text-ink">Things people</span>{" "}
          <span className="text-primary">ask</span>
        </h2>
        {/* Rule below heading — microbrand */}
        <SaffronRule className="mt-3 mb-10" />

        <Accordion
          items={faqItems}
          questionClassName="font-display font-normal text-ink"
        />
      </div>
    </section>
  );
}

// ── Imarti Closer ─────────────────────────────────────────────────────────────
// Brief: full-viewport-height full-bleed image 3. NO overlay, NO darkening
// filter — the photo does all the work. One line of type centered vertically,
// bracketed text CTA. headlineTreatment: "imarti" is the noun → primary.
function ImArtiCloser() {
  return (
    <section
      id="imarti-closer"
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: "600px" }}
    >
      {/* Full-bleed photo — NO overlay per brief */}
      <img
        src="/product-3.jpg"
        alt="Imarti — coiled lacquer-orange spirals soaked in syrup, arranged in an ornate silver filigree thali resting on a mustard bandhani dupatta with marigold pompoms at the edge"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "50% 50%" }}
      />

      {/* Single centered type moment — no overlay band, type sits directly on photo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center"
        >
          {/* headlineTreatment: "imarti" is the noun → primary */}
          <p
            className="font-display font-normal text-ink text-center text-balance leading-tight drop-shadow-md"
            style={{ fontSize: "clamp(32px, 5vw, 64px)" }}
          >
            The{" "}
            <span className="text-primary">imarti</span>{" "}
            your guests will ask about
          </p>

          {/* Rule precedes CTA — microbrand on every interactive element */}
          <SaffronRule className="mx-auto mt-8 mb-6" />

          <Link
            href="/#the-counter"
            className="font-body font-medium text-ink text-base tracking-wide hover:text-primary transition-colors duration-brand ease-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary drop-shadow-md"
          >
            [order now]
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen bg-base">
      <Navbar />
      {/* Spacer for fixed nav — prevents content colliding with nav chrome */}
      <div style={{ height: "64px" }} aria-hidden="true" />

      <main>
        <HeroSection />
        <CounterSection />
        <MadeThisMorningSection />
        <SingleVoiceSection />
        <GiftOccasionSection />
        <CommonQuestionsSection />
        <ImArtiCloser />
      </main>

      <Footer />
    </div>
  );
}