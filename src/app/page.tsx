import Navbar from "@/components/layout/Navbar";
import Simulator from "@/components/simulator/Simulator";
import WaitlistForm from "@/components/layout/WaitlistForm";
import DevalBanner from "@/components/cards/DevalBanner";
import { CARDS } from "@/data/cards";

// Pick 8 featured cards for the grid
const FEATURED_SLUGS = [
  "hdfc-infinia-metal", "sbi-cashback", "axis-atlas", "hsbc-live-plus",
  "hdfc-swiggy", "axis-airtel", "yes-kiwi", "amex-platinum-travel",
];
const featuredCards = FEATURED_SLUGS.map(s => CARDS.find(c => c.slug === s)).filter(Boolean);

// SVG card art gradients for visual variety
const CARD_GRADIENTS = [
  ["#1a1a2e", "#0f3460"], ["#003366", "#001f44"], ["#8b0000", "#5c0000"], ["#cc0000", "#990000"],
  ["#1e3a5f", "#0b1f3a"], ["#1a1a1a", "#2d2d2d"], ["#2d6a4f", "#1b4332"], ["#003399", "#001166"],
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Background */}
      <div className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none z-0 overflow-hidden paper-grain" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,121,58,0.07)_0%,transparent_70%)]" />
        <div className="absolute top-20 -right-28 w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,121,58,0.04)_0%,transparent_70%)]" />
      </div>

      {/* ─── HERO ──────────────────────────────────────────── */}
      <section className="relative z-[1] pt-28 md:pt-32 pb-16 md:pb-20 px-5 md:px-12 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
        <div className="pt-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[1.8px] uppercase text-amber mb-6 animate-fade-up animate-stagger-1">
            <span className="w-5 h-[1.5px] bg-amber block" />
            India&apos;s Card Intelligence Layer
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-ink mb-6 animate-fade-up animate-stagger-2">
            Know exactly which card<br />earns you <em className="italic text-amber">the most.</em>
          </h1>
          <p className="text-base font-light leading-relaxed text-ink-2 max-w-[420px] mb-10 animate-fade-up animate-stagger-3">
            Tell us how you spend. We run the numbers across {CARDS.length}+ Indian credit cards and show you what you&apos;re actually earning — versus what you could be.
          </p>
          <div className="flex gap-5 md:gap-8 pt-8 border-t border-rule animate-fade-up animate-stagger-4" role="list">
            <div role="listitem">
              <div className="font-mono text-xl md:text-2xl font-medium text-ink leading-none mb-1">{CARDS.length}+</div>
              <div className="text-xs text-ink-3">Cards tracked</div>
            </div>
            <div role="listitem">
              <div className="font-mono text-xl md:text-2xl font-medium text-ink leading-none mb-1">₹10,000 Cr</div>
              <div className="text-xs text-ink-3">Points expire yearly</div>
            </div>
            <div role="listitem">
              <div className="font-mono text-xl md:text-2xl font-medium text-ink leading-none mb-1">70%</div>
              <div className="text-xs text-ink-3">Users underoptimised</div>
            </div>
          </div>
        </div>

        <Simulator />
      </section>

      {/* Divider */}
      <div className="h-px bg-rule mx-5 md:mx-12" />

      {/* ─── HOW IT WORKS ──────────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto py-20 md:py-24 px-5 md:px-12" id="how">
        <div className="text-[11px] font-semibold tracking-[1.8px] uppercase text-amber mb-4">
          How it works
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-ink mb-14 max-w-[480px] leading-tight">
          Three steps to stop leaving money on the table.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { num: "01", title: "Enter your spending", desc: "Tell us roughly what you spend monthly across 6 India-specific categories — from Swiggy orders to UPI scan & pay at your local kirana." },
            { num: "02", title: "We run the numbers", desc: `Our engine calculates annual rewards across ${CARDS.length}+ cards accounting for caps, category exclusions, milestone bonuses, and annual fee offsets.` },
            { num: "03", title: "Get your optimal combo", desc: "See your top cards ranked by net annual reward — with a full per-category breakdown showing exactly where each rupee of cashback comes from." },
          ].map(step => (
            <div key={step.num}>
              <div className="font-mono text-[40px] font-normal text-amber-light leading-none mb-5 -tracking-wider">{step.num}</div>
              <div className="text-base font-semibold text-ink mb-2.5">{step.title}</div>
              <p className="text-sm font-light leading-relaxed text-ink-3">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── DEVALUATION BANNER ─────────────────────────────── */}
      <DevalBanner />

      {/* ─── CARD DATABASE ──────────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-5 md:px-12 pb-20 md:pb-24" id="cards">
        <div className="text-[11px] font-semibold tracking-[1.8px] uppercase text-amber mb-4">
          Cards in our database
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-ink mb-12 max-w-[480px] leading-tight">
          Every card that matters, ranked by your life.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredCards.map((card, i) => {
            if (!card) return null;
            const [g1, g2] = CARD_GRADIENTS[i % CARD_GRADIENTS.length];
            const rate = Math.max(...Object.values(card.rewards)) * 100;
            const topCat = Object.entries(card.rewards).sort(([,a],[,b]) => b - a)[0];
            const catLabel = topCat ? { online: "Online spends", food: "Food delivery", grocery: "Groceries", fuel: "Fuel", utilities: "Utility bills", upi: "UPI scan & pay" }[topCat[0]] || topCat[0] : "";

            return (
              <div
                key={card.id}
                className="border border-rule rounded-xl p-4 cursor-pointer hover:border-amber hover:shadow-md hover:-translate-y-0.5 transition-all"
                tabIndex={0}
                role="article"
                aria-label={`${card.name} - ${rate.toFixed(0)}% ${catLabel}`}
              >
                <div className="w-full h-16 rounded-lg mb-3.5 overflow-hidden">
                  <svg width="100%" height="100%" viewBox="0 0 200 64" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <linearGradient id={`cg${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={g1}/>
                        <stop offset="100%" stopColor={g2}/>
                      </linearGradient>
                    </defs>
                    <rect width="200" height="64" fill={`url(#cg${i})`}/>
                    <circle cx="160" cy="12" r="20" fill="white" opacity="0.05"/>
                    <rect x="12" y="22" width="22" height="16" rx="2" fill="#D4793A" opacity="0.7"/>
                    <rect x="12" y="46" width="50" height="3" rx="1.5" fill="white" opacity="0.2"/>
                  </svg>
                </div>
                <div className="text-[10px] font-medium tracking-wider uppercase text-ink-3 mb-2">{card.bank_name}</div>
                <div className="text-[13px] font-medium text-ink mb-3 leading-snug">{card.name}</div>
                <div className="font-mono text-xl font-medium text-amber mb-0.5">{rate.toFixed(rate % 1 === 0 ? 0 : 1)}%</div>
                <div className="text-[11px] text-ink-3">{catLabel}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── WAITLIST ──────────────────────────────────────── */}
      <WaitlistForm />

      {/* ─── FOOTER ────────────────────────────────────────── */}
      <footer className="bg-ink border-t border-white/[0.08] py-8 px-5 md:px-12 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="font-serif text-[17px] font-bold text-white">
          Cardz<span className="text-amber">IQ</span>
        </div>
        <div className="text-xs text-white/25">
          © 2026 CardzIQ. Built for India.
        </div>
      </footer>
    </>
  );
}
