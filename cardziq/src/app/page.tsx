import Navbar from "@/components/layout/Navbar";
import Simulator from "@/components/simulator/Simulator";
import WaitlistForm from "@/components/layout/WaitlistForm";
import DevalBanner from "@/components/cards/DevalBanner";
import CardListing from "@/components/cards/CardListing";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero — vertically centered text + sticky simulator */}
      <section className="bg-white py-20 md:py-24 px-6">
        <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: centered text */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.1] mb-6">
              Know exactly which card earns you the most.
            </h1>
            <p className="text-xl text-ink-muted leading-relaxed mb-10 max-w-[520px]">
              Tell us how you spend. We compare 32+ Indian credit cards and show you what you&apos;re actually
              earning — versus what you could be.
            </p>

            <div className="flex gap-10 md:gap-14 py-7 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-ink">32+</div>
                <div className="text-base text-ink-muted">Cards tracked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-ink">₹10,000 Cr</div>
                <div className="text-base text-ink-muted">Points expire yearly</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-ink">70%</div>
                <div className="text-base text-ink-muted">Users underoptimised</div>
              </div>
            </div>
          </div>

          {/* Right: sticky simulator — stays visible while scrolling through results */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <Simulator />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface border-y border-border py-20 px-6" id="how">
        <div className="max-w-content mx-auto">
          <p className="text-sm font-semibold tracking-widest uppercase text-brand mb-3">How it works</p>
          <h2 className="text-4xl font-bold text-ink tracking-tight mb-12">
            Find your best card in under 60 seconds.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white border border-border rounded-xl p-7">
              <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1B6B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                  <path d="M6 8h.01M10 8h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3">Enter your spending</h3>
              <p className="text-base text-ink-muted leading-relaxed">Tell us roughly what you spend monthly across 8 India-specific categories — from Swiggy orders to rent and education fees.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-border rounded-xl p-7">
              <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1B6B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3">We run the numbers</h3>
              <p className="text-base text-ink-muted leading-relaxed">Our engine calculates annual rewards across 32+ cards accounting for caps, category exclusions, milestone bonuses, and annual fee offsets.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-border rounded-xl p-7">
              <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1B6B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3">Get your optimal combo</h3>
              <p className="text-base text-ink-muted leading-relaxed">See your top cards ranked by net annual reward — with a full per-category breakdown showing exactly where each rupee of cashback comes from.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Devaluation Banner */}
      <DevalBanner />

      {/* Card Database */}
      <section className="bg-surface border-y border-border py-20 px-6" id="cards">
        <div className="max-w-content mx-auto">
          <h2 className="text-4xl font-bold text-ink tracking-tight mb-3">
            Every card that matters, ranked by your life.
          </h2>
          <p className="text-lg text-ink-muted mb-10">
            7 cards with detailed reviews · Click any tab to explore details, rewards, and pros &amp; cons.
          </p>

          <CardListing />
        </div>
      </section>

      {/* Waitlist */}
      <WaitlistForm />

      {/* Footer */}
      <footer className="bg-white border-t border-border py-10 px-6">
        <div className="max-w-content mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-5">
            <div className="text-xl font-bold text-ink">CardzIQ</div>
            <div className="text-sm text-ink-light">
              Data verified against official bank T&amp;Cs · Last updated: Feb 2026
            </div>
            <div className="text-base text-ink-light">© 2026 CardzIQ. Built for India.</div>
          </div>
          <p className="text-sm text-ink-light text-center leading-relaxed max-w-[640px] mx-auto">
            <strong>Disclosure:</strong> CardzIQ may earn a commission when you apply for a credit card through links on this site.
            This does not affect our rankings or recommendations, which are based entirely on calculated reward values.
            All card information is verified periodically but may change without notice — please confirm details on the issuer&apos;s website before applying.
          </p>
        </div>
      </footer>
    </>
  );
}
