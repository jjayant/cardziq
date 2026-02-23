"use client";

import { CARD_DETAILS, getAllDetailSlugs } from "@/data/card-details";
import { formatINRFull } from "@/lib/simulator";
import CardAccordion from "./CardAccordion";
import CardImage from "./CardImage";

export default function CardListing() {
  const slugs = getAllDetailSlugs();

  return (
    <div className="space-y-6">
      {slugs.map((slug) => {
        const card = CARD_DETAILS[slug];
        if (!card) return null;

        const topRate = Math.max(...Object.values(card.rewards || {}).map((v) => v || 0)) * 100;

        return (
          <div key={slug} className="bg-white border border-border rounded-xl overflow-hidden shadow-sm hover:shadow transition-shadow">
            {/* Card Header */}
            <div className="p-5 md:p-6">
              <div className="md:flex md:gap-6">
                {/* Card Image */}
                <div className="flex-shrink-0 mb-4 md:mb-0">
                  <div className="w-[140px] h-[88px] rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center p-2.5">
                    {card.image_url && (
                      <CardImage
                        src={card.image_url}
                        alt={`${card.bank_name} ${card.name}`}
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>
                </div>

                {/* Card Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <a href={`/cards/${slug}`} className="text-xl font-bold text-ink hover:text-brand transition-colors no-underline">
                        {card.bank_name} {card.name}
                      </a>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-sm font-medium py-0.5 px-2.5 rounded bg-surface border border-border text-ink-muted">{card.network}</span>
                        <span className="text-sm font-medium py-0.5 px-2.5 rounded bg-surface border border-border text-ink-muted capitalize">{card.tier.replace("-", " ")}</span>
                        {card.annual_fee === 0 && (
                          <span className="text-xs font-semibold py-0.5 px-2.5 rounded bg-brand-light border border-brand/20 text-brand">Lifetime Free</span>
                        )}
                        {card.best_for?.slice(0, 2).map((tag, i) => (
                          <span key={i} className="text-xs font-medium py-0.5 px-2.5 rounded bg-amber-50 border border-amber-200 text-amber-700">{tag}</span>
                        ))}
                      </div>
                    </div>

                    {/* Net Annual Value Badge */}
                    <div className="bg-brand text-white py-1.5 px-4 rounded-full text-sm font-bold whitespace-nowrap">
                      Best Rate: {topRate.toFixed(topRate % 1 === 0 ? 0 : 1)}%
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap gap-6 mt-4">
                    <div>
                      <div className="text-sm text-ink-muted">Annual Fee</div>
                      <div className="text-lg font-semibold text-ink">
                        {card.annual_fee === 0 ? "Free" : `₹${card.annual_fee.toLocaleString("en-IN")}`}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-ink-muted">Fee Waiver</div>
                      <div className="text-lg font-semibold text-ink">
                        {card.annual_fee_waiver_spend ? formatINRFull(card.annual_fee_waiver_spend) : card.annual_fee === 0 ? "N/A" : "None"}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-ink-muted">Reward Type</div>
                      <div className="text-lg font-semibold text-ink capitalize">{card.reward_type}</div>
                    </div>
                    {card.ideal_monthly_spend && (
                      <div>
                        <div className="text-xs text-ink-muted">Ideal Spend</div>
                        <div className="text-base font-semibold text-ink">{card.ideal_monthly_spend}</div>
                      </div>
                    )}
                  </div>

                  {/* Tagline */}
                  {card.tagline && (
                    <p className="text-sm text-ink-muted mt-3 leading-relaxed max-w-[600px]">{card.tagline}</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                {card.apply_url && (
                  <a
                    href={card.apply_url}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="flex-1 py-2.5 bg-brand text-white font-semibold text-sm text-center rounded-lg no-underline hover:bg-brand-hover transition-colors"
                  >
                    Check Eligibility ↗
                  </a>
                )}
                <a
                  href={`/cards/${slug}`}
                  className="flex-1 py-2.5 bg-white border border-border text-ink font-semibold text-sm text-center rounded-lg no-underline hover:bg-surface transition-colors"
                >
                  Full Review
                </a>
              </div>
            </div>

            {/* Accordion Tabs */}
            <CardAccordion card={card} />
          </div>
        );
      })}
    </div>
  );
}
