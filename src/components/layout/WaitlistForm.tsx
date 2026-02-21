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
      <div className="max-w-[540px] mx-auto text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-brand mb-3">Early Access</p>
        <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3 tracking-tight">
          Be first to know when CardzIQ launches.
        </h2>
        <p className="text-base text-ink-muted mb-8">
          Join 200+ people already on the waitlist. Free tier at launch — no credit card required.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-[440px] mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              disabled={loading}
              className="flex-1 py-3 px-4 border border-border rounded-lg bg-white text-base text-ink placeholder:text-ink-light focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all"
              aria-label="Email address for waitlist"
            />
            <button
              type="submit"
              disabled={loading}
              className="py-3 px-6 bg-brand text-white border-none rounded-lg text-base font-semibold cursor-pointer whitespace-nowrap hover:bg-brand-hover transition-colors disabled:opacity-60"
            >
              {loading ? "Joining..." : "Join Waitlist →"}
            </button>
          </form>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 py-3 px-6 bg-brand-light text-brand rounded-lg text-base font-medium mb-2">
              ✓ You&apos;re on the list
            </div>
            <p className="text-sm text-ink-muted">
              We&apos;ll email {email} when CardzIQ launches.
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
