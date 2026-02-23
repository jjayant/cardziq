"use client";

import { useState } from "react";
import { CardDetail } from "@/types";
import { CORE_CATEGORIES, CATEGORY_META } from "@/types";
import { formatINRFull } from "@/lib/simulator";

type TabKey = "details" | "rewards" | "benefits" | "verdict" | "pros_cons";

const TABS: { key: TabKey; label: string }[] = [
  { key: "details", label: "Details" },
  { key: "rewards", label: "Reward Rates" },
  { key: "benefits", label: "Benefits & Perks" },
  { key: "verdict", label: "Our Take" },
  { key: "pros_cons", label: "Pros & Cons" },
];

export default function CardAccordion({ card }: { card: CardDetail }) {
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);

  const toggleTab = (key: TabKey) => {
    setActiveTab(activeTab === key ? null : key);
  };

  return (
    <div className="border-t border-border">
      {/* Tab Bar */}
      <div className="flex overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => toggleTab(tab.key)}
            className={`flex items-center gap-1.5 py-3 px-5 text-sm font-medium whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
              activeTab === tab.key
                ? "border-brand text-brand bg-brand-50"
                : "border-transparent text-ink-muted hover:text-ink hover:bg-surface"
            }`}
          >
            {tab.label}
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round"
              className={`transition-transform ${activeTab === tab.key ? "rotate-180" : ""}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab && (
        <div className="p-5 border-t border-border bg-white animate-fadeIn">
          {activeTab === "details" && <DetailsPanel card={card} />}
          {activeTab === "rewards" && <RewardsPanel card={card} />}
          {activeTab === "benefits" && <BenefitsPanel card={card} />}
          {activeTab === "verdict" && <VerdictPanel card={card} />}
          {activeTab === "pros_cons" && <ProsConsPanel card={card} />}
        </div>
      )}
    </div>
  );
}

function DetailsPanel({ card }: { card: CardDetail }) {
  const rows: { icon: string; label: string; value: string }[] = [
    { icon: "🏦", label: "Bank", value: card.bank_name },
    { icon: "💳", label: "Network", value: card.network },
    { icon: "📊", label: "Tier", value: card.tier.replace("-", " ") },
    { icon: "🎁", label: "Reward Type", value: `${card.reward_type}${card.reward_currency_name ? ` (${card.reward_currency_name})` : ""}` },
    { icon: "💰", label: "Annual Fee", value: card.annual_fee === 0 ? "Lifetime Free" : `₹${card.annual_fee.toLocaleString("en-IN")}` },
    { icon: "🔄", label: "Fee Waiver", value: card.annual_fee_waiver_spend ? `Spend ₹${card.annual_fee_waiver_spend.toLocaleString("en-IN")}/year` : "Not available" },
  ];

  if (card.joining_fee) rows.push({ icon: "🔑", label: "Joining Fee", value: `₹${card.joining_fee.toLocaleString("en-IN")}` });
  if (card.min_income) rows.push({ icon: "📋", label: "Min Income", value: `₹${card.min_income.toLocaleString("en-IN")}/year` });
  if (card.fuel_surcharge_waiver) rows.push({ icon: "⛽", label: "Fuel Surcharge", value: card.fuel_surcharge_waiver });

  return (
    <div>
      {card.welcome_benefits && card.welcome_benefits.length > 0 && (
        <div className="mb-5">
          <h4 className="text-sm font-bold text-ink mb-2">Welcome Bonus</h4>
          {card.welcome_benefits.map((b, i) => (
            <p key={i} className="text-sm text-ink-body leading-relaxed">{b}</p>
          ))}
        </div>
      )}

      <h4 className="text-sm font-bold text-ink mb-3">Card Information</h4>
      <div className="border border-border rounded-lg overflow-hidden">
        {rows.map((row, i) => (
          <div key={row.label} className={`flex items-center justify-between py-2.5 px-4 text-sm ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}>
            <span className="text-ink-muted">
              <span className="mr-2">{row.icon}</span>{row.label}
            </span>
            <span className="font-medium text-ink text-right max-w-[60%]">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RewardsPanel({ card }: { card: CardDetail }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-ink mb-3">Reward Rates by Category</h4>
      <div className="border border-border rounded-lg overflow-hidden mb-4">
        <div className="grid grid-cols-3 py-2 px-4 bg-surface text-xs font-semibold text-ink-muted uppercase tracking-wide">
          <span>Category</span>
          <span className="text-center">Rate</span>
          <span className="text-right">Monthly Cap</span>
        </div>
        {CORE_CATEGORIES.map((cat, i) => {
          const rate = (card.rewards[cat] || 0) * 100;
          const cap = card.caps[cat];
          return (
            <div key={cat} className={`grid grid-cols-3 py-2.5 px-4 text-sm ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}>
              <span className="text-ink-body">{CATEGORY_META[cat].label}</span>
              <span className={`text-center font-mono font-semibold ${rate >= 3 ? "text-brand" : rate >= 2 ? "text-accent" : "text-ink"}`}>
                {rate.toFixed(rate % 1 === 0 ? 0 : 1)}%
              </span>
              <span className="text-right text-ink-muted font-mono">
                {cap ? formatINRFull(cap) : "No cap"}
              </span>
            </div>
          );
        })}
      </div>

      {card.exclusions && card.exclusions.length > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-lg p-3">
          <p className="text-xs font-semibold text-red-600 mb-1">Doesn&apos;t earn rewards on:</p>
          <p className="text-sm text-red-500">{card.exclusions.join(" · ")}</p>
        </div>
      )}
    </div>
  );
}

function BenefitsPanel({ card }: { card: CardDetail }) {
  return (
    <div>
      {card.key_benefits && card.key_benefits.length > 0 && (
        <div className="mb-5">
          <h4 className="text-sm font-bold text-ink mb-3">Key Benefits</h4>
          <div className="space-y-2">
            {card.key_benefits.map((b, i) => (
              <div key={i} className="flex gap-2.5 items-start">
                <span className="text-brand mt-0.5">✓</span>
                <span className="text-sm text-ink-body leading-relaxed">{b}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {card.lounge_access && (
        <div>
          <h4 className="text-sm font-bold text-ink mb-3">Lounge Access</h4>
          <div className="flex flex-wrap gap-4 bg-surface border border-border rounded-lg p-4">
            {card.lounge_access.domestic_per_quarter && (
              <div className="text-center">
                <div className="text-2xl font-bold text-ink">{card.lounge_access.domestic_per_quarter}</div>
                <div className="text-xs text-ink-muted">Domestic/quarter</div>
              </div>
            )}
            {card.lounge_access.international_per_year && (
              <div className="text-center">
                <div className="text-2xl font-bold text-ink">{card.lounge_access.international_per_year}</div>
                <div className="text-xs text-ink-muted">International/year</div>
              </div>
            )}
            {card.lounge_access.program && (
              <div className="text-center">
                <div className="text-sm font-semibold text-ink">{card.lounge_access.program}</div>
                <div className="text-xs text-ink-muted">Program</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function VerdictPanel({ card }: { card: CardDetail }) {
  return (
    <div>
      {card.verdict && (
        <div className="bg-brand-50 border border-brand/15 rounded-lg p-4 mb-4">
          <h4 className="text-sm font-bold text-brand mb-2">Our Verdict</h4>
          <p className="text-sm text-ink-body leading-relaxed">{card.verdict}</p>
        </div>
      )}

      {card.best_for && card.best_for.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-ink mb-2">Best For</h4>
          <div className="flex flex-wrap gap-2">
            {card.best_for.map((b, i) => (
              <span key={i} className="text-sm py-1.5 px-3 rounded-full border border-brand/20 bg-brand-light text-brand font-medium">{b}</span>
            ))}
          </div>
        </div>
      )}

      {card.ideal_monthly_spend && (
        <div className="mt-4 bg-surface border border-border rounded-lg p-3 inline-block">
          <span className="text-xs text-ink-muted">Ideal monthly spend: </span>
          <span className="text-sm font-semibold text-ink">{card.ideal_monthly_spend}</span>
        </div>
      )}
    </div>
  );
}

function ProsConsPanel({ card }: { card: CardDetail }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-bold text-brand mb-3">👍 Pros</h4>
        <div className="space-y-2">
          {card.pros.map((p, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="text-brand text-xs mt-1">●</span>
              <span className="text-sm text-ink-body leading-relaxed">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold text-red-500 mb-3">👎 Cons</h4>
        <div className="space-y-2">
          {card.cons.map((c, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="text-red-500 text-xs mt-1">●</span>
              <span className="text-sm text-ink-body leading-relaxed">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
