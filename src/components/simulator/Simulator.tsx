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
import { CARD_DETAILS } from "@/data/card-details";

type TabKey = "details" | "rewards" | "benefits" | "verdict" | "proscons";

const TABS: { key: TabKey; label: string }[] = [
  { key: "details", label: "Details" },
  { key: "rewards", label: "Rewards Breakdown" },
  { key: "benefits", label: "Benefits" },
  { key: "verdict", label: "Our Take" },
  { key: "proscons", label: "Pros & Cons" },
];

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
  const [openTabs, setOpenTabs] = useState<Record<string, TabKey | null>>({});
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

  const toggleTab = (cardId: string, tab: TabKey) => {
    setOpenTabs((prev) => ({
      ...prev,
      [cardId]: prev[cardId] === tab ? null : tab,
    }));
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
      <div className="bg-white border border-border rounded-xl p-7 md:p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-ink mb-1.5">Monthly Spend Calculator</h3>
        <p className="text-base text-ink-muted mb-6">Tell us what you spend — we&apos;ll find your best card.</p>

        {/* Presets */}
        <div className="flex gap-2.5 flex-wrap mb-7">
          {SPEND_PRESETS.map((p) => (
            <button
              key={p.key}
              onClick={() => applyPreset(p)}
              className={`text-base font-medium py-2.5 px-5 rounded-lg cursor-pointer transition-all border ${
                activePreset === p.key
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-white text-ink-body hover:border-brand hover:text-brand"
              }`}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        {/* Spend Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
          {CORE_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            return (
              <div key={cat}>
                <label className="text-base font-medium text-ink mb-2 block">{meta.label}</label>
                <div className="relative">
                  <span className="absolute top-1/2 -translate-y-1/2 left-4 text-base text-ink-muted pointer-events-none font-medium">₹</span>
                  <input
                    type="number"
                    value={spend[cat] || ""}
                    onChange={(e) => updateSpend(cat, parseInt(e.target.value) || 0)}
                    className="w-full border border-border rounded-lg py-3 pr-4 pl-9 font-mono text-lg text-ink bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all"
                  />
                </div>
                <input type="range" min={0} max={meta.maxSlider} step={500} value={spend[cat]} onChange={(e) => updateSpend(cat, parseInt(e.target.value))} className="spend-slider mt-2" />
                <div className="flex gap-2 mt-2.5">
                  {quickAmounts[cat].map((amt) => (
                    <button key={amt} onClick={() => updateSpend(cat, amt)}
                      className={`text-sm py-1.5 px-3 rounded border cursor-pointer transition-all ${spend[cat] === amt ? "border-brand bg-brand-light text-brand font-medium" : "border-border bg-surface text-ink-muted hover:border-brand/40"}`}>
                      ₹{amt >= 1000 ? `${amt / 1000}K` : amt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Preview */}
        <div className="bg-surface border border-border rounded-lg p-5 flex items-center justify-between mb-6">
          <div>
            <div className="text-base font-medium text-ink">Best card annual reward</div>
            <div className="text-sm text-ink-muted">Updates as you adjust</div>
          </div>
          <div className={`font-mono text-3xl font-bold ${liveReward > 0 ? "text-brand" : "text-ink-muted"}`}>
            {formatINR(liveReward)}/yr
          </div>
        </div>

        <button onClick={runSimulation} disabled={loading}
          className="w-full py-4 text-lg font-semibold text-white bg-brand rounded-lg cursor-pointer hover:bg-brand-hover transition-colors disabled:opacity-60">
          {loading ? "Calculating..." : "Find My Best Cards →"}
        </button>
      </div>

      {/* FinlyWealth-style Results */}
      {results && (
        <div className="mt-8 space-y-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-ink">{results.length} Cards Ranked</h3>
            <span className="text-sm text-ink-muted">Sorted by net annual rewards</span>
          </div>

          {results.map((r, i) => {
            const detail = CARD_DETAILS[r.card.slug];
            const activeTab = openTabs[r.card.id] || null;

            return (
              <div key={r.card.id} className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                {/* Card Header */}
                <div className="p-5">
                  <div className="flex items-start gap-5">
                    {/* Rank + Card Image */}
                    <div className="flex-shrink-0 relative">
                      <div className="absolute -top-2 -left-2 w-7 h-7 bg-brand text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                        {i + 1}
                      </div>
                      <div className="w-32 h-20 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
                        {detail?.image_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={detail.image_url} alt={r.card.name} className="w-28 h-auto object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        )}
                      </div>
                    </div>

                    {/* Card Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold text-ink">{r.card.bank_name} {r.card.name}</h4>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2">
                        <div>
                          <span className="text-xs text-ink-muted block">Annual Fee</span>
                          <span className="text-base font-semibold text-ink">
                            {r.card.annual_fee === 0 ? "Free" : formatINRFull(r.card.annual_fee)}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-ink-muted block">Gross Rewards</span>
                          <span className="text-base font-semibold text-ink">{formatINRFull(r.gross_annual)}</span>
                        </div>
                        <div>
                          <span className="text-xs text-brand block">Net Annual Rewards</span>
                          <span className={`text-xl font-bold ${r.net_annual > 0 ? "text-brand" : "text-red-500"}`}>
                            {formatINRFull(r.net_annual)}
                          </span>
                          <span className="text-xs text-ink-muted block">fee deducted</span>
                        </div>
                      </div>
                    </div>

                    {/* First Year Value badge */}
                    <div className="hidden sm:block flex-shrink-0">
                      <div className="bg-brand-light text-brand text-sm font-bold py-1.5 px-3 rounded-full">
                        {r.effective_rate.toFixed(1)}% effective
                      </div>
                    </div>
                  </div>

                  {/* Welcome benefit / note */}
                  {(detail?.welcome_benefits?.[0] || r.card.note) && (
                    <div className="mt-3 bg-surface border border-border rounded-lg p-3 text-sm text-ink-body">
                      {detail?.welcome_benefits?.[0] || r.card.note}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-4">
                    {detail?.apply_url ? (
                      <a href={detail.apply_url} target="_blank" rel="noopener noreferrer nofollow"
                        className="flex-1 py-2.5 bg-brand text-white text-center font-semibold text-sm rounded-lg no-underline hover:bg-brand-hover transition-colors">
                        APPLY NOW ↗
                      </a>
                    ) : (
                      <div className="flex-1" />
                    )}
                    <a href={`/cards/${r.card.slug}`}
                      className="flex-1 py-2.5 bg-white border border-border text-ink text-center font-semibold text-sm rounded-lg no-underline hover:bg-surface transition-colors">
                      LEARN MORE
                    </a>
                  </div>
                </div>

                {/* Dropdown Tabs */}
                <div className="border-t border-border">
                  <div className="flex overflow-x-auto">
                    {TABS.map((tab) => {
                      const isActive = activeTab === tab.key;
                      // Only show tabs with content
                      if (tab.key === "benefits" && !detail?.key_benefits?.length) return null;
                      if (tab.key === "verdict" && !detail?.verdict) return null;
                      if (tab.key === "proscons" && !detail?.pros?.length) return null;

                      return (
                        <button
                          key={tab.key}
                          onClick={() => toggleTab(r.card.id, tab.key)}
                          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors border-b-2 ${
                            isActive
                              ? "text-brand border-brand bg-surface"
                              : "text-ink-muted border-transparent hover:text-ink hover:bg-surface/50"
                          }`}
                        >
                          {tab.label}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                            className={`transition-transform ${isActive ? "rotate-180" : ""}`}>
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Content */}
                  {activeTab && (
                    <div className="p-5 border-t border-border bg-white">
                      {/* Details Tab */}
                      {activeTab === "details" && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {[
                              { label: "Network", value: r.card.network },
                              { label: "Tier", value: r.card.tier, capitalize: true },
                              { label: "Reward Type", value: detail?.reward_type || "—", capitalize: true },
                              { label: "Reward Currency", value: detail?.reward_currency_name || "—" },
                              { label: "Joining Fee", value: r.card.joining_fee ? formatINRFull(r.card.joining_fee) : "Free" },
                              { label: "Fee Waiver", value: r.card.annual_fee_waiver_spend ? `At ${formatINRFull(r.card.annual_fee_waiver_spend)} spend` : "N/A" },
                            ].map((item) => (
                              <div key={item.label} className="bg-surface rounded-lg p-3">
                                <div className="text-xs text-ink-muted">{item.label}</div>
                                <div className={`text-sm font-medium text-ink ${item.capitalize ? "capitalize" : ""}`}>{item.value}</div>
                              </div>
                            ))}
                          </div>
                          {detail?.fuel_surcharge_waiver && (
                            <p className="text-sm text-ink-muted">
                              <strong>Fuel surcharge:</strong> {detail.fuel_surcharge_waiver}
                            </p>
                          )}
                          {detail?.lounge_access && (
                            <div>
                              <p className="text-sm font-medium text-ink mb-1">Lounge Access</p>
                              <div className="flex gap-4 text-sm text-ink-body">
                                {detail.lounge_access.domestic_per_quarter && <span>{detail.lounge_access.domestic_per_quarter} domestic/quarter</span>}
                                {detail.lounge_access.international_per_year && <span>{detail.lounge_access.international_per_year} international/year</span>}
                                {detail.lounge_access.program && <span>via {detail.lounge_access.program}</span>}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Rewards Breakdown Tab */}
                      {activeTab === "rewards" && (
                        <div>
                          <table className="w-full">
                            <thead>
                              <tr className="text-xs text-ink-muted uppercase tracking-wider">
                                <th className="text-left py-2 font-medium">Category</th>
                                <th className="text-right py-2 font-medium">Rate</th>
                                <th className="text-right py-2 font-medium">Monthly Spend</th>
                                <th className="text-right py-2 font-medium">Annual Reward</th>
                              </tr>
                            </thead>
                            <tbody>
                              {CORE_CATEGORIES.map((cat) => {
                                const rate = (r.card.rewards[cat] || 0) * 100;
                                const reward = r.breakdown[cat] || 0;
                                const maxReward = Math.max(...CORE_CATEGORIES.map((c) => r.breakdown[c] || 0));
                                return (
                                  <tr key={cat} className="border-t border-border">
                                    <td className="py-2.5 text-sm text-ink">{CATEGORY_META[cat].label}</td>
                                    <td className="py-2.5 text-sm text-right font-mono text-ink-body">{rate.toFixed(rate % 1 === 0 ? 0 : 1)}%</td>
                                    <td className="py-2.5 text-sm text-right font-mono text-ink-muted">{formatINRFull(spend[cat])}</td>
                                    <td className={`py-2.5 text-sm text-right font-mono font-medium ${reward > 0 && reward === maxReward ? "text-brand" : "text-ink-body"}`}>
                                      {formatINRFull(reward)}
                                    </td>
                                  </tr>
                                );
                              })}
                              <tr className="border-t-2 border-ink/10">
                                <td className="py-2.5 text-sm font-semibold text-ink">Total</td>
                                <td />
                                <td className="py-2.5 text-sm text-right font-mono font-medium text-ink">
                                  {formatINRFull(CORE_CATEGORIES.reduce((s, c) => s + (spend[c] || 0), 0))}
                                </td>
                                <td className="py-2.5 text-sm text-right font-mono font-bold text-brand">
                                  {formatINRFull(r.gross_annual)}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="flex gap-3 mt-4 pt-3 border-t border-border text-sm">
                            <span className="text-ink-muted">Gross: <strong className="text-ink">{formatINRFull(r.gross_annual)}</strong></span>
                            <span className="text-ink-muted">Fee: <strong className="text-ink">−{formatINRFull(r.card.annual_fee)}</strong></span>
                            {r.fee_waiver_eligible && <span className="text-brand font-medium">✓ Fee waiver eligible</span>}
                            {r.milestone_eligible && <span className="text-brand font-medium">✓ Milestone: +{formatINRFull(r.card.milestone_bonus || 0)}</span>}
                            <span className="ml-auto font-semibold text-ink">Net: <span className="text-brand">{formatINRFull(r.net_annual)}</span></span>
                          </div>
                        </div>
                      )}

                      {/* Benefits Tab */}
                      {activeTab === "benefits" && detail?.key_benefits && (
                        <div className="space-y-2">
                          {detail.key_benefits.map((b, i) => (
                            <div key={i} className="flex gap-3 py-1.5">
                              <span className="text-brand flex-shrink-0">✓</span>
                              <span className="text-sm text-ink-body">{b}</span>
                            </div>
                          ))}
                          {detail.exclusions && detail.exclusions.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-border">
                              <p className="text-sm text-ink-muted"><strong>Doesn&apos;t earn rewards:</strong> {detail.exclusions.join(", ")}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Our Take Tab */}
                      {activeTab === "verdict" && detail?.verdict && (
                        <div>
                          <p className="text-base text-ink-body leading-relaxed">{detail.verdict}</p>
                          {detail.best_for && detail.best_for.length > 0 && (
                            <div className="mt-4">
                              <p className="text-sm font-medium text-ink mb-2">Best for:</p>
                              <div className="flex flex-wrap gap-2">
                                {detail.best_for.map((b, i) => (
                                  <span key={i} className="text-xs font-medium py-1.5 px-3 rounded-full border border-brand/20 bg-brand-light text-brand">{b}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Pros & Cons Tab */}
                      {activeTab === "proscons" && detail?.pros && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="text-sm font-bold text-brand mb-2">Pros</h5>
                            <div className="space-y-1.5">
                              {detail.pros.map((p, i) => (
                                <div key={i} className="flex gap-2 text-sm"><span className="text-brand">●</span><span className="text-ink-body">{p}</span></div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-red-500 mb-2">Cons</h5>
                            <div className="space-y-1.5">
                              {detail.cons.map((c, i) => (
                                <div key={i} className="flex gap-2 text-sm"><span className="text-red-500">●</span><span className="text-ink-body">{c}</span></div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
