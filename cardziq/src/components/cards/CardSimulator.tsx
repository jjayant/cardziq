"use client";

import { useState, useMemo } from "react";
import { CORE_CATEGORIES, CATEGORY_META, SPEND_PRESETS, SpendCategory } from "@/types";
import { simulateCard, formatINR, formatINRFull } from "@/lib/simulator";
import { CARDS } from "@/data/cards";

export default function CardSimulator({ cardSlug }: { cardSlug: string }) {
  const card = CARDS.find((c) => c.slug === cardSlug);

  const [spend, setSpend] = useState<Record<SpendCategory, number>>({
    online: 15000, food: 8000, grocery: 10000, fuel: 5000, utilities: 4000, upi: 6000,
    travel: 0, dining: 0, rent: 0, insurance: 0, education: 0, entertainment: 0, emi: 0, international: 0, other: 0,
  });
  const [activePreset, setActivePreset] = useState("family");

  const result = useMemo(() => {
    if (!card) return null;
    return simulateCard(card, spend);
  }, [card, spend]);

  if (!card || !result) return null;

  return (
    <div className="bg-white border border-border rounded-xl p-5">
      {/* Presets */}
      <div className="flex gap-2 flex-wrap mb-4">
        {SPEND_PRESETS.map((p) => (
          <button
            key={p.key}
            onClick={() => { setSpend((prev) => ({ ...prev, ...p.spend })); setActivePreset(p.key); }}
            className={`text-sm font-medium py-2 px-3 rounded-lg cursor-pointer transition-all border ${
              activePreset === p.key
                ? "border-brand bg-brand text-white"
                : "border-border bg-white text-ink-body hover:border-brand"
            }`}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>

      {/* Compact inputs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        {CORE_CATEGORIES.map((cat) => (
          <div key={cat}>
            <label className="text-xs font-medium text-ink-muted mb-1 block">{CATEGORY_META[cat].label}</label>
            <div className="relative">
              <span className="absolute top-1/2 -translate-y-1/2 left-2.5 text-sm text-ink-muted">₹</span>
              <input
                type="number"
                value={spend[cat] || ""}
                onChange={(e) => { setSpend((prev) => ({ ...prev, [cat]: parseInt(e.target.value) || 0 })); setActivePreset(""); }}
                className="w-full border border-border rounded-lg py-2 pr-2 pl-6 font-mono text-sm text-ink bg-white focus:outline-none focus:border-brand transition-colors"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Result */}
      <div className="bg-surface border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-semibold text-ink">{card.name}</div>
            <div className="text-xs text-ink-muted">{card.bank_name}</div>
          </div>
          <div className="text-right">
            <div className={`font-mono text-xl font-bold ${result.net_annual > 0 ? "text-brand" : "text-red-500"}`}>
              {formatINR(result.net_annual)}<span className="text-xs text-ink-muted font-normal">/yr</span>
            </div>
            <div className="text-xs text-ink-muted">net after fee</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {CORE_CATEGORIES.map((cat) => {
            const val = result.breakdown[cat] || 0;
            const maxVal = Math.max(...CORE_CATEGORIES.map((c) => result.breakdown[c] || 0));
            return (
              <div key={cat} className="flex justify-between py-1.5 px-2.5 rounded text-sm">
                <span className="text-ink-muted">{CATEGORY_META[cat].label}</span>
                <span className={`font-mono ${val > 0 && val === maxVal ? "text-brand font-semibold" : "text-ink-body"}`}>
                  {formatINRFull(val)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-border">
          <span className="text-xs py-1 px-2.5 rounded-full bg-white border border-border text-ink-muted">
            Fee: {card.annual_fee === 0 ? "Free" : formatINRFull(card.annual_fee)}
          </span>
          {result.fee_waiver_eligible && (
            <span className="text-xs py-1 px-2.5 rounded-full bg-brand-light border border-brand/20 text-brand font-medium">✓ Fee waiver</span>
          )}
          <span className="text-xs py-1 px-2.5 rounded-full bg-white border border-border text-ink-muted">
            {result.effective_rate.toFixed(1)}% effective
          </span>
        </div>
      </div>
    </div>
  );
}
