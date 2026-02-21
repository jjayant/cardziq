"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-12 h-16 bg-white/95 backdrop-blur-xl border-b border-rule"
        role="navigation"
        aria-label="Main navigation"
      >
        <a href="#" className="font-serif font-bold text-xl text-ink no-underline tracking-tight">
          Cardz<span className="text-amber">IQ</span>
        </a>

        <ul className="hidden md:flex gap-9 list-none" role="menubar">
          <li role="none">
            <a href="#how" role="menuitem" className="text-[13px] text-ink-3 no-underline hover:text-ink transition-colors tracking-wide">
              How it works
            </a>
          </li>
          <li role="none">
            <a href="#cards" role="menuitem" className="text-[13px] text-ink-3 no-underline hover:text-ink transition-colors tracking-wide">
              Cards
            </a>
          </li>
          <li role="none">
            <a href="#waitlist" role="menuitem" className="text-[13px] text-ink-3 no-underline hover:text-ink transition-colors tracking-wide">
              Early Access
            </a>
          </li>
        </ul>

        <button
          className="hidden md:block text-[13px] font-medium text-white bg-ink border-none py-2 px-5 rounded-md cursor-pointer hover:bg-amber hover:-translate-y-px transition-all"
          onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
        >
          Join Waitlist
        </button>

        {/* Hamburger - mobile only */}
        <button
          className="md:hidden bg-transparent border-none cursor-pointer p-1 text-ink"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed top-16 inset-x-0 bottom-0 bg-white/[0.98] backdrop-blur-xl z-40 p-8 flex flex-col md:hidden animate-fade-up">
          <a href="#how" onClick={() => setMobileOpen(false)} className="text-lg font-medium text-ink no-underline py-4 border-b border-rule block">
            How it works
          </a>
          <a href="#cards" onClick={() => setMobileOpen(false)} className="text-lg font-medium text-ink no-underline py-4 border-b border-rule block">
            Cards
          </a>
          <a href="#waitlist" onClick={() => setMobileOpen(false)} className="text-lg font-medium text-ink no-underline py-4 border-b border-rule block">
            Early Access
          </a>
          <a
            href="#waitlist"
            onClick={() => setMobileOpen(false)}
            className="mt-6 py-4 bg-ink text-white text-center rounded-lg font-semibold text-[15px] no-underline block"
          >
            Join Waitlist →
          </a>
        </div>
      )}
    </>
  );
}
