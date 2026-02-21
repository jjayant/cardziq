"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-xl font-bold text-ink no-underline tracking-tight">
            CardzIQ
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how" className="text-sm font-medium text-ink-muted no-underline hover:text-ink transition-colors">
              How it works
            </a>
            <a href="#cards" className="text-sm font-medium text-ink-muted no-underline hover:text-ink transition-colors">
              Cards
            </a>
            <a href="#waitlist" className="text-sm font-medium text-ink-muted no-underline hover:text-ink transition-colors">
              Early Access
            </a>
            <a
              href="#waitlist"
              className="text-sm font-semibold text-white bg-brand px-5 py-2.5 rounded-lg no-underline hover:bg-brand-hover transition-colors"
            >
              Join Waitlist
            </a>
          </div>

          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setMobileOpen(!mobileOpen)}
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
      </nav>

      {mobileOpen && (
        <div className="fixed top-16 inset-x-0 bottom-0 bg-white z-40 border-t border-border md:hidden">
          <div className="p-6 space-y-1">
            <a href="#how" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-medium text-ink no-underline border-b border-border">How it works</a>
            <a href="#cards" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-medium text-ink no-underline border-b border-border">Cards</a>
            <a href="#waitlist" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-medium text-ink no-underline border-b border-border">Early Access</a>
            <a href="#waitlist" onClick={() => setMobileOpen(false)} className="block mt-4 py-3 text-base font-semibold text-white bg-brand text-center rounded-lg no-underline">
              Join Waitlist →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
