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
    <div className="bg-white border border-rule rounded-xl p-5">
      {/* Presets */}
      <div className="flex gap-1.5 flex-wrap mb-4">
        {SPEND_PRESETS.map((p) => (
          <button
            key={p.key}
            onClick={() => {
              setSpend((prev) => ({ ...prev, ...p.spend }));
              setActivePreset(p.key);
            }}
            className={`text-xs font-medium py-1.5 px-3 rounded-full border-[1.5px] cursor-pointer transition-all ${
              activePreset === p.key
                ? "border-amber bg-amber text-white"
                : "border-rule bg-white text-ink-2 hover:border-amber"
            }`}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>

      {/* Compact spend inputs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
        {CORE_CATEGORIES.map((cat) => (
          <div key={cat}>
            <label className="text-[10px] font-medium text-ink-3 mb-0.5 block">
              {CATEGORY_META[cat].label}
            </label>
            <div className="relative">
              <span className="absolute top-1/2 -translate-y-1/2 left-2 text-[12px] text-ink-3 pointer-events-none">₹</span>
              <input
                type="number"
                value={spend[cat] || ""}
                onChange={(e) => {
                  setSpend((prev) => ({ ...prev, [cat]: parseInt(e.target.value) || 0 }));
                  setActivePreset("");
                }}
                className="w-full border border-rule rounded-lg py-2 pr-2 pl-5 font-mono text-xs text-ink bg-white focus:outline-none focus:border-amber transition-colors"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Result */}
      <div className="bg-bg border border-rule rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs font-medium text-ink">{card.name}</div>
            <div className="text-[11px] text-ink-3">{card.bank_name}</div>
          </div>
          <div className="text-right">
            <div className={`font-mono text-xl font-medium ${result.net_annual > 0 ? "text-green" : "text-red-600"}`}>
              {formatINR(result.net_annual)}<span className="text-xs text-ink-3">/yr</span>
            </div>
            <div className="text-[11px] text-ink-3">net after fee</div>
          </div>
        </div>

        {/* Per-category breakdown */}
        <div className="grid grid-cols-2 gap-1">
          {CORE_CATEGORIES.map((cat) => {
            const val = result.breakdown[cat] || 0;
            const maxVal = Math.max(...CORE_CATEGORIES.map((c) => result.breakdown[c] || 0));
            return (
              <div key={cat} className="flex justify-between py-1 px-2 rounded text-[11px]">
                <span className="text-ink-3">{CATEGORY_META[cat].label}</span>
                <span className={`font-mono ${val > 0 && val === maxVal ? "text-green font-semibold" : "text-ink"}`}>
                  {formatINRFull(val)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Meta pills */}
        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-rule">
          <span className="text-[10px] py-0.5 px-2 rounded-full bg-white border border-rule text-ink-3">
            Gross: {formatINRFull(result.gross_annual)}
          </span>
          <span className="text-[10px] py-0.5 px-2 rounded-full bg-white border border-rule text-ink-3">
            Fee: {card.annual_fee === 0 ? "Free" : formatINRFull(card.annual_fee)}
          </span>
          {result.fee_waiver_eligible && (
            <span className="text-[10px] py-0.5 px-2 rounded-full bg-green-bg border border-green/20 text-green">
              ✓ Fee waiver
            </span>
          )}
          {result.milestone_eligible && (
            <span className="text-[10px] py-0.5 px-2 rounded-full bg-green-bg border border-green/20 text-green">
              ✓ Milestone: {formatINRFull(card.milestone_bonus || 0)}
            </span>
          )}
          <span className="text-[10px] py-0.5 px-2 rounded-full bg-white border border-rule text-ink-3">
            {result.effective_rate.toFixed(1)}% effective
          </span>
        </div>
      </div>
    </div>
  );
}
