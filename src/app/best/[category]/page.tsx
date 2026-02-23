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
  category: SpendCategory | null;
  rewardType?: string;
  tier?: string;
  bankSlug?: string;
  intro: string;
}

const CATEGORY_PAGES: CategoryPage[] = [
  // === BY REWARD TYPE ===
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
    slug: "travel-miles-cards",
    title: "Best Travel Miles Credit Cards India 2025 | CardzIQ",
    h1: "Best Travel Miles Credit Cards in India",
    description: "Compare the top travel miles credit cards in India. Earn air miles on every purchase, get free flights and hotel stays. Ranked by effective mile value.",
    category: null,
    rewardType: "miles",
    intro: "Travel miles cards are the holy grail for frequent flyers — earn miles on everyday spending, redeem for business class flights worth 5-10x the point value. These are the best travel miles cards in India for 2025.",
  },
  // === BY SPEND CATEGORY ===
  {
    slug: "online-shopping",
    title: "Best Credit Cards for Online Shopping India 2025 | CardzIQ",
    h1: "Best Credit Cards for Online Shopping in India",
    description: "Compare the top credit cards for online shopping in India. Get up to 5% cashback on Amazon, Flipkart, Myntra and more.",
    category: "online",
    intro: "Online shopping accounts for the largest share of credit card spending in India. The right card can earn you 3-5% back on every purchase across Amazon, Flipkart, Myntra, and other platforms.",
  },
  {
    slug: "food-delivery",
    title: "Best Credit Cards for Swiggy & Zomato India 2025 | CardzIQ",
    h1: "Best Credit Cards for Food Delivery in India",
    description: "Find the best credit card for Swiggy, Zomato and food delivery orders. Up to 10% cashback on food orders.",
    category: "food",
    intro: "If you order food delivery more than twice a week, you could be earning ₹5,000-15,000/year in rewards. Specialized food delivery cards offer 5-10% cashback on Swiggy, Zomato, and restaurant orders.",
  },
  {
    slug: "groceries",
    title: "Best Credit Cards for Grocery Shopping India 2025 | CardzIQ",
    h1: "Best Credit Cards for Groceries in India",
    description: "Compare credit cards offering the highest rewards on grocery shopping — BigBasket, Blinkit, Zepto, DMart and more.",
    category: "grocery",
    intro: "Grocery spending is one of the most consistent monthly expenses. The right card earns you 2-5% back on every BigBasket, Blinkit, Zepto, and supermarket purchase.",
  },
  {
    slug: "fuel",
    title: "Best Credit Cards for Fuel in India 2025 | CardzIQ",
    h1: "Best Credit Cards for Fuel & Petrol in India",
    description: "Save on fuel surcharge and earn rewards at petrol pumps. Compare the best fuel credit cards in India.",
    category: "fuel",
    intro: "Fuel surcharge alone costs card users 1-2.5% per transaction. The best fuel cards waive this entirely and add reward points on top. If you spend ₹5,000+/month on fuel, the right card saves you ₹3,000-6,000/year.",
  },
  {
    slug: "utility-bills",
    title: "Best Credit Cards for Utility Bill Payments India 2025 | CardzIQ",
    h1: "Best Credit Cards for Utility Bills in India",
    description: "Earn cashback on electricity, mobile, broadband and utility bill payments.",
    category: "utilities",
    intro: "Most people pay ₹5,000-15,000/month in utility bills — electricity, mobile, broadband, gas. The right card turns this mandatory spending into real cashback.",
  },
  {
    slug: "upi-payments",
    title: "Best Credit Cards for UPI Payments India 2025 | CardzIQ",
    h1: "Best Credit Cards for UPI & Scan-to-Pay in India",
    description: "Find credit cards that earn rewards on UPI payments. RuPay credit cards on UPI — compare the best options.",
    category: "upi",
    intro: "With RuPay credit cards now working on UPI, you can earn rewards on everyday scan-and-pay transactions at local shops, kirana stores, and street vendors.",
  },
  // === BY CARD TYPE / TIER ===
  {
    slug: "lifetime-free",
    title: "Best Lifetime Free Credit Cards India 2025 | CardzIQ",
    h1: "Best Lifetime Free Credit Cards in India",
    description: "Compare the best lifetime free credit cards in India with zero annual fee forever. No fee waivers needed.",
    category: null,
    tier: "free",
    intro: "Lifetime free (LTF) cards charge zero annual fee forever — no minimum spend needed to waive fees. These are the best LTF credit cards in India, ranked by reward value.",
  },
  {
    slug: "entry-level",
    title: "Best Entry-Level Credit Cards India 2025 | CardzIQ",
    h1: "Best Entry-Level Credit Cards in India",
    description: "Compare the best beginner-friendly credit cards in India. Low income requirement, easy approval, decent rewards.",
    category: null,
    tier: "entry",
    intro: "Just starting your credit card journey? Entry-level cards have low income requirements (₹3-6L), easy approval, and surprisingly good rewards. Here are the best starter cards in India.",
  },
  {
    slug: "premium-cards",
    title: "Best Premium Credit Cards India 2025 | CardzIQ",
    h1: "Best Premium Credit Cards in India",
    description: "Compare the top premium credit cards in India — lounge access, travel benefits, high reward rates. ₹15L+ income.",
    category: null,
    tier: "premium",
    intro: "Premium cards offer the sweet spot of rewards — airport lounges, higher earn rates, and travel perks without the ₹10K+ annual fees of super-premium cards. Best for income ₹15-36L.",
  },
  {
    slug: "super-premium-cards",
    title: "Best Super Premium Credit Cards India 2025 | CardzIQ",
    h1: "Best Super Premium Credit Cards in India",
    description: "Compare India's top ultra-premium credit cards — Infinia, Diners Black, Centurion. For high-net-worth spenders.",
    category: null,
    tier: "super-premium",
    intro: "Super-premium cards are for high spenders (₹36L+ income) who want the absolute best — unlimited lounge access, concierge services, golf, and reward rates that can offset even ₹10,000+ annual fees.",
  },
  {
    slug: "no-annual-fee",
    title: "Best No Annual Fee Credit Cards India 2025 | CardzIQ",
    h1: "Best No Annual Fee Credit Cards in India",
    description: "Credit cards with no annual fee or easy fee waivers. Zero cost to hold, decent rewards.",
    category: null,
    tier: "no-fee",
    intro: "Don't want to pay annual fees? These cards are either lifetime free or have low spend-based fee waivers. You get solid rewards without the cost of holding the card.",
  },
  // === BY BANK ===
  {
    slug: "hdfc-bank",
    title: "Best HDFC Bank Credit Cards 2025 | CardzIQ",
    h1: "Best HDFC Bank Credit Cards",
    description: "Compare all HDFC Bank credit cards — Infinia, Regalia, Millennia, Swiggy, Diners Club. Ranked by rewards.",
    category: null,
    bankSlug: "hdfc-bank",
    intro: "HDFC Bank is India's largest credit card issuer with cards spanning every tier. From the entry-level Millennia to the ultra-premium Infinia Metal, here are all HDFC cards ranked by net reward value.",
  },
  {
    slug: "sbi-card",
    title: "Best SBI Credit Cards 2025 | CardzIQ",
    h1: "Best SBI Credit Cards",
    description: "Compare all SBI credit cards — Cashback, Elite, Prime, SimplyCLICK. Ranked by rewards and value.",
    category: null,
    bankSlug: "sbi-card",
    intro: "SBI Card is one of India's largest card issuers with a range from the popular Cashback card to the premium Elite. Here are the best SBI cards ranked by actual reward value.",
  },
  {
    slug: "icici-bank",
    title: "Best ICICI Bank Credit Cards 2025 | CardzIQ",
    h1: "Best ICICI Bank Credit Cards",
    description: "Compare all ICICI Bank credit cards — Amazon Pay, Sapphiro, Emeralde, Coral. Ranked by rewards.",
    category: null,
    bankSlug: "icici-bank",
    intro: "ICICI Bank offers some of India's most popular co-branded cards including the Amazon Pay card. Here are all ICICI cards ranked by net reward value for your spending pattern.",
  },
  {
    slug: "axis-bank",
    title: "Best Axis Bank Credit Cards 2025 | CardzIQ",
    h1: "Best Axis Bank Credit Cards",
    description: "Compare all Axis Bank credit cards — Ace, Atlas, Magnus, Flipkart. Ranked by rewards and value.",
    category: null,
    bankSlug: "axis-bank",
    intro: "Axis Bank has a strong lineup from the popular Ace to the premium Atlas and Magnus. Here are all Axis cards ranked by net reward value after accounting for recent devaluations.",
  },
  {
    slug: "idfc-first-bank",
    title: "Best IDFC First Bank Credit Cards 2025 | CardzIQ",
    h1: "Best IDFC First Bank Credit Cards",
    description: "Compare all IDFC First Bank credit cards — Classic, Wealth, Select. Known for lifetime free and high rewards.",
    category: null,
    bankSlug: "idfc-first-bank",
    intro: "IDFC First Bank disrupted the market with lifetime free cards offering premium-level rewards. Their Wealth and Select cards are popular for no-fee, high-reward strategies.",
  },
  {
    slug: "american-express",
    title: "Best American Express Credit Cards India 2025 | CardzIQ",
    h1: "Best American Express Credit Cards in India",
    description: "Compare all Amex India cards — MRCC, Platinum, Gold. Premium service, Membership Rewards points.",
    category: null,
    bankSlug: "american-express",
    intro: "American Express is known for premium service and the powerful Membership Rewards ecosystem. Amex cards offer unique benefits but have limited acceptance in India. Here's how they stack up.",
  },
  {
    slug: "kotak-mahindra",
    title: "Best Kotak Mahindra Credit Cards 2025 | CardzIQ",
    h1: "Best Kotak Mahindra Credit Cards",
    description: "Compare all Kotak credit cards — 811, League Platinum, Privy League. Ranked by value.",
    category: null,
    bankSlug: "kotak-mahindra-bank",
    intro: "Kotak Mahindra offers competitive cards across tiers, with the 811 Dream Different being popular among beginners. Here are all Kotak cards ranked by reward value.",
  },
  {
    slug: "onecard",
    title: "OneCard Credit Cards Review 2025 | CardzIQ",
    h1: "OneCard Credit Cards",
    description: "Review of OneCard Metal credit card — India's popular fintech card with 5x rewards and metal build.",
    category: null,
    bankSlug: "onecard",
    intro: "OneCard disrupted the Indian credit card market with a sleek metal card, app-first experience, and competitive rewards. Here's how OneCard stacks up against traditional bank cards.",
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

  // === UNIFIED RANKING ===
  const ranked = (() => {
    const base = CARDS.filter((c) => !c.discontinued);

    // Helper: compute avg reward rate for a card
    const avgRate = (c: typeof CARDS[0]) => {
      const rates = Object.values(c.rewards || {}).filter((v): v is number => typeof v === "number" && v > 0);
      return rates.length > 0 ? rates.reduce((a, b) => a + b, 0) / rates.length : 0;
    };

    // 1) By spend category
    if (page.category) {
      return base
        .map((c) => ({ card: c, rate: c.rewards[page.category!] || 0, detail: CARD_DETAILS[c.slug] || null }))
        .filter((c) => c.rate > 0)
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 15);
    }

    // 2) By reward type
    if (page.rewardType) {
      return base
        .map((c) => {
          const detail = CARD_DETAILS[c.slug] || null;
          // For "miles", also match points cards with travel focus
          const matchesType = page.rewardType === "miles"
            ? (detail?.reward_type === "miles" || (detail?.reward_type === "points" && (c.rewards.travel || 0) > 0.02))
            : detail?.reward_type === page.rewardType;
          return { card: c, rate: avgRate(c), detail, matchesType };
        })
        .filter((c) => c.matchesType && c.rate > 0)
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 15);
    }

    // 3) By tier
    if (page.tier) {
      const tierFilter = (c: typeof CARDS[0]): boolean => {
        switch (page.tier) {
          case "free": return c.annual_fee === 0;
          case "no-fee": return c.annual_fee === 0 || (c.annual_fee_waiver_spend ? c.annual_fee_waiver_spend <= 200000 : false);
          case "entry": return c.tier === "entry" || c.tier === "mid";
          case "premium": return c.tier === "premium";
          case "super-premium": return c.tier === "super-premium";
          default: return false;
        }
      };
      return base
        .filter(tierFilter)
        .map((c) => ({ card: c, rate: avgRate(c), detail: CARD_DETAILS[c.slug] || null }))
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 15);
    }

    // 4) By bank
    if (page.bankSlug) {
      const bankMap: Record<string, string> = {
        "hdfc-bank": "HDFC Bank",
        "sbi-card": "SBI Card",
        "icici-bank": "ICICI Bank",
        "axis-bank": "Axis Bank",
        "idfc-first-bank": "IDFC First Bank",
        "american-express": "American Express",
        "kotak-mahindra-bank": "Kotak Mahindra Bank",
        "onecard": "OneCard",
        "hsbc-india": "HSBC India",
        "au-small-finance": "AU Small Finance Bank",
        "standard-chartered": "Standard Chartered",
        "yes-bank": "Yes Bank",
      };
      const bankName = bankMap[page.bankSlug] || page.bankSlug;
      return base
        .filter((c) => c.bank_name === bankName)
        .map((c) => ({ card: c, rate: avgRate(c), detail: CARD_DETAILS[c.slug] || null }))
        .sort((a, b) => b.rate - a.rate)
        .slice(0, 15);
    }

    return [];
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
                {/* Card Image with Rank Badge */}
                <div className="flex-shrink-0 relative">
                  <div className="absolute -top-2 -left-2 w-7 h-7 bg-brand text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                    {i + 1}
                  </div>
                  <div className="w-[120px] h-[76px] rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center p-2">
                    {r.detail?.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.detail.image_url}
                        alt={`${r.card.bank_name} ${r.card.name}`}
                        className="max-w-full max-h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-ink-light">{r.card.bank_name.charAt(0)}</span>
                    )}
                  </div>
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

                  {/* Tagline */}
                  {r.detail?.tagline && (
                    <p className="text-sm text-ink-muted mt-1.5 italic">{r.detail.tagline}</p>
                  )}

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
                    {r.detail?.reward_type && (
                      <span className="text-ink-muted">
                        Type: <strong className="text-ink capitalize">{r.detail.reward_type}</strong>
                      </span>
                    )}
                  </div>

                  {/* Best For Tags */}
                  {r.detail?.best_for && r.detail.best_for.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {r.detail.best_for.slice(0, 2).map((tag, j) => (
                        <span key={j} className="text-xs py-1 px-2.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">{tag}</span>
                      ))}
                    </div>
                  )}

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
