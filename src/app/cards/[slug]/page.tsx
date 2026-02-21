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

// Static generation for all cards with detail pages
export async function generateStaticParams() {
  return getAllDetailSlugs().map((slug) => ({ slug }));
}

// Dynamic SEO metadata per card
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const card = getCardDetail(params.slug);
  if (!card) return { title: "Card Not Found" };

  const title = `${card.name} Review 2025 — Is It Worth It? | CardzIQ`;
  const description = card.verdict || `Detailed review of ${card.bank_name} ${card.name}. Reward rates, fees, pros & cons, and who it's best for.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      locale: "en_IN",
    },
    alternates: {
      canonical: `https://cardziq.vercel.app/cards/${card.slug}`,
    },
  };
}

export default function CardPage({ params }: PageProps) {
  const card = getCardDetail(params.slug);
  if (!card) notFound();

  const topRate = Math.max(...Object.values(card.rewards || {}).map((v) => v || 0)) * 100;
  const topCatEntry = Object.entries(card.rewards || {}).sort(([, a], [, b]) => (b || 0) - (a || 0))[0];
  const topCatLabel = topCatEntry ? CATEGORY_META[topCatEntry[0] as keyof typeof CATEGORY_META]?.label || topCatEntry[0] : "";

  // JSON-LD structured data for rich search results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${card.bank_name} ${card.name}`,
    description: card.verdict || card.note,
    brand: { "@type": "Brand", name: card.bank_name },
    category: "Credit Card",
    offers: {
      "@type": "Offer",
      price: card.annual_fee,
      priceCurrency: "INR",
      description: card.annual_fee === 0 ? "Lifetime Free" : `₹${card.annual_fee}/year`,
    },
  };

  const SEVERITY_BG: Record<string, string> = {
    "super-premium": "bg-amber text-white",
    premium: "bg-ink text-white",
    mid: "bg-ink-2 text-white",
    entry: "bg-rule text-ink-2",
  };

  return (
    <>
      <Navbar />

      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="pt-24 pb-20 px-5 md:px-12 max-w-[900px] mx-auto">
        {/* Breadcrumb */}
        <nav className="text-[11px] text-ink-3 mb-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-amber transition-colors no-underline text-ink-3">Home</a>
          <span className="mx-1.5">›</span>
          <a href="/#cards" className="hover:text-amber transition-colors no-underline text-ink-3">Cards</a>
          <span className="mx-1.5">›</span>
          <span className="text-ink">{card.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-ink-3">
              {card.bank_name}
            </span>
            <span className={`text-[10px] font-bold tracking-wider uppercase py-0.5 px-2 rounded ${SEVERITY_BG[card.tier] || "bg-rule text-ink-2"}`}>
              {card.tier}
            </span>
            <span className="text-[10px] font-medium tracking-wider uppercase text-ink-3 border border-rule py-0.5 px-2 rounded">
              {card.network}
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-ink mb-3 leading-tight">
            {card.name}
          </h1>
          {card.tagline && (
            <p className="text-base font-light text-ink-2 leading-relaxed max-w-[600px]">
              {card.tagline}
            </p>
          )}
        </div>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          <div className="bg-bg border border-rule rounded-xl p-4">
            <div className="text-[10px] font-semibold tracking-wider uppercase text-ink-3 mb-1">Best Rate</div>
            <div className="font-mono text-2xl font-medium text-amber">{topRate.toFixed(topRate % 1 === 0 ? 0 : 1)}%</div>
            <div className="text-[11px] text-ink-3">{topCatLabel}</div>
          </div>
          <div className="bg-bg border border-rule rounded-xl p-4">
            <div className="text-[10px] font-semibold tracking-wider uppercase text-ink-3 mb-1">Annual Fee</div>
            <div className="font-mono text-2xl font-medium text-ink">
              {card.annual_fee === 0 ? "Free" : formatINRFull(card.annual_fee)}
            </div>
            <div className="text-[11px] text-ink-3">
              {card.annual_fee === 0 ? "Lifetime Free" : card.annual_fee_waiver_spend ? `Waiver at ${formatINRFull(card.annual_fee_waiver_spend)}` : "No waiver"}
            </div>
          </div>
          <div className="bg-bg border border-rule rounded-xl p-4">
            <div className="text-[10px] font-semibold tracking-wider uppercase text-ink-3 mb-1">Reward Type</div>
            <div className="font-mono text-lg font-medium text-ink capitalize">{card.reward_type}</div>
            <div className="text-[11px] text-ink-3">{card.reward_currency_name || "—"}</div>
          </div>
          <div className="bg-bg border border-rule rounded-xl p-4">
            <div className="text-[10px] font-semibold tracking-wider uppercase text-ink-3 mb-1">Ideal Spend</div>
            <div className="font-mono text-lg font-medium text-ink">{card.ideal_monthly_spend || "—"}</div>
            <div className="text-[11px] text-ink-3">per month</div>
          </div>
        </div>

        {/* Reward Rates Table */}
        <section className="mb-10">
          <h2 className="font-serif text-xl font-bold text-ink mb-4">Reward Rates by Category</h2>
          <div className="border border-rule rounded-xl overflow-hidden">
            {CORE_CATEGORIES.map((cat, i) => {
              const rate = (card.rewards[cat] || 0) * 100;
              const cap = card.caps[cat];
              return (
                <div key={cat} className={`flex items-center justify-between py-3 px-4 ${i % 2 === 0 ? "bg-white" : "bg-bg"}`}>
                  <div className="text-sm text-ink">{CATEGORY_META[cat].label}</div>
                  <div className="flex items-center gap-3">
                    {cap && <span className="text-[10px] text-ink-3 font-mono">cap: {formatINRFull(cap)}/mo</span>}
                    <span className={`font-mono text-sm font-medium ${rate >= 3 ? "text-green" : rate >= 2 ? "text-amber" : "text-ink"}`}>
                      {rate.toFixed(rate % 1 === 0 ? 0 : 1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          {card.exclusions && card.exclusions.length > 0 && (
            <p className="text-xs text-ink-3 mt-2">
              <strong>Doesn&apos;t earn rewards:</strong> {card.exclusions.join(", ")}
            </p>
          )}
        </section>

        {/* Key Benefits */}
        {card.key_benefits && card.key_benefits.length > 0 && (
          <section className="mb-10">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Key Benefits</h2>
            <div className="space-y-2">
              {card.key_benefits.map((b, i) => (
                <div key={i} className="flex gap-3 py-2">
                  <span className="text-green text-sm flex-shrink-0 mt-0.5">✓</span>
                  <span className="text-sm text-ink-2 leading-relaxed">{b}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lounge Access */}
        {card.lounge_access && (
          <section className="mb-10">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Lounge Access</h2>
            <div className="bg-bg border border-rule rounded-xl p-5 flex flex-wrap gap-6">
              {card.lounge_access.domestic_per_quarter && (
                <div>
                  <div className="font-mono text-2xl font-medium text-ink">{card.lounge_access.domestic_per_quarter}</div>
                  <div className="text-xs text-ink-3">Domestic / quarter</div>
                </div>
              )}
              {card.lounge_access.international_per_year && (
                <div>
                  <div className="font-mono text-2xl font-medium text-ink">{card.lounge_access.international_per_year}</div>
                  <div className="text-xs text-ink-3">International / year</div>
                </div>
              )}
              {card.lounge_access.program && (
                <div>
                  <div className="text-sm font-medium text-ink">{card.lounge_access.program}</div>
                  <div className="text-xs text-ink-3">Lounge program</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Pros & Cons */}
        <section className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-green mb-4">Pros</h2>
            <div className="space-y-2">
              {card.pros.map((p, i) => (
                <div key={i} className="flex gap-2.5 py-1.5">
                  <span className="text-green text-xs flex-shrink-0 mt-1">●</span>
                  <span className="text-sm text-ink-2 leading-relaxed">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-red-600 mb-4">Cons</h2>
            <div className="space-y-2">
              {card.cons.map((c, i) => (
                <div key={i} className="flex gap-2.5 py-1.5">
                  <span className="text-red-600 text-xs flex-shrink-0 mt-1">●</span>
                  <span className="text-sm text-ink-2 leading-relaxed">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Best For */}
        {card.best_for && card.best_for.length > 0 && (
          <section className="mb-10">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Best For</h2>
            <div className="flex flex-wrap gap-2">
              {card.best_for.map((b, i) => (
                <span key={i} className="text-sm font-medium py-2 px-4 rounded-full border border-amber/30 bg-amber-pale text-amber">
                  {b}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Verdict */}
        {card.verdict && (
          <section className="mb-10">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Our Verdict</h2>
            <div className="bg-amber-pale border border-amber/20 rounded-xl p-6">
              <p className="text-sm text-ink-2 leading-relaxed">{card.verdict}</p>
            </div>
          </section>
        )}

        {/* Mini Simulator */}
        <section className="mb-10">
          <h2 className="font-serif text-xl font-bold text-ink mb-4">
            How much would you earn with this card?
          </h2>
          <CardSimulator cardSlug={card.slug} />
        </section>

        {/* Metadata Footer */}
        <div className="border-t border-rule pt-4 flex items-center justify-between text-[11px] text-ink-3">
          <div>
            {card.last_verified && (
              <span>Last verified: {new Date(card.last_verified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
            )}
          </div>
          <div className="flex gap-3">
            {card.bank_page_url && (
              <a href={card.bank_page_url} target="_blank" rel="noopener noreferrer" className="text-amber hover:underline no-underline">
                Official page ↗
              </a>
            )}
            <a href="/#waitlist" className="text-amber hover:underline no-underline">
              Compare all cards →
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-ink border-t border-white/[0.08] py-8 px-5 md:px-12 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="font-serif text-[17px] font-bold text-white">
          Cardz<span className="text-amber">IQ</span>
        </div>
        <div className="text-xs text-white/25">© 2026 CardzIQ. Built for India.</div>
      </footer>
    </>
  );
}
