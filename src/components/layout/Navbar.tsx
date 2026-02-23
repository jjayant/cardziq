"use client";

import { useState, useRef, useEffect } from "react";

const MEGA_MENU = {
  columns: [
    {
      title: "By Reward Type",
      links: [
        { label: "Best Cashback Cards", href: "/best/cashback-cards" },
        { label: "Best Rewards Points", href: "/best/rewards-points-cards" },
        { label: "Best Travel Miles", href: "/#cards" },
        { label: "Best UPI Cards", href: "/best/upi-payments" },
        { label: "Best Fuel Cards", href: "/best/fuel" },
        { label: "Best Food Delivery", href: "/best/food-delivery" },
        { label: "Best for Groceries", href: "/best/groceries" },
      ],
    },
    {
      title: "Card Type",
      links: [
        { label: "Lifetime Free", href: "/#cards" },
        { label: "Entry Level", href: "/#cards" },
        { label: "Premium", href: "/#cards" },
        { label: "Super Premium", href: "/#cards" },
        { label: "No Annual Fee", href: "/#cards" },
        { label: "Student Cards", href: "/#cards" },
        { label: "Business Cards", href: "/#cards" },
      ],
    },
    {
      title: "Banks",
      links: [
        { label: "HDFC Bank", href: "/#cards" },
        { label: "SBI Card", href: "/#cards" },
        { label: "ICICI Bank", href: "/#cards" },
        { label: "Axis Bank", href: "/#cards" },
        { label: "IDFC First Bank", href: "/#cards" },
        { label: "American Express", href: "/#cards" },
        { label: "Kotak Mahindra", href: "/#cards" },
        { label: "OneCard", href: "/#cards" },
        { label: "HSBC India", href: "/#cards" },
        { label: "AU Small Finance", href: "/#cards" },
      ],
    },
    {
      title: "Tools & Guides",
      links: [
        { label: "Spend Calculator", href: "#calculator", highlight: true },
        { label: "Devaluation Tracker", href: "/#devaluations" },
        { label: "Compare Cards", href: "/#cards" },
        { label: "Credit Card Basics", href: "/#how" },
        { label: "How Rewards Work", href: "/#how" },
        { label: "2025 Devaluation Report", href: "#waitlist" },
      ],
    },
  ],
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close mega menu when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        megaRef.current &&
        !megaRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-xl font-bold text-ink no-underline tracking-tight">
            CardzIQ
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {/* Credit Cards Mega Menu Trigger */}
            <button
              ref={triggerRef}
              onClick={() => setMegaOpen(!megaOpen)}
              onMouseEnter={() => setMegaOpen(true)}
              className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                megaOpen ? "text-brand bg-brand-light" : "text-ink-muted hover:text-ink hover:bg-surface"
              }`}
            >
              Credit Cards
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <a href="#calculator" className="text-sm font-medium text-ink-muted px-4 py-2 rounded-lg no-underline hover:text-ink hover:bg-surface transition-colors">
              Calculator
            </a>
            <a href="#how" className="text-sm font-medium text-ink-muted px-4 py-2 rounded-lg no-underline hover:text-ink hover:bg-surface transition-colors">
              How It Works
            </a>
            <a
              href="#waitlist"
              className="text-sm font-semibold text-white bg-brand ml-3 px-5 py-2.5 rounded-lg no-underline hover:bg-brand-hover transition-colors"
            >
              Join Waitlist
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-ink cursor-pointer"
            onClick={() => { setMobileOpen(!mobileOpen); setMegaOpen(false); }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></>
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        {megaOpen && (
          <div
            ref={megaRef}
            onMouseLeave={() => setMegaOpen(false)}
            className="absolute top-16 left-0 right-0 bg-white border-b border-border shadow-lg z-40"
          >
            <div className="max-w-content mx-auto px-6 py-8">
              <div className="grid grid-cols-4 gap-10">
                {MEGA_MENU.columns.map((col) => (
                  <div key={col.title}>
                    <h4 className="text-xs font-semibold text-ink-muted uppercase tracking-widest mb-4">{col.title}</h4>
                    <div className="space-y-0.5">
                      {col.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          onClick={() => setMegaOpen(false)}
                          className={`block py-1.5 text-sm no-underline transition-colors ${
                            link.highlight
                              ? "text-brand font-semibold hover:text-brand-hover"
                              : "text-ink-body hover:text-brand"
                          }`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom bar */}
              <div className="mt-8 pt-5 border-t border-border flex items-center justify-between">
                <p className="text-sm text-ink-muted">
                  Compare <strong className="text-ink">32+ Indian credit cards</strong> based on your actual spending.
                </p>
                <a href="#calculator" onClick={() => setMegaOpen(false)}
                  className="text-sm font-semibold text-white bg-brand px-5 py-2.5 rounded-lg no-underline hover:bg-brand-hover transition-colors">
                  Try the Calculator →
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Full-screen Menu */}
      {mobileOpen && (
        <div className="fixed top-16 inset-x-0 bottom-0 bg-white z-40 border-t border-border md:hidden overflow-y-auto">
          <div className="p-6">
            {/* Credit Cards Accordion */}
            <button
              onClick={() => setMobileSection(mobileSection === "cards" ? null : "cards")}
              className="w-full flex items-center justify-between py-3.5 text-base font-semibold text-ink border-b border-border cursor-pointer"
            >
              Credit Cards
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                className={`transition-transform ${mobileSection === "cards" ? "rotate-180" : ""}`}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {mobileSection === "cards" && (
              <div className="py-3 space-y-5">
                {MEGA_MENU.columns.map((col) => (
                  <div key={col.title}>
                    <h5 className="text-xs font-semibold text-ink-muted uppercase tracking-widest mb-2">{col.title}</h5>
                    <div className="space-y-0.5">
                      {col.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block py-1.5 text-sm no-underline ${
                            link.highlight ? "text-brand font-semibold" : "text-ink-body"
                          }`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <a href="#calculator" onClick={() => setMobileOpen(false)} className="block py-3.5 text-base font-medium text-ink no-underline border-b border-border">Calculator</a>
            <a href="#how" onClick={() => setMobileOpen(false)} className="block py-3.5 text-base font-medium text-ink no-underline border-b border-border">How It Works</a>
            <a href="#waitlist" onClick={() => setMobileOpen(false)} className="block py-3.5 text-base font-medium text-ink no-underline border-b border-border">Early Access</a>

            <a href="#waitlist" onClick={() => setMobileOpen(false)} className="block mt-5 py-3.5 text-base font-semibold text-white bg-brand text-center rounded-lg no-underline">
              Join Waitlist →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
