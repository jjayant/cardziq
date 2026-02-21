"use client";

import { useState, useCallback, useMemo } from "react";
import { CORE_CATEGORIES, CATEGORY_META, SPEND_PRESETS, SpendCategory } from "@/types";
import { simulateAllCards, quickBestReward, formatINR, formatINRFull } from "@/lib/simulator";
import type { SimulationResult } from "@/types";

const QUICK_AMOUNTS: Record<SpendCategory, number[]> = {
  online: [5000, 10000, 20000, 50000],
  food: [3000, 8000, 15000],
  grocery: [5000, 10000, 20000],
  fuel: [3000, 7000, 15000],
  utilities: [2000, 5000, 10000],
  upi: [3000, 8000, 20000],
  travel: [], dining: [], rent: [], insurance: [], education: [],
  entertainment: [], emi: [], international: [], other: [],
};

const SPEND_ICONS: Record<string, JSX.Element> = {
  online: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
  food: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>,
  grocery: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  fuel: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  utilities: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  upi: <svg className="w-3.5 h-3.5 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
};

export default function Simulator() {
  const [spend, setSpend] = useState<Record<SpendCategory, number>>({
    online: 15000, food: 8000, grocery: 10000, fuel: 5000, utilities: 4000, upi: 6000,
    travel: 0, dining: 0, rent: 0, insurance: 0, education: 0, entertainment: 0, emi: 0, international: 0, other: 0,
  });
  const [activePreset, setActivePreset] = useState<string>("family");
  const [results, setResults] = useState<SimulationResult[] | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const bestReward = useMemo(() => quickBestReward(spend), [spend]);

  const updateSpend = useCallback((cat: SpendCategory, value: number) => {
    setSpend(prev => ({ ...prev, [cat]: value }));
    setActivePreset("");
  }, []);

  const applyPreset = useCallback((key: string) => {
    const preset = SPEND_PRESETS.find(p => p.key === key);
    if (!preset) return;
    setSpend(prev => ({ ...prev, ...preset.spend }));
    setActivePreset(key);
  }, []);

  const runSimulation = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const res = simulateAllCards(spend, 5);
      setResults(res);
      setLoading(false);
      setExpandedCard(null);
    }, 350);
  }, [spend]);

  return (
    <div className="bg-white border border-rule rounded-2xl p-6 md:p-8 shadow-md animate-slide-up">
      {/* Header */}
      <div className="text-xs font-semibold tracking-widest uppercase text-ink-3 mb-5">
        Monthly Spend Simulator
      </div>

      {/* Quick Presets */}
      <div className="mb-5">
        <div className="text-[11px] font-medium tracking-wide text-ink-3 mb-2">Quick Profile</div>
        <div className="flex gap-1.5 flex-wrap" role="radiogroup" aria-label="Spending profile presets">
          {SPEND_PRESETS.map(p => (
            <button
              key={p.key}
              onClick={() => applyPreset(p.key)}
              role="radio"
              aria-checked={activePreset === p.key}
              className={`text-xs font-medium py-1.5 px-3 rounded-full border-[1.5px] cursor-pointer transition-all whitespace-nowrap ${
                activePreset === p.key
                  ? "border-amber bg-amber text-white"
                  : "border-rule bg-white text-ink-2 hover:border-amber hover:text-amber hover:bg-amber-pale"
              }`}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Spend Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {CORE_CATEGORIES.map(cat => {
          const meta = CATEGORY_META[cat];
          const quicks = QUICK_AMOUNTS[cat] || [];
          return (
            <div key={cat}>
              <label htmlFor={`spend-${cat}`} className="text-[11px] font-medium tracking-wide text-ink-3 mb-1.5 flex items-center gap-1.5">
                {SPEND_ICONS[cat]}
                {meta.label}
              </label>
              <div className="relative">
                <span className="absolute top-1/2 -translate-y-1/2 left-2.5 text-[13px] font-medium text-ink-3 pointer-events-none">₹</span>
                <input
                  id={`spend-${cat}`}
                  type="number"
                  value={spend[cat] || ""}
                  onChange={e => updateSpend(cat, parseInt(e.target.value) || 0)}
                  min={0}
                  max={meta.maxSlider}
                  step={500}
                  className="w-full border-[1.5px] border-rule rounded-lg py-2.5 pr-3 pl-7 font-mono text-sm text-ink bg-white transition-all focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/10"
                  aria-label={`Monthly ${meta.label} spend in rupees`}
                />
              </div>
              <input
                type="range"
                className="spend-slider"
                min={0}
                max={meta.maxSlider}
                step={500}
                value={spend[cat]}
                onChange={e => updateSpend(cat, parseInt(e.target.value))}
                aria-hidden="true"
              />
              {quicks.length > 0 && (
                <div className="flex gap-1 mt-1.5">
                  {quicks.map(amt => (
                    <button
                      key={amt}
                      onClick={() => updateSpend(cat, amt)}
                      className="font-mono text-[10px] py-0.5 px-2 rounded-xl border border-rule bg-transparent text-ink-3 cursor-pointer hover:border-amber hover:text-amber transition-all"
                    >
                      ₹{amt >= 1000 ? `${amt / 1000}K` : amt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Live Preview */}
      <div className="bg-amber-pale border border-amber/15 rounded-lg py-3 px-4 mb-5 flex items-center justify-between" role="status" aria-live="polite">
        <div>
          <div className="text-xs text-ink-3">Best card annual reward</div>
          <div className="text-[11px] text-ink-3 mt-0.5">Updates as you adjust</div>
        </div>
        <div className={`font-mono text-xl font-medium transition-colors ${bestReward > 0 ? "text-green" : bestReward < 0 ? "text-red-600" : "text-amber"}`}>
          {bestReward !== 0 ? `${formatINR(bestReward)}/yr` : "—"}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={runSimulation}
        disabled={loading}
        className={`w-full py-3.5 bg-ink text-white border-none rounded-xl font-sans text-sm font-medium cursor-pointer transition-all flex items-center justify-center gap-2 ${
          loading ? "opacity-80 pointer-events-none" : "hover:bg-amber hover:-translate-y-px active:translate-y-0"
        }`}
      >
        {loading ? (
          <>
            Calculating...
            <span className="w-4 h-4 border-2 border-transparent border-t-white rounded-full animate-spin" />
          </>
        ) : (
          <>
            Calculate My Best Cards
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </>
        )}
      </button>

      {/* Results */}
      {results && (
        <div className="mt-6">
          <div className="text-[11px] font-semibold tracking-widest uppercase text-ink-3 mb-3">
            Best cards for your spend
          </div>
          <div className="space-y-2">
            {results.map((r, i) => (
              <div key={r.card.id}>
                {/* Result Row */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedCard === r.card.id}
                  onClick={() => setExpandedCard(expandedCard === r.card.id ? null : r.card.id)}
                  onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpandedCard(expandedCard === r.card.id ? null : r.card.id); }}}
                  className={`flex items-center gap-3 py-3 px-4 rounded-xl border-[1.5px] cursor-pointer transition-all animate-fade-up ${
                    i === 0
                      ? "bg-green-bg border-green/20"
                      : "border-transparent hover:border-rule hover:bg-amber-pale"
                  }`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${
                    i === 0 ? "bg-green text-white" : i === 1 ? "bg-ink text-white" : "bg-rule text-ink-2"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-ink">{r.card.name}</div>
                    <div className="text-[11px] text-ink-3 truncate">{r.card.bank_name} · {r.card.note}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`font-mono text-[15px] font-medium ${i === 0 ? "text-green" : "text-ink"}`}>
                      {formatINR(r.net_annual)}
                    </div>
                    <div className="text-[11px] text-ink-3">{r.effective_rate.toFixed(1)}% net</div>
                  </div>
                  <span className={`text-[10px] text-ink-3 transition-transform flex-shrink-0 ${expandedCard === r.card.id ? "rotate-180" : ""}`}>
                    ▾
                  </span>
                </div>

                {/* Expanded Detail */}
                {expandedCard === r.card.id && (
                  <div className="px-4 pb-4 animate-fade-up">
                    <div className="grid grid-cols-2 gap-1.5 mt-2 mb-3">
                      {CORE_CATEGORIES.map(cat => {
                        const val = r.breakdown[cat];
                        const maxVal = Math.max(...CORE_CATEGORIES.map(c => r.breakdown[c]));
                        return (
                          <div key={cat} className="flex justify-between items-center py-1.5 px-2.5 bg-bg rounded-md text-[11px]">
                            <span className="text-ink-3">{CATEGORY_META[cat].label}</span>
                            <span className={`font-mono font-medium ${val > 0 && val === maxVal ? "text-green font-semibold" : "text-ink"}`}>
                              {formatINRFull(val)}/yr
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-medium py-1 px-2.5 rounded-xl bg-bg text-ink-3 border border-rule">
                        Fee: {r.card.annual_fee === 0 ? "Free (LTF)" : formatINRFull(r.card.annual_fee)}
                      </span>
                      <span className="text-[10px] font-medium py-1 px-2.5 rounded-xl bg-bg text-ink-3 border border-rule">
                        Gross: {formatINRFull(r.gross_annual)}
                      </span>
                      {r.fee_waiver_eligible && (
                        <span className="text-[10px] font-medium py-1 px-2.5 rounded-xl bg-green-bg text-green border border-green/20">
                          ✓ Fee waiver eligible
                        </span>
                      )}
                      {r.milestone_eligible && (
                        <span className="text-[10px] font-medium py-1 px-2.5 rounded-xl bg-green-bg text-green border border-green/20">
                          ✓ Milestone bonus: {formatINRFull(r.card.milestone_bonus || 0)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-ink-3 leading-relaxed">
            Click any card for per-category breakdown. Net rewards shown after annual fee deduction.
          </div>
        </div>
      )}
    </div>
  );
}
