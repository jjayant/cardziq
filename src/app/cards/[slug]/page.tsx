import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCardDetail, getAllDetailSlugs } from "@/data/card-details";
import { CATEGORY_META, CORE_CATEGORIES } from "@/types";
import { formatINRFull } from "@/lib/simulator";
import Navbar from "@/components/layout/Navbar";
import CardSimulator from "@/components/cards/CardSimulator";

interface PageProps {
  params: { slug: string };
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return getAllDetailSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const card = getCardDetail(params.slug);
  if (!card) return { title: "Card Not Found" };
  return {
    title: `${card.name} Review 2025 — Is It Worth It? | CardzIQ`,
    description: card.verdict || `Detailed review of ${card.bank_name} ${card.name}. Reward rates, fees, pros & cons.`,
    openGraph: { title: `${card.name} Review | CardzIQ`, type: "article", locale: "en_IN" },
  };
}

export default function CardPage({ params }: PageProps) {
  const card = getCardDetail(params.slug);
  if (!card) notFound();

  const rewardValues = Object.values(card.rewards || {}).map((v) => (v as number) || 0);
  const topRate = (rewardValues.length > 0 ? Math.max(...rewardValues) : 0) * 100;
  const topCatEntry = Object.entries(card.rewards || {}).sort(([, a], [, b]) => ((b as number) || 0) - ((a as number) || 0))[0];
  const topCatLabel = topCatEntry ? CATEGORY_META[topCatEntry[0] as keyof typeof CATEGORY_META]?.label || topCatEntry[0] : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${card.bank_name} ${card.name}`,
    description: card.verdict || card.note,
    brand: { "@type": "Brand", name: card.bank_name },
    category: "Credit Card",
    offers: { "@type": "Offer", price: card.annual_fee, priceCurrency: "INR" },
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="pt-8 pb-20 px-6 max-w-content mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-ink-muted mb-8">
          <a href="/" className="hover:text-brand no-underline text-ink-muted">Home</a>
          <span className="mx-2">›</span>
          <a href="/#cards" className="hover:text-brand no-underline text-ink-muted">Cards</a>
          <span className="mx-2">›</span>
          <span className="text-ink">{card.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-10 md:flex md:gap-10 md:items-start">
          {/* Card Image */}
          {card.image_url && (
            <div className="mb-6 md:mb-0 md:flex-shrink-0">
              <div className="w-64 h-40 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image_url}
                  alt={`${card.bank_name} ${card.name}`}
                  className="w-56 h-auto object-contain drop-shadow-lg"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            </div>
          )}

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className="text-sm font-medium text-ink-muted">{card.bank_name}</span>
              <span className="text-xs font-semibold py-1 px-2.5 rounded bg-surface border border-border text-ink-muted uppercase tracking-wide">{card.tier}</span>
              <span className="text-xs font-medium py-1 px-2.5 rounded bg-surface border border-border text-ink-muted">{card.network}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-ink tracking-tight mb-2">{card.name}</h1>
            {card.tagline && <p className="text-lg text-ink-muted max-w-[560px] mb-4">{card.tagline}</p>}

            {/* Apply Button */}
            {card.apply_url && (
              <a
                href={card.apply_url}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center gap-2 py-3 px-6 bg-brand text-white font-semibold rounded-lg text-base no-underline hover:bg-brand-hover transition-colors shadow-sm"
              >
                Apply Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Best Rate", value: `${topRate.toFixed(topRate % 1 === 0 ? 0 : 1)}%`, sub: topCatLabel, highlight: true },
            { label: "Annual Fee", value: card.annual_fee === 0 ? "Free" : formatINRFull(card.annual_fee), sub: card.annual_fee === 0 ? "Lifetime Free" : card.annual_fee_waiver_spend ? `Waiver at ${formatINRFull(card.annual_fee_waiver_spend)}` : "No waiver" },
            { label: "Reward Type", value: card.reward_type, sub: card.reward_currency_name || "—" },
            { label: "Ideal Spend", value: card.ideal_monthly_spend || "—", sub: "per month" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface border border-border rounded-xl p-5">
              <div className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1">{stat.label}</div>
              <div className={`text-2xl font-bold capitalize ${stat.highlight ? "text-brand" : "text-ink"}`}>{stat.value}</div>
              <div className="text-sm text-ink-muted">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Reward Rates */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-ink mb-4">Reward Rates by Category</h2>
          <div className="border border-border rounded-xl overflow-hidden">
            {CORE_CATEGORIES.map((cat, i) => {
              const rate = (card.rewards[cat] || 0) * 100;
              const cap = card.caps[cat];
              return (
                <div key={cat} className={`flex items-center justify-between py-3.5 px-5 ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}>
                  <span className="text-base text-ink">{CATEGORY_META[cat].label}</span>
                  <div className="flex items-center gap-4">
                    {cap && <span className="text-xs text-ink-muted font-mono">cap: {formatINRFull(cap)}/mo</span>}
                    <span className={`font-mono text-base font-semibold ${rate >= 3 ? "text-brand" : rate >= 2 ? "text-accent" : "text-ink"}`}>
                      {rate.toFixed(rate % 1 === 0 ? 0 : 1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          {card.exclusions && card.exclusions.length > 0 && (
            <p className="text-sm text-ink-muted mt-3"><strong>Doesn&apos;t earn rewards:</strong> {card.exclusions.join(", ")}</p>
          )}
        </section>

        {/* Key Benefits */}
        {card.key_benefits && card.key_benefits.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-ink mb-4">Key Benefits</h2>
            <div className="space-y-2.5">
              {card.key_benefits.map((b, i) => (
                <div key={i} className="flex gap-3 py-2">
                  <span className="text-brand text-base flex-shrink-0">✓</span>
                  <span className="text-base text-ink-body leading-relaxed">{b}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lounge */}
        {card.lounge_access && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-ink mb-4">Lounge Access</h2>
            <div className="bg-surface border border-border rounded-xl p-6 flex flex-wrap gap-8">
              {card.lounge_access.domestic_per_quarter && (
                <div>
                  <div className="text-3xl font-bold text-ink">{card.lounge_access.domestic_per_quarter}</div>
                  <div className="text-sm text-ink-muted">Domestic / quarter</div>
                </div>
              )}
              {card.lounge_access.international_per_year && (
                <div>
                  <div className="text-3xl font-bold text-ink">{card.lounge_access.international_per_year}</div>
                  <div className="text-sm text-ink-muted">International / year</div>
                </div>
              )}
              {card.lounge_access.program && (
                <div>
                  <div className="text-base font-semibold text-ink">{card.lounge_access.program}</div>
                  <div className="text-sm text-ink-muted">Lounge program</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Pros & Cons */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-brand mb-4">Pros</h2>
            <div className="space-y-2.5">
              {card.pros.map((p, i) => (
                <div key={i} className="flex gap-3"><span className="text-brand flex-shrink-0">●</span><span className="text-base text-ink-body leading-relaxed">{p}</span></div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-red-500 mb-4">Cons</h2>
            <div className="space-y-2.5">
              {card.cons.map((c, i) => (
                <div key={i} className="flex gap-3"><span className="text-red-500 flex-shrink-0">●</span><span className="text-base text-ink-body leading-relaxed">{c}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* Best For */}
        {card.best_for && card.best_for.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-ink mb-4">Best For</h2>
            <div className="flex flex-wrap gap-2">
              {card.best_for.map((b, i) => (
                <span key={i} className="text-sm font-medium py-2 px-4 rounded-full border border-brand/20 bg-brand-light text-brand">{b}</span>
              ))}
            </div>
          </section>
        )}

        {/* Verdict */}
        {card.verdict && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-ink mb-4">Our Verdict</h2>
            <div className="bg-brand-50 border border-brand/15 rounded-xl p-6">
              <p className="text-base text-ink-body leading-relaxed">{card.verdict}</p>
            </div>
          </section>
        )}

        {/* Mini Simulator */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-ink mb-4">How much would you earn with this card?</h2>
          <CardSimulator cardSlug={card.slug} />
        </section>

        {/* Footer meta */}
        <div className="border-t border-border pt-5 flex flex-wrap items-center justify-between text-sm text-ink-muted">
          {card.last_verified && (
            <span>Last verified: {new Date(card.last_verified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          )}
          <div className="flex gap-4">
            {card.bank_page_url && <a href={card.bank_page_url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline no-underline">Official page ↗</a>}
            <a href="/#waitlist" className="text-brand hover:underline no-underline">Compare all cards →</a>
          </div>
        </div>
      </main>

      {/* Sticky Apply Bar */}
      {card.apply_url && (
        <div className="sticky bottom-0 bg-white border-t border-border py-3 px-6 shadow-lg z-40">
          <div className="max-w-content mx-auto flex items-center justify-between">
            <div>
              <span className="text-base font-semibold text-ink">{card.name}</span>
              <span className="text-sm text-ink-muted ml-2">
                {card.annual_fee === 0 ? "Lifetime Free" : `₹${card.annual_fee}/yr`}
              </span>
            </div>
            <a
              href={card.apply_url}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="py-2.5 px-6 bg-brand text-white font-semibold rounded-lg text-sm no-underline hover:bg-brand-hover transition-colors"
            >
              Apply Now →
            </a>
          </div>
        </div>
      )}

      <footer className="bg-white border-t border-border py-8 px-6">
        <div className="max-w-content mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-4">
            <div className="text-lg font-bold text-ink">CardzIQ</div>
            <div className="text-sm text-ink-light">© 2026 CardzIQ. Built for India.</div>
          </div>
          <p className="text-xs text-ink-light text-center leading-relaxed max-w-[640px] mx-auto">
            <strong>Disclosure:</strong> CardzIQ may earn a commission when you apply for a credit card through links on this site.
            This does not affect our rankings or recommendations. Please confirm details on the issuer&apos;s website before applying.
          </p>
        </div>
      </footer>
    </>
  );
}
