import { Metadata } from "next";
import { CARDS } from "@/data/cards";
import { CARD_DETAILS } from "@/data/card-details";
import { CATEGORY_META, SpendCategory } from "@/types";
import { formatINRFull } from "@/lib/simulator";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

interface CategoryPage {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: SpendCategory | null;  // null = filter by reward_type instead
  rewardType?: string;             // "cashback" | "points" etc.
  intro: string;
}

const CATEGORY_PAGES: CategoryPage[] = [
  {
    slug: "cashback-cards",
    title: "Best Cashback Credit Cards India 2025 | CardzIQ",
    h1: "Best Cashback Credit Cards in India",
    description: "Compare the top cashback credit cards in India. Get up to 5% cashback on all your spending. Data-driven rankings based on actual reward rates.",
    category: null,
    rewardType: "cashback",
    intro: "Cashback cards give you real money back — no points to decode, no transfer partners to juggle. If you want simple, transparent rewards, these are the best cashback credit cards in India ranked by effective return rate.",
  },
  {
    slug: "rewards-points-cards",
    title: "Best Rewards Points Credit Cards India 2025 | CardzIQ",
    h1: "Best Rewards Points Credit Cards in India",
    description: "Compare the top reward point credit cards in India. Earn points redeemable for travel, shopping, and more. Ranked by actual point value.",
    category: null,
    rewardType: "points",
    intro: "Reward points cards can deliver higher value than cashback — if you redeem smartly. The best points cards offer 3-5% effective value on travel redemptions. Here are the top picks ranked by actual point value.",
  },
  {
    slug: "online-shopping",
    title: "Best Credit Cards for Online Shopping India 2025 | CardzIQ",
    h1: "Best Credit Cards for Online Shopping in India",
    description: "Compare the top credit cards for online shopping in India. Get up to 5% cashback on Amazon, Flipkart, Myntra and more. Data-driven rankings based on actual reward rates.",
    category: "online",
    intro: "Online shopping accounts for the largest share of credit card spending in India. The right card can earn you 3-5% back on every purchase across Amazon, Flipkart, Myntra, and other platforms. Here are the best cards ranked by their online shopping reward rate.",
  },
  {
    slug: "food-delivery",
    title: "Best Credit Cards for Swiggy & Zomato India 2025 | CardzIQ",
    h1: "Best Credit Cards for Food Delivery in India",
    description: "Find the best credit card for Swiggy, Zomato and food delivery orders. Up to 10% cashback on food orders. Ranked by actual reward rates.",
    category: "food",
    intro: "If you order food delivery more than twice a week, you could be earning ₹5,000-15,000/year in rewards. Specialized food delivery cards offer 5-10% cashback on Swiggy, Zomato, and restaurant orders. Here are the top picks.",
  },
  {
    slug: "groceries",
    title: "Best Credit Cards for Grocery Shopping India 2025 | CardzIQ",
    h1: "Best Credit Cards for Groceries in India",
    description: "Compare credit cards offering the highest rewards on grocery shopping — BigBasket, Blinkit, Zepto, DMart and more.",
    category: "grocery",
    intro: "Grocery spending is one of the most consistent monthly expenses. The right card earns you 2-5% back on every BigBasket, Blinkit, Zepto, and supermarket purchase. Here are the best cards for grocery shoppers.",
  },
  {
    slug: "fuel",
    title: "Best Credit Cards for Fuel in India 2025 | CardzIQ",
    h1: "Best Credit Cards for Fuel & Petrol in India",
    description: "Save on fuel surcharge and earn rewards at petrol pumps. Compare the best fuel credit cards in India with zero surcharge waiver.",
    category: "fuel",
    intro: "Fuel surcharge alone costs card users 1-2.5% per transaction. The best fuel cards waive this entirely and add reward points on top. If you spend ₹5,000+/month on fuel, the right card saves you ₹3,000-6,000/year.",
  },
  {
    slug: "utility-bills",
    title: "Best Credit Cards for Utility Bill Payments India 2025 | CardzIQ",
    h1: "Best Credit Cards for Utility Bills in India",
    description: "Earn cashback on electricity, mobile, broadband and utility bill payments. Compare the top cards for recurring bill payments.",
    category: "utilities",
    intro: "Most people pay ₹5,000-15,000/month in utility bills — electricity, mobile, broadband, gas. The right card turns this mandatory spending into real cashback. Here are the best cards for bill payments.",
  },
  {
    slug: "upi-payments",
    title: "Best Credit Cards for UPI Payments India 2025 | CardzIQ",
    h1: "Best Credit Cards for UPI & Scan-to-Pay in India",
    description: "Find credit cards that earn rewards on UPI payments. RuPay credit cards on UPI — compare the best options for scan & pay.",
    category: "upi",
    intro: "With RuPay credit cards now working on UPI, you can earn rewards on everyday scan-and-pay transactions at local shops, kirana stores, and street vendors. This is a game-changer for daily spending rewards.",
  },
];

export async function generateStaticParams() {
  return CATEGORY_PAGES.map((p) => ({ category: p.slug }));
}

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const page = CATEGORY_PAGES.find((p) => p.slug === params.category);
  if (!page) return { title: "Not Found" };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `https://cardziq.vercel.app/best/${page.slug}` },
    openGraph: { title: page.h1, description: page.description, type: "article", locale: "en_IN" },
  };
}

export default function BestCategoryPage({ params }: { params: { category: string } }) {
  const page = CATEGORY_PAGES.find((p) => p.slug === params.category);
  if (!page) return <div>Not found</div>;

  // Rank cards: either by spend category rate or by reward_type match
  const ranked = (() => {
    if (page.category) {
      // Rank by specific category reward rate
      return CARDS
        .filter((c) => !c.discontinued)
        .map((c) => ({
          card: c,
          rate: c.rewards[page.category!] || 0,
          detail: CARD_DETAILS[c.slug] || null,
        }))
        .filter((c) => c.rate > 0)
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 10);
    } else {
      // Rank by reward_type (cashback, points, etc.) — use avg of top rates
      return CARDS
        .filter((c) => !c.discontinued)
        .map((c) => {
          const detail = CARD_DETAILS[c.slug] || null;
          const matchesType = detail?.reward_type === page.rewardType;
          const rates = Object.values(c.rewards || {}).filter((v): v is number => typeof v === "number" && v > 0);
          const avgRate = rates.length > 0 ? rates.reduce((a, b) => a + b, 0) / rates.length : 0;
          return { card: c, rate: avgRate, detail, matchesType };
        })
        .filter((c) => c.matchesType && c.rate > 0)
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 10);
    }
  })();

  const rateLabel = page.category
    ? CATEGORY_META[page.category].label + " rate"
    : "Avg. reward rate";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.h1,
    description: page.description,
    numberOfItems: ranked.length,
    itemListElement: ranked.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${r.card.bank_name} ${r.card.name}`,
      url: `https://cardziq.vercel.app/cards/${r.card.slug}`,
    })),
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="pt-8 pb-20 px-6 max-w-content mx-auto">
        <nav className="text-sm text-ink-muted mb-6">
          <Link href="/" className="hover:text-brand no-underline text-ink-muted">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-ink">{page.h1.replace("Best Credit Cards for ", "Best for ")}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-ink tracking-tight mb-3">{page.h1}</h1>
        <p className="text-base text-ink-muted leading-relaxed mb-8 max-w-[640px]">{page.intro}</p>

        <p className="text-sm text-ink-muted mb-6">
          {ranked.length} cards ranked · Updated {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
        </p>

        {/* Ranked Card List */}
        <div className="space-y-4">
          {ranked.map((r, i) => (
            <div key={r.card.id} className="bg-white border border-border rounded-xl p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center text-lg font-bold">
                  {i + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Link href={`/cards/${r.card.slug}`} className="text-lg font-bold text-ink hover:text-brand transition-colors no-underline">
                        {r.card.name}
                      </Link>
                      <p className="text-sm text-ink-muted">{r.card.bank_name} · {r.card.network} · {r.card.tier.replace("-", " ")}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-brand font-mono">{(r.rate * 100).toFixed(r.rate * 100 % 1 === 0 ? 0 : 1)}%</div>
                      <div className="text-xs text-ink-muted">{rateLabel}</div>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div className="flex flex-wrap gap-4 mt-3 text-sm">
                    <span className="text-ink-muted">
                      Fee: <strong className="text-ink">{r.card.annual_fee === 0 ? "Free" : formatINRFull(r.card.annual_fee)}</strong>
                    </span>
                    {page.category && r.card.caps[page.category] && (
                      <span className="text-ink-muted">
                        Cap: <strong className="text-ink">{formatINRFull(r.card.caps[page.category!])}/mo</strong>
                      </span>
                    )}
                    {r.card.annual_fee_waiver_spend && (
                      <span className="text-ink-muted">
                        Waiver: <strong className="text-ink">{formatINRFull(r.card.annual_fee_waiver_spend)}</strong>
                      </span>
                    )}
                  </div>

                  {r.card.note && (
                    <p className="text-sm text-ink-muted mt-2 italic">{r.card.note}</p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 mt-3">
                    {r.detail?.apply_url && (
                      <a href={r.detail.apply_url} target="_blank" rel="noopener noreferrer nofollow sponsored"
                        className="text-sm font-semibold text-white bg-brand py-2 px-4 rounded-lg no-underline hover:bg-brand-hover transition-colors">
                        Check Eligibility ↗
                      </a>
                    )}
                    <Link href={`/cards/${r.card.slug}`}
                      className="text-sm font-semibold text-brand border border-brand py-2 px-4 rounded-lg no-underline hover:bg-brand-light transition-colors">
                      Full Review →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-surface border border-border rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-ink mb-2">Not sure which card is best for you?</h2>
          <p className="text-base text-ink-muted mb-4">Our simulator compares all 32+ cards based on your actual monthly spending.</p>
          <Link href="/" className="inline-block py-3 px-6 bg-brand text-white font-semibold rounded-lg no-underline hover:bg-brand-hover transition-colors">
            Try the Simulator →
          </Link>
        </div>
      </main>

      <footer className="bg-white border-t border-border py-8 px-6">
        <div className="max-w-content mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-4">
            <div className="text-lg font-bold text-ink">CardzIQ</div>
            <div className="text-sm text-ink-light">© 2026 CardzIQ. Built for India.</div>
          </div>
          <p className="text-xs text-ink-light text-center leading-relaxed max-w-[640px] mx-auto">
            <strong>Disclosure:</strong> CardzIQ may earn a commission when you apply for a credit card through links on this site.
            This does not affect our rankings. Please confirm details on the issuer&apos;s website before applying.
          </p>
        </div>
      </footer>
    </>
  );
}
