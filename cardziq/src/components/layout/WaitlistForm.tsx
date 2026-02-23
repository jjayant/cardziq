"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json();
        if (res.status === 409) {
          setSubmitted(true);
          return;
        }
        throw new Error(data.error || "Signup failed");
      }
      setSubmitted(true);
    } catch (err) {
      console.error("Waitlist error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-surface border-t border-border py-20 px-6" id="waitlist">
      <div className="max-w-[580px] mx-auto text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-brand mb-3">Early Access</p>
        <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3 tracking-tight">
          Get the 2025 Devaluation Cheat Sheet — free.
        </h2>
        <p className="text-lg text-ink-muted mb-4">
          Join the waitlist and we&apos;ll instantly send you our breakdown of every major credit card devaluation this year — what changed, how much you lost, and what to switch to.
        </p>

        {/* Social proof ticker */}
        <div className="flex items-center justify-center gap-4 mb-8 text-sm text-ink-muted">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            200+ people on the waitlist
          </span>
          <span>·</span>
          <span>1,400+ cards compared this month</span>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              disabled={loading}
              className="flex-1 py-3.5 px-4 border border-border rounded-lg bg-white text-base text-ink placeholder:text-ink-light focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all"
              aria-label="Email address for waitlist"
            />
            <button
              type="submit"
              disabled={loading}
              className="py-3.5 px-6 bg-brand text-white border-none rounded-lg text-base font-semibold cursor-pointer whitespace-nowrap hover:bg-brand-hover transition-colors disabled:opacity-60"
            >
              {loading ? "Joining..." : "Get Free Cheat Sheet →"}
            </button>
          </form>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 py-3 px-6 bg-brand-light text-brand rounded-lg text-base font-medium mb-2">
              ✓ You&apos;re on the list
            </div>
            <p className="text-sm text-ink-muted">
              Check {email} for your 2025 Devaluation Cheat Sheet. We&apos;ll email you when CardzIQ fully launches.
            </p>
          </div>
        )}

        <p className="text-xs text-ink-light mt-4">
          {submitted ? "" : "No spam. Unsubscribe anytime."}
        </p>
      </div>
    </section>
  );
}
