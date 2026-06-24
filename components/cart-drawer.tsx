"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./cart-context";
import { formatINR } from "../lib/products";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useEffect } from "react";

// ─── Microbrand rule ────────────────────────────────────────────────────────
function SaffronRule({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block h-px bg-primary mx-auto ${className}`}
      style={{ width: "32px" }}
      aria-hidden="true"
    />
  );
}

// ─── Empty state ─────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-6 py-20 px-8">
      <p
        className="font-display text-ink text-center leading-snug text-pretty"
        style={{ fontSize: "22px" }}
      >
        Nothing here yet.
      </p>
      <SaffronRule />
      <p className="font-body text-muted text-center text-sm leading-relaxed text-pretty" style={{ maxWidth: "240px" }}>
        Today's batch is ready — pick something from the counter.
      </p>
    </div>
  );
}

// ─── Qty stepper ─────────────────────────────────────────────────────────────
function QtyControl({
  productId,
  qty,
  setQty,
  removeItem,
}: {
  productId: string;
  qty: number;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
}) {
  const decrease = () => {
    if (qty <= 1) removeItem(productId);
    else setQty(productId, qty - 1);
  };
  const increase = () => setQty(productId, qty + 1);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={decrease}
        aria-label={qty <= 1 ? "Remove item" : "Decrease quantity"}
        className="w-7 h-7 flex items-center justify-center rounded-brand border border-line/60 text-muted hover:border-primary hover:text-primary transition-colors duration-brand ease-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
      >
        <Minus size={12} />
      </button>

      <span
        className="font-body text-ink text-sm tabular-nums"
        style={{ minWidth: "16px", textAlign: "center" }}
      >
        {qty}
      </span>

      <button
        onClick={increase}
        aria-label="Increase quantity"
        className="w-7 h-7 flex items-center justify-center rounded-brand border border-line/60 text-muted hover:border-primary hover:text-primary transition-colors duration-brand ease-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}

// ─── CartDrawer ───────────────────────────────────────────────────────────────
export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, removeItem } = useCart();

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const hasItems = items.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="cart-backdrop"
            className="fixed inset-0 z-50 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0, 0.67, 0] }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* ── Full-screen panel sliding in from right ── */}
          <motion.div
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="your mithai"
            className="fixed inset-0 z-50 bg-base flex flex-col overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.42,
              ease: [0.32, 0, 0.67, 0],
            }}
          >
            {/* ══ HEADER ══════════════════════════════════════════════════════ */}
            <div className="flex items-center justify-between px-6 md:px-12 py-6 flex-shrink-0 border-b border-line/60">
              <div className="flex flex-col gap-2">
                <h2
                  className="font-display font-normal text-ink leading-none text-pretty"
                  style={{ fontSize: "24px" }}
                >
                  your{" "}
                  <span className="text-primary">mithai</span>
                </h2>
                <SaffronRule className="!mx-0" />
              </div>

              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="w-9 h-9 flex items-center justify-center text-muted hover:text-ink transition-colors duration-brand ease-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-brand"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* ══ BODY (two-col desktop / stacked mobile) ═══════════════════ */}
            <div className="flex flex-col md:flex-row flex-1 min-h-0">

              {/* ── Left: line items ──────────────────────────────────────── */}
              <div className="flex-1 overflow-y-auto px-6 md:px-12 py-8 min-h-0">
                {hasItems ? (
                  <ul className="flex flex-col" style={{ gap: "0px" }}>
                    {items.map((item, i) => (
                      <li
                        key={item.product.id}
                        className="flex gap-4 py-6"
                        style={{
                          borderBottom:
                            i < items.length - 1
                              ? "1px solid var(--color-line, #3C2410)"
                              : "none",
                        }}
                      >
                        {/* Square thumbnail */}
                        <div
                          className="flex-shrink-0 rounded-brand overflow-hidden bg-surface"
                          style={{ width: "72px", height: "72px" }}
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex flex-col flex-1 gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className="font-display font-normal text-ink leading-tight text-pretty"
                              style={{ fontSize: "17px" }}
                            >
                              {item.product.name}
                            </p>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              aria-label={`Remove ${item.product.name}`}
                              className="flex-shrink-0 text-muted hover:text-primary transition-colors duration-brand ease-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-brand p-0.5"
                            >
                              <Trash2 size={14} strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <QtyControl
                              productId={item.product.id}
                              qty={item.qty}
                              setQty={setQty}
                              removeItem={removeItem}
                            />
                            <span className="font-body font-medium text-ink text-sm tabular-nums">
                              {formatINR(item.product.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState />
                )}
              </div>

              {/* ── Right: order summary ──────────────────────────────────── */}
              {hasItems && (
                <div
                  className="flex-shrink-0 flex flex-col justify-end md:justify-start md:border-l border-t border-line/60 md:border-t-0 px-6 md:px-10 py-8 bg-surface"
                  style={{ width: "100%", maxWidth: "100%" }}
                  // On md: force a column width
                >
                  <div className="flex flex-col gap-6 md:min-w-[260px] md:w-[300px]">

                    {/* Batch note */}
                    <p className="font-body text-muted leading-relaxed text-pretty" style={{ fontSize: "13px" }}>
                      Fresh today. Arrives within 4 hours of placing your order.
                    </p>

                    {/* Total */}
                    <div className="flex flex-col gap-3">
                      <div className="flex items-baseline justify-between">
                        <span className="font-body text-muted" style={{ fontSize: "13px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          {items.reduce((s, i) => s + i.qty, 0)}{" "}
                          {items.reduce((s, i) => s + i.qty, 0) === 1 ? "piece" : "pieces"}
                        </span>
                        <span
                          className="font-display font-normal text-ink"
                          style={{ fontSize: "28px" }}
                        >
                          {formatINR(total)}
                        </span>
                      </div>
                      <div className="h-px bg-line/60 w-full" aria-hidden="true" />
                    </div>

                    {/* Microbrand rule before CTA */}
                    <SaffronRule />

                    {/* Checkout CTA */}
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="block w-full text-center font-body font-medium text-primary-ink bg-primary py-4 rounded-brand transition-opacity duration-brand ease-brand hover:opacity-90 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      style={{ fontSize: "15px", letterSpacing: "0.02em" }}
                    >
                      Place your order
                    </Link>

                    {/* Continue browsing */}
                    <button
                      onClick={closeCart}
                      className="font-body text-muted text-center transition-colors duration-brand ease-brand hover:text-ink focus-visible:outline-none focus-visible:underline underline-offset-4"
                      style={{ fontSize: "13px" }}
                    >
                      Back to the counter
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}