"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import {
  CORE_CATEGORIES,
  CATEGORY_META,
  DEFAULT_SPEND,
  SPEND_PRESETS,
  SpendCategory,
} from "@/types";
import { simulateAllCards, simulateCard, quickBestCard, formatINR, formatINRFull } from "@/lib/simulator";
import { CARD_DETAILS } from "@/data/card-details";
import { CARDS } from "@/data/cards";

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
    rent: DEFAULT_SPEND.rent || 0,
    education: DEFAULT_SPEND.education || 0,
    travel: 0, dining: 0, insurance: 0,
    entertainment: 0, emi: 0, international: 0, other: 0,
  });
  const [activePreset, setActivePreset] = useState("family");
  const [results, setResults] = useState<ReturnType<typeof simulateAllCards> | null>(null);
  const [openTabs, setOpenTabs] = useState<Record<string, TabKey | null>>({});
  const [loading, setLoading] = useState(false);

  // Live comparison toast
  const prevBestRef = useRef<string>("");
  const [toast, setToast] = useState<string>("");
  const toastTimeout = useRef<NodeJS.Timeout | null>(null);

  // Sticky CTA
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);

  const liveBest = useMemo(() => quickBestCard(spend), [spend]);

  // Toast: show when best card changes
  useEffect(() => {
    if (!liveBest) return;
    if (prevBestRef.current && prevBestRef.current !== liveBest.name) {
      setToast(`↗ Now: ${liveBest.name}`);
      if (toastTimeout.current) clearTimeout(toastTimeout.current);
      toastTimeout.current = setTimeout(() => setToast(""), 3000);
    }
    prevBestRef.current = liveBest.name;
  }, [liveBest]);

  // Sticky CTA on mobile
  useEffect(() => {
    if (!ctaRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCta(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(ctaRef.current);
    return () => observer.disconnect();
  }, []);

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
      setTimeout(() => {
        document.getElementById("sim-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 300);
  };

  const toggleTab = (cardId: string, tab: TabKey) => {
    setOpenTabs((prev) => ({ ...prev, [cardId]: prev[cardId] === tab ? null : tab }));
  };

  const quickAmounts: Record<string, number[]> = {
    online: [5000, 10000, 20000, 50000],
    food: [3000, 8000, 15000],
    grocery: [5000, 10000, 20000],
    fuel: [3000, 7000, 15000],
    utilities: [2000, 5000, 10000],
    upi: [3000, 8000, 20000],
    rent: [10000, 25000, 50000],
    education: [5000, 15000, 30000],
  };

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-10 lg:items-start">
      {/* Left: Sticky Calculator */}
      <div className="lg:sticky lg:top-6">
        <div className="bg-white border border-border rounded-xl p-7 md:p-8 shadow-sm relative">
        <h3 className="text-2xl font-bold text-ink mb-1.5">Monthly Spend Calculator</h3>
        <p className="text-base text-ink-muted mb-6">Tell us what you spend — we&apos;ll find your best card.</p>

        {/* Presets */}
        <div className="flex gap-2.5 flex-wrap mb-7">
          {SPEND_PRESETS.map((p) => (
            <button key={p.key} onClick={() => applyPreset(p)}
              className={`text-base font-medium py-2.5 px-5 rounded-lg cursor-pointer transition-all border ${
                activePreset === p.key ? "border-brand bg-brand text-white" : "border-border bg-white text-ink-body hover:border-brand hover:text-brand"
              }`}>
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        {/* Spend Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
          {CORE_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            const isDevalued = cat === "rent" || cat === "education" || cat === "fuel";
            return (
              <div key={cat}>
                <label className="text-base font-medium text-ink mb-2 flex items-center gap-2">
                  {meta.label}
                  {isDevalued && (
                    <span className="text-xs font-medium py-0.5 px-2 rounded bg-amber-50 border border-amber-200 text-amber-700">
                      {cat === "fuel" ? "Most cards: 0%" : "Often excluded"}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute top-1/2 -translate-y-1/2 left-4 text-base text-ink-muted pointer-events-none font-medium">₹</span>
                  <input type="number" value={spend[cat] || ""} onChange={(e) => updateSpend(cat, parseInt(e.target.value) || 0)}
                    className="w-full border border-border rounded-lg py-3 pr-4 pl-9 font-mono text-lg text-ink bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all" />
                </div>
                <input type="range" min={0} max={meta.maxSlider} step={500} value={spend[cat]} onChange={(e) => updateSpend(cat, parseInt(e.target.value))} className="spend-slider mt-2" />
                <div className="flex gap-2 mt-2.5">
                  {(quickAmounts[cat] || []).map((amt) => (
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
        <div className="bg-surface border border-border rounded-lg p-5 flex items-center justify-between mb-6 relative">
          <div>
            <div className="text-base font-medium text-ink">{liveBest ? liveBest.name : "Best card annual reward"}</div>
            <div className="text-sm text-ink-muted">Updates as you adjust</div>
          </div>
          <div className={`font-mono text-3xl font-bold ${liveBest && liveBest.reward > 0 ? "text-brand" : "text-ink-muted"}`}>
            {formatINR(liveBest?.reward || 0)}/yr
          </div>
          {toast && (
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-ink text-white text-sm font-medium py-2 px-4 rounded-lg shadow-lg whitespace-nowrap z-20" style={{ animation: "fadeInUp 0.3s ease" }}>
              {toast}
            </div>
          )}
        </div>

        <button ref={ctaRef} onClick={runSimulation} disabled={loading}
          className="w-full py-4 text-lg font-semibold text-white bg-brand rounded-lg cursor-pointer hover:bg-brand-hover transition-colors disabled:opacity-60">
          {loading ? "Calculating..." : "Find My Best Cards →"}
        </button>
      </div>

      {/* Sticky Mobile CTA */}
      {showStickyCta && !results && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-sm border-t border-border z-50 md:hidden">
          <button onClick={runSimulation} disabled={loading}
            className="w-full py-4 text-lg font-semibold text-white bg-brand rounded-lg cursor-pointer hover:bg-brand-hover transition-colors disabled:opacity-60 shadow-lg">
            {loading ? "Calculating..." : `Find My Best Cards → ${liveBest ? formatINR(liveBest.reward) + "/yr" : ""}`}
          </button>
        </div>
      )}
      </div>{/* end sticky left column */}

      {/* Right: Results */}
      {results ? (
        <div id="sim-results" className="space-y-5 mt-8 lg:mt-0">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-bold text-ink">{results.length} Cards Ranked</h3>
            <span className="text-sm text-ink-muted">Sorted by net annual rewards</span>
          </div>

          {results.map((r, i) => {
            const detail = CARD_DETAILS[r.card.slug];
            const activeTab = openTabs[r.card.id] || null;
            return (
              <div key={r.card.id} className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                <div className="p-5">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 relative">
                      <div className="absolute -top-2 -left-2 w-7 h-7 bg-brand text-white rounded-full flex items-center justify-center text-xs font-bold z-10">{i + 1}</div>
                      <div className="w-[120px] h-[76px] rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden p-2">
                        {detail?.image_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={detail.image_url} alt={r.card.name} className="max-w-full max-h-full object-contain"
                            loading="lazy" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold text-ink">{r.card.bank_name} {r.card.name}</h4>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2">
                        <div>
                          <span className="text-xs text-ink-muted block">Annual Fee</span>
                          <span className="text-base font-semibold text-ink">{r.card.annual_fee === 0 ? "Free" : formatINRFull(r.card.annual_fee)}</span>
                        </div>
                        <div>
                          <span className="text-xs text-ink-muted block">Gross Rewards</span>
                          <span className="text-base font-semibold text-ink">{formatINRFull(r.gross_annual)}</span>
                        </div>
                        <div>
                          <span className="text-xs text-brand block">Net Annual Rewards</span>
                          <span className={`text-xl font-bold ${r.net_annual > 0 ? "text-brand" : "text-red-500"}`}>{formatINRFull(r.net_annual)}</span>
                          <span className="text-xs text-ink-muted block">fee deducted</span>
                        </div>
                      </div>
                    </div>
                    <div className="hidden sm:block flex-shrink-0">
                      <div className="bg-brand-light text-brand text-sm font-bold py-1.5 px-3 rounded-full">{r.effective_rate.toFixed(1)}% effective</div>
                    </div>
                  </div>

                  {(detail?.welcome_benefits?.[0] || r.card.note) && (
                    <div className="mt-3 bg-surface border border-border rounded-lg p-3 text-sm text-ink-body">{detail?.welcome_benefits?.[0] || r.card.note}</div>
                  )}

                  <div className="flex gap-3 mt-4">
                    {detail?.apply_url ? (
                      <a href={detail.apply_url} target="_blank" rel="noopener noreferrer nofollow sponsored"
                        className="flex-1 py-2.5 bg-brand text-white text-center font-semibold text-sm rounded-lg no-underline hover:bg-brand-hover transition-colors">
                        Check Eligibility ↗
                      </a>
                    ) : <div className="flex-1" />}
                    <a href={`/cards/${r.card.slug}`}
                      className="flex-1 py-2.5 bg-white border border-border text-ink text-center font-semibold text-sm rounded-lg no-underline hover:bg-surface transition-colors">
                      Full Review
                    </a>
                  </div>
                </div>

                <div className="border-t border-border">
                  <div className="flex overflow-x-auto">
                    {TABS.map((tab) => {
                      const isActive = activeTab === tab.key;
                      if (tab.key === "benefits" && !detail?.key_benefits?.length) return null;
                      if (tab.key === "verdict" && !detail?.verdict) return null;
                      if (tab.key === "proscons" && !detail?.pros?.length) return null;
                      return (
                        <button key={tab.key} onClick={() => toggleTab(r.card.id, tab.key)}
                          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors border-b-2 ${
                            isActive ? "text-brand border-brand bg-surface" : "text-ink-muted border-transparent hover:text-ink hover:bg-surface/50"
                          }`}>
                          {tab.label}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                            className={`transition-transform ${isActive ? "rotate-180" : ""}`}><polyline points="6 9 12 15 18 9" /></svg>
                        </button>
                      );
                    })}
                  </div>

                  {activeTab && (
                    <div className="p-5 border-t border-border bg-white">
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
                          {detail?.fuel_surcharge_waiver && <p className="text-sm text-ink-muted"><strong>Fuel surcharge:</strong> {detail.fuel_surcharge_waiver}</p>}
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

                      {activeTab === "rewards" && (
                        <div>
                          <table className="w-full">
                            <thead><tr className="text-xs text-ink-muted uppercase tracking-wider">
                              <th className="text-left py-2 font-medium">Category</th>
                              <th className="text-right py-2 font-medium">Rate</th>
                              <th className="text-right py-2 font-medium">Monthly</th>
                              <th className="text-right py-2 font-medium">Annual Reward</th>
                            </tr></thead>
                            <tbody>
                              {CORE_CATEGORIES.map((cat) => {
                                const rate = (r.card.rewards[cat] || 0) * 100;
                                const reward = r.breakdown[cat] || 0;
                                const maxReward = Math.max(...CORE_CATEGORIES.map((c) => r.breakdown[c] || 0));
                                const isExcluded = rate === 0 && spend[cat] > 0;
                                return (
                                  <tr key={cat} className={`border-t border-border ${isExcluded ? "bg-red-50/50" : ""}`}>
                                    <td className="py-2.5 text-sm text-ink">{CATEGORY_META[cat].label}{isExcluded && <span className="ml-1.5 text-xs text-red-500 font-medium">excluded</span>}</td>
                                    <td className={`py-2.5 text-sm text-right font-mono ${isExcluded ? "text-red-400" : "text-ink-body"}`}>{rate.toFixed(rate % 1 === 0 ? 0 : 1)}%</td>
                                    <td className="py-2.5 text-sm text-right font-mono text-ink-muted">{formatINRFull(spend[cat])}</td>
                                    <td className={`py-2.5 text-sm text-right font-mono font-medium ${isExcluded ? "text-red-400" : reward > 0 && reward === maxReward ? "text-brand" : "text-ink-body"}`}>{formatINRFull(reward)}</td>
                                  </tr>
                                );
                              })}
                              <tr className="border-t-2 border-ink/10">
                                <td className="py-2.5 text-sm font-semibold text-ink">Total</td><td />
                                <td className="py-2.5 text-sm text-right font-mono font-medium text-ink">{formatINRFull(CORE_CATEGORIES.reduce((s, c) => s + (spend[c] || 0), 0))}</td>
                                <td className="py-2.5 text-sm text-right font-mono font-bold text-brand">{formatINRFull(r.gross_annual)}</td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="flex gap-3 mt-4 pt-3 border-t border-border text-sm flex-wrap">
                            <span className="text-ink-muted">Gross: <strong className="text-ink">{formatINRFull(r.gross_annual)}</strong></span>
                            <span className="text-ink-muted">Fee: <strong className="text-ink">−{formatINRFull(r.card.annual_fee)}</strong></span>
                            {r.fee_waiver_eligible && <span className="text-brand font-medium">✓ Fee waiver eligible</span>}
                            {r.milestone_eligible && <span className="text-brand font-medium">✓ Milestone: +{formatINRFull(r.card.milestone_bonus || 0)}</span>}
                            <span className="ml-auto font-semibold text-ink">Net: <span className="text-brand">{formatINRFull(r.net_annual)}</span></span>
                          </div>
                        </div>
                      )}

                      {activeTab === "benefits" && detail?.key_benefits && (
                        <div className="space-y-2">
                          {detail.key_benefits.map((b, i) => (
                            <div key={i} className="flex gap-3 py-1.5"><span className="text-brand flex-shrink-0">✓</span><span className="text-sm text-ink-body">{b}</span></div>
                          ))}
                          {detail.exclusions && detail.exclusions.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-border">
                              <p className="text-sm font-medium text-red-600 mb-2">Doesn&apos;t earn rewards on:</p>
                              <div className="space-y-1">
                                {detail.exclusions.map((ex, i) => (
                                  <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">✗</span><span className="text-ink-body">{ex}</span></div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {activeTab === "verdict" && detail?.verdict && (
                        <div>
                          <p className="text-base text-ink-body leading-relaxed">{detail.verdict}</p>
                          {detail.best_for?.length > 0 && (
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
      ) : (
        <div className="hidden lg:block space-y-5 mt-0">
          <PresetRecommendations activePreset={activePreset} spend={spend} />
        </div>
      )}
    </div>
  );
}

// ─── Preset Recommendations (replaces empty right panel) ─────

const PRESET_CARDS: Record<string, { cards: string[]; title: string; subtitle: string }> = {
  student: {
    title: "🎓 Top Picks for Students",
    subtitle: "Low fees, good online & food rewards",
    cards: ["scapia-federal", "idfc-first-wealth", "au-lit", "sbi-cashback", "onecard-metal"],
  },
  young_pro: {
    title: "💼 Top Picks for Young Professionals",
    subtitle: "Balance of rewards, travel perks & fees",
    cards: ["axis-ace", "hdfc-swiggy", "idfc-first-wealth", "icici-amazon-pay", "sbi-cashback"],
  },
  family: {
    title: "👨‍👩‍👧 Top Picks for Families",
    subtitle: "High grocery, utility & overall rewards",
    cards: ["hdfc-infinia-metal", "axis-ace", "icici-amazon-pay", "sbi-cashback", "idfc-first-wealth"],
  },
  traveler: {
    title: "✈️ Top Picks for Travelers",
    subtitle: "Miles, lounge access & travel perks",
    cards: ["hdfc-infinia-metal", "scapia-federal", "axis-ace", "idfc-first-wealth", "icici-amazon-pay"],
  },
  high_spender: {
    title: "💎 Top Picks for High Spenders",
    subtitle: "Premium cards worth the annual fee",
    cards: ["hdfc-infinia-metal", "axis-ace", "hdfc-swiggy", "icici-amazon-pay", "idfc-first-wealth"],
  },
  saver: {
    title: "🪙 Top Picks for Savers",
    subtitle: "Maximum cashback, zero annual fees",
    cards: ["sbi-cashback", "idfc-first-wealth", "scapia-federal", "au-lit", "icici-amazon-pay"],
  },
};

function PresetRecommendations({ activePreset, spend }: { activePreset: string; spend: Record<SpendCategory, number> }) {
  const preset = PRESET_CARDS[activePreset] || PRESET_CARDS.family;
  const cards = preset.cards
    .map((slug) => {
      const card = CARDS.find((c) => c.slug === slug);
      if (!card) return null;
      const detail = CARD_DETAILS[slug];
      const result = simulateCard(card, spend);
      return { card, detail, result };
    })
    .filter(Boolean) as Array<{ card: typeof CARDS[0]; detail: (typeof CARD_DETAILS)[string]; result: ReturnType<typeof simulateCard> }>;

  return (
    <div>
      <div className="mb-5">
        <h3 className="text-xl font-bold text-ink">{preset.title}</h3>
        <p className="text-sm text-ink-muted mt-0.5">{preset.subtitle}</p>
      </div>

      <div className="space-y-3">
        {cards.map((c, i) => (
          <div key={c.card.slug} className="bg-white border border-border rounded-xl p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center text-sm font-bold text-ink-muted">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-semibold text-ink">{c.card.name}</div>
                    <div className="text-sm text-ink-muted">{c.card.bank_name} · {c.card.network}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`font-mono text-xl font-bold ${c.result.net_annual > 0 ? "text-brand" : "text-red-500"}`}>
                      {formatINR(c.result.net_annual)}
                    </div>
                    <div className="text-xs text-ink-muted">per year</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-xs py-1 px-2.5 rounded-full bg-surface border border-border text-ink-muted">
                    {c.card.annual_fee === 0 ? "Lifetime Free" : `₹${(c.card.annual_fee / 1000).toFixed(c.card.annual_fee % 1000 === 0 ? 0 : 1)}K/yr`}
                  </span>
                  <span className="text-xs py-1 px-2.5 rounded-full bg-surface border border-border text-ink-muted">
                    {c.result.effective_rate.toFixed(1)}% effective
                  </span>
                  {c.result.fee_waiver_eligible && (
                    <span className="text-xs py-1 px-2.5 rounded-full bg-brand-light border border-brand/20 text-brand font-medium">✓ Fee waiver</span>
                  )}
                  {c.detail?.best_for?.[0] && (
                    <span className="text-xs py-1 px-2.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                      {c.detail.best_for[0]}
                    </span>
                  )}
                </div>

                <div className="flex gap-3 mt-3">
                  {c.detail?.apply_url && (
                    <a href={c.detail.apply_url} target="_blank" rel="noopener noreferrer nofollow sponsored"
                      className="text-xs font-semibold text-white bg-brand py-1.5 px-3.5 rounded-lg no-underline hover:bg-brand-hover transition-colors">
                      Check Eligibility ↗
                    </a>
                  )}
                  {c.detail && (
                    <a href={`/cards/${c.card.slug}`}
                      className="text-xs font-semibold text-brand border border-brand/30 py-1.5 px-3.5 rounded-lg no-underline hover:bg-brand-light transition-colors">
                      Full Review
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 text-center">
        <p className="text-sm text-ink-muted">
          ← Adjust your spending for personalized results
        </p>
      </div>
    </div>
  );
}
