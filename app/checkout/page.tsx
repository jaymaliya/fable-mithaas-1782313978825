"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../components/cart-context";
import { formatINR } from "../../lib/products";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";

function SaffronRule() {
  return (
    <span
      className="block h-px bg-primary mx-auto"
      style={{ width: 32 }}
      aria-hidden="true"
    />
  );
}

export default function CheckoutPage() {
  const { items, total, clear } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const [confirmed, setConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");

  const phoneDigits = phone.replace(/\D/g, "");
  const isValid =
    name.trim().length > 0 &&
    address.trim().length > 0 &&
    phoneDigits.length >= 10 &&
    pincode.trim().length === 6 &&
    /^\d{6}$/.test(pincode.trim());

  function handleOrder() {
    if (!isValid) return;
    const id = "MTH" + Date.now().toString().slice(-8);
    setOrderId(id);
    setConfirmed(true);
    clear();
  }

  const inputBase =
    "w-full bg-surface text-ink font-body text-base rounded-brand border border-line focus:border-primary focus:outline-none px-4 py-3 placeholder:text-muted/60 transition-colors duration-200";
  const labelBase =
    "block font-body text-muted text-xs uppercase tracking-widest mb-2";

  // ── Empty cart state ──────────────────────────────────────────────
  if (!confirmed && items.length === 0) {
    return (
      <main className="min-h-screen bg-base flex flex-col items-center justify-center px-6 py-32">
        <div className="text-center max-w-sm">
          <h1 className="font-display font-normal text-ink text-3xl text-balance mb-3">
            Nothing in the{" "}
            <span className="text-primary">bag</span> yet
          </h1>
          <SaffronRule />
          <p className="font-body text-muted mt-6 mb-10 leading-relaxed">
            The counter is full. Pick something fresh — everything here was made
            this morning.
          </p>
          <Link
            href="/shop"
            className="inline-block font-body text-sm text-ink border-b border-primary pb-px hover:text-primary transition-colors duration-200"
          >
            Back to the counter
          </Link>
        </div>
      </main>
    );
  }

  // ── Confirmation state ────────────────────────────────────────────
  if (confirmed) {
    return (
      <main className="min-h-screen bg-base flex flex-col items-center justify-center px-6 py-32">
        <motion.div
          className="text-center max-w-md w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center justify-center mb-8">
            <span className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
              <Check size={24} className="text-primary" strokeWidth={2} />
            </span>
          </div>

          <h1 className="font-display font-normal text-ink text-4xl text-balance mb-2">
            Order{" "}
            <span className="text-primary">confirmed.</span>
          </h1>
          <SaffronRule />

          <p className="font-body text-ink/70 text-base mt-7 mb-2 leading-relaxed">
            Your mithai is being packed. Expect it at your door within three to
            four hours of the batch closing.
          </p>
          <p className="font-body text-muted text-sm mb-8">
            Payment collected on delivery — UPI or cash, your choice.
          </p>

          <div className="bg-surface border border-line rounded-brand px-6 py-5 mb-10 text-left">
            <p className="font-body text-muted text-xs uppercase tracking-widest mb-1">
              Order reference
            </p>
            <p className="font-display font-normal text-primary text-xl tracking-wide">
              {orderId}
            </p>
            <p className="font-body text-ink/60 text-xs mt-1">
              Save this — our team will quote it when they call to confirm.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-block font-body text-sm text-ink border-b border-primary pb-px hover:text-primary transition-colors duration-200"
          >
            Back to the counter
          </Link>
        </motion.div>
      </main>
    );
  }

  // ── Main checkout ─────────────────────────────────────────────────
  return (
    <main className="min-h-screen bg-base pt-24 pb-32">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* ── Back link ── */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 font-body text-muted text-sm hover:text-ink transition-colors duration-200 mb-14 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
          back to counter
        </Link>

        {/* ── Page heading ── */}
        <div className="mb-14">
          <h1 className="font-display font-normal text-ink text-balance"
            style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1 }}
          >
            Ready to{" "}
            <span className="text-primary">send it off.</span>
          </h1>
          <div className="mt-4">
            <SaffronRule />
          </div>
          <p className="font-body text-muted text-base mt-5 leading-relaxed max-w-sm">
            Give us where to bring it. Payment — UPI or cash — is collected when
            your order is confirmed.
          </p>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── LEFT: Delivery form ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="font-display font-normal text-ink text-xl mb-8 text-balance">
              Delivery{" "}
              <span className="text-primary">details</span>
            </h2>

            <div className="flex flex-col gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className={labelBase}>
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="As on the doorbell"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={inputBase}
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className={labelBase}>
                  Mobile number
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="10-digit number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className={inputBase}
                />
                {phone.length > 0 && phoneDigits.length < 10 && (
                  <p className="font-body text-xs text-primary/80 mt-1.5">
                    At least 10 digits needed.
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className={labelBase}>
                  Delivery address
                </label>
                <textarea
                  id="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="House / flat, street, area"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className={inputBase + " resize-none"}
                />
              </div>

              {/* Pincode */}
              <div>
                <label htmlFor="pincode" className={labelBase}>
                  Pincode
                </label>
                <input
                  id="pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  placeholder="6-digit pincode"
                  value={pincode}
                  onChange={e => setPincode(e.target.value.replace(/\D/g, ""))}
                  className={inputBase}
                />
                {pincode.length > 0 && pincode.length < 6 && (
                  <p className="font-body text-xs text-primary/80 mt-1.5">
                    Pincode must be exactly 6 digits.
                  </p>
                )}
              </div>
            </div>

            {/* Payment note */}
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-body text-muted text-sm leading-relaxed">
                We collect payment on confirmation — UPI transfer or cash at
                door. No card details needed here.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col items-start gap-3">
              <SaffronRule />
              <button
                onClick={handleOrder}
                disabled={!isValid}
                className="mt-2 w-full bg-primary text-primary-ink font-body font-medium text-base rounded-brand px-8 py-4 transition-all duration-200 hover:bg-primary/90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed shadow-brand"
                aria-label={`Place order for ${formatINR(total)}`}
              >
                Place order — {formatINR(total)}
              </button>
            </div>
          </motion.div>

          {/* ── RIGHT: Order summary ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.12 }}
          >
            <h2 className="font-display font-normal text-ink text-xl mb-8 text-balance">
              Your{" "}
              <span className="text-primary">mithai</span>
            </h2>

            <div className="bg-surface rounded-brand overflow-hidden">
              {/* Line items */}
              <ul className="divide-y divide-line">
                {items.map(item => (
                  <li
                    key={item.product.id}
                    className="flex items-center gap-4 px-5 py-4"
                  >
                    {/* Thumbnail */}
                    <div
                      className="rounded-brand overflow-hidden flex-shrink-0"
                      style={{ width: 56, height: 56 }}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Name + qty */}
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-normal text-ink text-base leading-tight text-pretty">
                        {item.product.name}
                      </p>
                      <p className="font-body text-muted text-xs mt-0.5">
                        qty {item.qty}
                      </p>
                    </div>

                    {/* Line total */}
                    <p className="font-body font-medium text-ink text-sm flex-shrink-0">
                      {formatINR(item.product.price * item.qty)}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Total row */}
              <div className="border-t border-line px-5 py-5 flex items-baseline justify-between">
                <p className="font-body text-muted text-xs uppercase tracking-widest">
                  Total
                </p>
                <p className="font-display font-normal text-ink text-2xl">
                  {formatINR(total)}
                </p>
              </div>

              {/* Freshness note */}
              <div className="border-t border-line/60 bg-base/40 px-5 py-4">
                <p className="font-body text-muted text-xs leading-relaxed">
                  Made this morning. Stays fresh 3 days on the counter,
                  7 days refrigerated — ingredient list inside every box.
                </p>
              </div>
            </div>

            {/* Stats strip — no symmetrical grid; left-aligned staggered */}
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div
                  className="mt-1.5 h-px bg-primary flex-shrink-0"
                  style={{ width: 24 }}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display font-normal text-primary text-lg leading-none">
                    Made by 6 am
                  </p>
                  <p className="font-body text-muted text-xs mt-1">
                    Every batch, every day
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="mt-1.5 h-px bg-primary flex-shrink-0"
                  style={{ width: 24 }}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display font-normal text-primary text-lg leading-none">
                    Ships in 4 hrs
                  </p>
                  <p className="font-body text-muted text-xs mt-1">
                    Same-day delivery in city
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}