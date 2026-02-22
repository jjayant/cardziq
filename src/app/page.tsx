import Navbar from "@/components/layout/Navbar";
import Simulator from "@/components/simulator/Simulator";
import WaitlistForm from "@/components/layout/WaitlistForm";
import DevalBanner from "@/components/cards/DevalBanner";
import CardListing from "@/components/cards/CardListing";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-white py-16 md:py-20 px-6">
        <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="pt-4">
            <h1 className="text-4xl md:text-5xl font-bold text-ink tracking-tight leading-tight mb-5">
              Know exactly which card earns you the most.
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed mb-8 max-w-[480px]">
              Tell us how you spend. We compare 32+ Indian credit cards and show you what you&apos;re actually
              earning — versus what you could be.
            </p>

            <div className="flex gap-8 md:gap-12 py-6 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-ink">32+</div>
                <div className="text-sm text-ink-muted">Cards tracked</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ink">₹10,000 Cr</div>
                <div className="text-sm text-ink-muted">Points expire yearly</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ink">70%</div>
                <div className="text-sm text-ink-muted">Users underoptimised</div>
              </div>
            </div>
          </div>

          <Simulator />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface border-y border-border py-16 px-6" id="how">
        <div className="max-w-content mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-brand mb-2">How it works</p>
          <h2 className="text-3xl font-bold text-ink tracking-tight mb-10">
            Three steps to stop leaving money on the table.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Enter your spending",
                desc: "Tell us roughly what you spend monthly across 6 India-specific categories — from Swiggy orders to UPI scan & pay at your local kirana.",
              },
              {
                num: "02",
                title: "We run the numbers",
                desc: "Our engine calculates annual rewards across 32+ cards accounting for caps, category exclusions, milestone bonuses, and annual fee offsets.",
              },
              {
                num: "03",
                title: "Get your optimal combo",
                desc: "See your top cards ranked by net annual reward — with a full per-category breakdown showing exactly where each rupee of cashback comes from.",
              },
            ].map((step) => (
              <div key={step.num} className="bg-white border border-border rounded-xl p-6">
                <div className="text-3xl font-bold text-brand/30 mb-3">{step.num}</div>
                <h3 className="text-lg font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-base text-ink-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Devaluation Banner */}
      <DevalBanner />

      {/* Card Database — FinlyWealth Style */}
      <section className="bg-surface border-y border-border py-16 px-6" id="cards">
        <div className="max-w-content mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-brand mb-2">Cards in our database</p>
          <h2 className="text-3xl font-bold text-ink tracking-tight mb-2">
            Every card that matters, ranked by your life.
          </h2>
          <p className="text-base text-ink-muted mb-8">
            7 cards with detailed reviews · Click any tab to explore details, rewards, and pros &amp; cons.
          </p>

          <CardListing />
        </div>
      </section>

      {/* Waitlist */}
      <WaitlistForm />

      {/* Footer */}
      <footer className="bg-white border-t border-border py-8 px-6">
        <div className="max-w-content mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-4">
            <div className="text-lg font-bold text-ink">CardzIQ</div>
            <div className="text-sm text-ink-light">© 2026 CardzIQ. Built for India.</div>
          </div>
          <p className="text-xs text-ink-light text-center leading-relaxed max-w-[640px] mx-auto">
            <strong>Disclosure:</strong> CardzIQ may earn a commission when you apply for a credit card through links on this site.
            This does not affect our rankings or recommendations, which are based entirely on calculated reward values.
            All card information is verified periodically but may change without notice — please confirm details on the issuer&apos;s website before applying.
          </p>
        </div>
      </footer>
    </>
  );
}
