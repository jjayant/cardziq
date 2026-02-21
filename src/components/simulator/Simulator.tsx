"use client";

import { useState, useMemo } from "react";
import {
  CORE_CATEGORIES,
  CATEGORY_META,
  DEFAULT_SPEND,
  SPEND_PRESETS,
  SpendCategory,
} from "@/types";
import { simulateAllCards, quickBestReward, formatINR, formatINRFull } from "@/lib/simulator";

export default function Simulator() {
  const [spend, setSpend] = useState<Record<SpendCategory, number>>({
    online: DEFAULT_SPEND.online || 15000,
    food: DEFAULT_SPEND.food || 8000,
    grocery: DEFAULT_SPEND.grocery || 10000,
    fuel: DEFAULT_SPEND.fuel || 5000,
    utilities: DEFAULT_SPEND.utilities || 4000,
    upi: DEFAULT_SPEND.upi || 6000,
    travel: 0, dining: 0, rent: 0, insurance: 0, education: 0,
    entertainment: 0, emi: 0, international: 0, other: 0,
  });
  const [activePreset, setActivePreset] = useState("family");
  const [results, setResults] = useState<ReturnType<typeof simulateAllCards> | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const liveReward = useMemo(() => quickBestReward(spend), [spend]);

  const updateSpend = (cat: SpendCategory, value: number) => {
    setSpend((prev) => ({ ...prev, [cat]: value }));
    setActivePreset("");
  };

  const applyPreset = (preset: (typeof SPEND_PRESETS)[number]) => {
    setSpend((prev) => ({ ...prev, ...preset.spend }));
    setActivePreset(preset.key);
    setResults(null);
  };

  const runSimulation = () => {
    setLoading(true);
    setTimeout(() => {
      setResults(simulateAllCards(spend, 5));
      setLoading(false);
    }, 300);
  };

  const quickAmounts: Record<SpendCategory, number[]> = {
    online: [5000, 10000, 20000, 50000],
    food: [3000, 8000, 15000],
    grocery: [5000, 10000, 20000],
    fuel: [3000, 7000, 15000],
    utilities: [2000, 5000, 10000],
    upi: [3000, 8000, 20000],
    travel: [], dining: [], rent: [], insurance: [],
    education: [], entertainment: [], emi: [], international: [], other: [],
  };

  return (
    <div>
      {/* Simulator Card */}
      <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-ink mb-1">Monthly Spend Calculator</h3>
        <p className="text-sm text-ink-muted mb-5">Tell us what you spend — we&apos;ll find your best card.</p>

        {/* Presets */}
        <div className="flex gap-2 flex-wrap mb-6">
          {SPEND_PRESETS.map((p) => (
            <button
              key={p.key}
              onClick={() => applyPreset(p)}
              className={`text-sm font-medium py-2 px-4 rounded-lg cursor-pointer transition-all border ${
                activePreset === p.key
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-white text-ink-body hover:border-brand hover:text-brand"
              }`}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        {/* Spend Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          {CORE_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            return (
              <div key={cat}>
                <label className="text-sm font-medium text-ink mb-1.5 block">
                  {meta.label}
                </label>
                <div className="relative">
                  <span className="absolute top-1/2 -translate-y-1/2 left-3 text-sm text-ink-muted pointer-events-none font-medium">₹</span>
                  <input
                    type="number"
                    value={spend[cat] || ""}
                    onChange={(e) => updateSpend(cat, parseInt(e.target.value) || 0)}
                    className="w-full border border-border rounded-lg py-2.5 pr-3 pl-7 font-mono text-base text-ink bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all"
                    aria-label={`Monthly ${meta.label} spend`}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={meta.maxSlider}
                  step={500}
                  value={spend[cat]}
                  onChange={(e) => updateSpend(cat, parseInt(e.target.value))}
                  className="spend-slider mt-1"
                />
                <div className="flex gap-1.5 mt-2">
                  {quickAmounts[cat].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => updateSpend(cat, amt)}
                      className={`text-xs py-1 px-2.5 rounded border cursor-pointer transition-all ${
                        spend[cat] === amt
                          ? "border-brand bg-brand-light text-brand font-medium"
                          : "border-border bg-surface text-ink-muted hover:border-brand/40"
                      }`}
                    >
                      ₹{amt >= 1000 ? `${amt / 1000}K` : amt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Preview */}
        <div className="bg-surface border border-border rounded-lg p-4 flex items-center justify-between mb-5">
          <div>
            <div className="text-sm font-medium text-ink">Best card annual reward</div>
            <div className="text-xs text-ink-muted">Updates as you adjust</div>
          </div>
          <div className={`font-mono text-2xl font-bold ${liveReward > 0 ? "text-brand" : "text-ink-muted"}`}>
            {formatINR(liveReward)}/yr
          </div>
        </div>

        {/* Calculate Button */}
        <button
          onClick={runSimulation}
          disabled={loading}
          className="w-full py-3.5 text-base font-semibold text-white bg-brand rounded-lg cursor-pointer hover:bg-brand-hover transition-colors disabled:opacity-60"
        >
          {loading ? "Calculating..." : "Find My Best Cards →"}
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="mt-6 space-y-3">
          <h3 className="text-lg font-bold text-ink">Your Top {results.length} Cards</h3>
          {results.map((r, i) => {
            const isExpanded = expandedCard === r.card.id;
            return (
              <div
                key={r.card.id}
                className="bg-white border border-border rounded-xl overflow-hidden shadow-sm hover:shadow transition-shadow"
              >
                <button
                  onClick={() => setExpandedCard(isExpanded ? null : r.card.id)}
                  className="w-full px-5 py-4 flex items-center justify-between cursor-pointer bg-white hover:bg-surface/50 transition-colors text-left"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-brand w-8">#{i + 1}</span>
                    <div>
                      <div className="text-base font-semibold text-ink">{r.card.name}</div>
                      <div className="text-sm text-ink-muted">{r.card.bank_name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`font-mono text-xl font-bold ${r.net_annual > 0 ? "text-brand" : "text-red-500"}`}>
                        {formatINR(r.net_annual)}<span className="text-xs text-ink-muted font-normal">/yr</span>
                      </div>
                      <div className="text-xs text-ink-muted">{r.effective_rate.toFixed(1)}% effective</div>
                    </div>
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" strokeLinecap="round"
                      className={`text-ink-light transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-border">
                    <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                      {CORE_CATEGORIES.map((cat) => {
                        const val = r.breakdown[cat] || 0;
                        const maxVal = Math.max(...CORE_CATEGORIES.map((c) => r.breakdown[c] || 0));
                        return (
                          <div key={cat} className="flex justify-between py-2 px-3 bg-surface rounded">
                            <span className="text-sm text-ink-muted">{CATEGORY_META[cat].label}</span>
                            <span className={`font-mono text-sm font-medium ${val > 0 && val === maxVal ? "text-brand" : "text-ink-body"}`}>
                              {formatINRFull(val)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs py-1.5 px-3 rounded-full bg-surface border border-border text-ink-muted">
                        Annual fee: {r.card.annual_fee === 0 ? "Free" : formatINRFull(r.card.annual_fee)}
                      </span>
                      <span className="text-xs py-1.5 px-3 rounded-full bg-surface border border-border text-ink-muted">
                        Gross: {formatINRFull(r.gross_annual)}
                      </span>
                      {r.fee_waiver_eligible && (
                        <span className="text-xs py-1.5 px-3 rounded-full bg-brand-light border border-brand/20 text-brand font-medium">
                          ✓ Fee waiver eligible
                        </span>
                      )}
                      {r.milestone_eligible && (
                        <span className="text-xs py-1.5 px-3 rounded-full bg-brand-light border border-brand/20 text-brand font-medium">
                          ✓ Milestone bonus: {formatINRFull(r.card.milestone_bonus || 0)}
                        </span>
                      )}
                    </div>
                    {r.card.note && (
                      <p className="text-sm text-ink-muted mt-3 italic">{r.card.note}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
