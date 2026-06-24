"use client";

import Link from "next/link";

const NAV_LINKS = [
  { label: "Menu", href: "/#the-counter" },
  { label: "Gift Boxes", href: "/#gift-the-occasion" },
  { label: "About", href: "/#made-this-morning" },
  { label: "Shop", href: "/shop" },
];

export default function Footer() {
  return (
    <footer className="bg-base">
      {/* ─── rule ─── */}
      <div className="border-t border-line" />

      {/* ─── three-column body ─── */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

        {/* ── Left: wordmark + tagline ── */}
        <div className="flex flex-col gap-4">
          <span className="font-display font-normal text-ink text-2xl tracking-tight leading-none">
            Mithaas
          </span>

          {/* microbrand rule */}
          <span className="block h-px bg-primary" style={{ width: "32px" }} aria-hidden="true" />

          <p className="font-body text-muted text-sm leading-relaxed">
            Fresh from the kadhai.<br />
            At your door by noon.
          </p>

          <p className="font-body text-sm leading-relaxed" style={{}}>
            <span className="text-muted/70">
              Made by 6 am, every morning —
              no batch waits overnight.
            </span>
          </p>
        </div>

        {/* ── Centre: nav links ── */}
        <div className="flex flex-col gap-3 md:items-center">
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-muted text-sm hover:text-ink transition-colors duration-brand ease-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline focus-visible:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Right: WhatsApp order line ── */}
        <div className="flex flex-col gap-4 md:items-end md:text-right">
          <p className="font-body text-muted text-sm uppercase tracking-widest" style={{ fontSize: "11px" }}>
            Order via WhatsApp
          </p>

          {/* microbrand rule */}
          <span className="block h-px bg-primary md:ml-auto" style={{ width: "32px" }} aria-hidden="true" />

          <a
            href="https://wa.me/919999999999"
            className="font-body text-ink text-base hover:text-primary transition-colors duration-brand ease-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:text-primary"
            aria-label="Place an order on WhatsApp"
          >
            +91 99999 99999
          </a>

          <p className="font-body text-muted/70 text-sm leading-relaxed">
            Custom gift boxes and bulk orders —
            <br />
            WhatsApp us 48 hrs ahead.
          </p>
        </div>
      </div>

      {/* ─── sign-off strip ─── */}
      <div className="border-t border-line/50">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="font-body text-muted/60" style={{ fontSize: "13px" }}>
            © {new Date().getFullYear()} Mithaas. Daily batches, honest ingredients.
          </p>
          <p className="font-body text-muted/60" style={{ fontSize: "13px" }}>
            Same-day delivery closes at 9 am. City limits only.
          </p>
        </div>
      </div>
    </footer>
  );
}