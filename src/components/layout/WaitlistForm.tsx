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
          // Already on waitlist — still show success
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
    <section className="bg-ink py-20 md:py-24 px-5 md:px-12 text-center" id="waitlist">
      <div className="max-w-[560px] mx-auto">
        <div className="text-[11px] font-semibold tracking-[1.8px] uppercase text-amber mb-5">
          Early Access
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
          Be first to know when CardzIQ launches.
        </h2>
        <p className="text-[15px] font-light text-white/55 mb-10 leading-relaxed">
          Join 200+ people already on the waitlist. Free tier available at launch — no credit card required.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-[420px] mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              disabled={loading}
              className="flex-1 py-3.5 px-4 border-[1.5px] border-white/12 rounded-lg bg-white/5 text-white font-sans text-sm placeholder:text-white/30 focus:outline-none focus:border-amber transition-colors"
              aria-label="Email address for waitlist"
            />
            <button
              type="submit"
              disabled={loading}
              className="py-3.5 px-5 bg-amber text-white border-none rounded-lg font-sans text-sm font-medium cursor-pointer whitespace-nowrap hover:bg-amber-hover hover:-translate-y-px transition-all disabled:opacity-70"
            >
              {loading ? "Joining..." : "Join Waitlist →"}
            </button>
          </form>
        ) : (
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 py-3.5 px-6 bg-green/20 text-green-light rounded-lg text-sm font-medium mb-3">
              ✓ You&apos;re on the list
            </div>
            <p className="text-sm text-white/40">
              We&apos;ll email {email} when CardzIQ launches.
            </p>
          </div>
        )}

        <div className="text-xs text-white/30 mt-4">
          {submitted ? "" : "No spam. Unsubscribe anytime."}
        </div>
      </div>
    </section>
  );
}
