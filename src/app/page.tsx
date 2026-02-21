import Navbar from "@/components/layout/Navbar";
import Simulator from "@/components/simulator/Simulator";
import WaitlistForm from "@/components/layout/WaitlistForm";
import DevalBanner from "@/components/cards/DevalBanner";

//export const dynamic = "force-dynamic";

const FEATURED_CARDS = [
  { bank: "HDFC Bank", name: "Infinia Metal", rate: "3.3%", category: "All spends", slug: "hdfc-infinia-metal", color: "from-gray-800 to-gray-900", image: "/cards/hdfc-infinia-metal.png" },
  { bank: "SBI Card", name: "Cashback", rate: "5%", category: "Online", slug: "sbi-cashback", color: "from-blue-700 to-blue-900", image: "/cards/sbi-cashback.png" },
  { bank: "Axis Bank", name: "Atlas Credit Card", rate: "2%", category: "EDGE Miles", slug: "axis-atlas", color: "from-purple-700 to-purple-900", image: "/cards/axis-atlas.png" },
  { bank: "HSBC India", name: "Live+ Credit Card", rate: "10%", category: "Food & Grocery", slug: "hsbc-live-plus", color: "from-red-600 to-red-800", image: "/cards/hsbc-live-plus.png" },
  { bank: "HDFC Bank", name: "Swiggy HDFC Card", rate: "10%", category: "Swiggy", slug: "hdfc-swiggy", color: "from-orange-500 to-orange-700", image: "/cards/hdfc-swiggy.png" },
  { bank: "Axis Bank", name: "Airtel Axis Card", rate: "25%", category: "Airtel bills", slug: "axis-airtel", color: "from-red-500 to-red-700", image: "/cards/axis-airtel.png" },
  { bank: "Yes Bank", name: "Kiwi Credit Card", rate: "2%", category: "UPI", slug: "yes-kiwi", color: "from-green-600 to-green-800", image: "/cards/yes-kiwi.png" },
  { bank: "ICICI Bank", name: "Amazon Pay Card", rate: "5%", category: "Amazon (Prime)", slug: "icici-amazon-pay", color: "from-gray-700 to-gray-900", image: "/cards/icici-amazon-pay.png" },
];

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

      {/* Card Database */}
      <section className="bg-white py-16 px-6" id="cards">
        <div className="max-w-content mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-brand mb-2">Cards in our database</p>
          <h2 className="text-3xl font-bold text-ink tracking-tight mb-8">
            Every card that matters, ranked by your life.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_CARDS.map((card) => (
              <a
                key={card.slug}
                href={`/cards/${card.slug}`}
                className="block border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow no-underline group"
              >
                <div className={`h-36 bg-gradient-to-br ${card.color} relative flex items-center justify-center p-4`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={`${card.bank} ${card.name}`}
                    className="h-24 w-auto object-contain drop-shadow-lg"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide">{card.bank}</p>
                  <p className="text-base font-semibold text-ink mt-0.5 group-hover:text-brand transition-colors">{card.name}</p>
                  <p className="text-xl font-bold text-brand mt-2">{card.rate}</p>
                  <p className="text-sm text-ink-muted">{card.category}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <WaitlistForm />

      {/* Footer */}
      <footer className="bg-white border-t border-border py-8 px-6">
        <div className="max-w-content mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-lg font-bold text-ink">
            CardzIQ
          </div>
          <div className="text-sm text-ink-light">© 2026 CardzIQ. Built for India.</div>
        </div>
      </footer>
    </>
  );
}
