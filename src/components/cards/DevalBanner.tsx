"use client";

import { useState, useMemo } from "react";
import { getDevaluedCardSummaries, DEVALUATIONS } from "@/data/devaluations";
import { CARDS } from "@/data/cards";
import { formatINRFull } from "@/lib/simulator";

const summaries = getDevaluedCardSummaries().sort((a, b) => b.total_loss - a.total_loss);
const totalLoss = summaries.reduce((s, c) => s + c.total_loss, 0);
const totalChanges = summaries.reduce((s, c) => s + c.change_count, 0);
const uniqueBanks = new Set(summaries.map((s) => s.bank_name)).size;
const maxLoss = summaries[0]?.total_loss || 1;

// Build a searchable list: all cards from CARDS + devaluation-only cards
const ALL_SEARCHABLE_CARDS = (() => {
  const cards = CARDS.filter((c) => !c.discontinued).map((c) => ({
    id: c.id,
    name: `${c.bank_name} ${c.name}`,
    bank: c.bank_name,
    slug: c.slug,
  }));
  // Add devalued cards not in CARDS
  for (const s of summaries) {
    if (!cards.find((c) => c.id === s.card_id)) {
      cards.push({ id: s.card_id, name: `${s.bank_name} ${s.card_name}`, bank: s.bank_name, slug: s.card_id });
    }
  }
  return cards.sort((a, b) => a.name.localeCompare(b.name));
})();

const SEV_DOT: Record<string, string> = { critical: "bg-red-500", major: "bg-red-500", moderate: "bg-orange-400", minor: "bg-yellow-400" };
const SEV_BADGE: Record<string, string> = { critical: "bg-red-100 text-red-700", major: "bg-orange-100 text-orange-700", moderate: "bg-yellow-100 text-yellow-700", minor: "bg-gray-100 text-gray-500" };
const SEV_BAR: Record<string, string> = { critical: "from-red-500 to-red-600", major: "from-red-400 to-red-500", moderate: "from-orange-400 to-orange-500", minor: "from-yellow-400 to-yellow-500" };

export default function DevalBanner() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredCards = useMemo(() => {
    if (!searchQuery.trim()) return ALL_SEARCHABLE_CARDS.slice(0, 8);
    const q = searchQuery.toLowerCase();
    return ALL_SEARCHABLE_CARDS.filter((c) => c.name.toLowerCase().includes(q) || c.bank.toLowerCase().includes(q)).slice(0, 8);
  }, [searchQuery]);

  // Get devaluation data for selected card
  const selectedDevals = useMemo(() => {
    if (!selectedCard) return null;
    const devals = DEVALUATIONS.filter((d) => d.card_id === selectedCard);
    if (devals.length === 0) return "safe";
    const total = devals.reduce((sum, d) => sum + d.estimated_annual_loss_inr, 0);
    return { devals, total };
  }, [selectedCard]);

  const selectedCardName = ALL_SEARCHABLE_CARDS.find((c) => c.id === selectedCard)?.name || "";

  return (
    <section className="bg-white py-16 md:py-20 px-6" id="devaluations">
      <div className="max-w-content mx-auto">

        {/* Alert Banner */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-5 mb-10">
          <div className="flex-shrink-0 w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-ink mb-1">Your card may have lost value in 2025</h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Banks quietly cut rewards, raised fees, and removed lounge access across {summaries.length} major cards this year. Most cardholders never noticed.
            </p>
          </div>
          <a href="#deval-search" className="flex-shrink-0 py-3 px-6 bg-red-600 text-white text-base font-semibold rounded-lg no-underline hover:bg-red-700 transition-colors">
            Check your card
          </a>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden mb-12">
          {[
            { num: `₹${Math.round(totalLoss / 1000)}K+`, label: "Total value lost" },
            { num: String(summaries.length), label: "Cards affected" },
            { num: String(totalChanges), label: "Benefit changes" },
            { num: String(uniqueBanks), label: "Banks involved" },
          ].map((s) => (
            <div key={s.label} className="bg-surface py-6 px-4 text-center">
              <div className="text-3xl font-bold font-mono text-red-600">{s.num}</div>
              <div className="text-sm text-ink-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* === SEARCH YOUR CARD === */}
        <div id="deval-search" className="bg-surface border border-border rounded-xl p-6 md:p-8 mb-12">
          <h3 className="text-lg font-bold text-ink mb-1">Check if your card was devalued</h3>
          <p className="text-sm text-ink-muted mb-5">Search for your credit card to see if it lost value in 2025.</p>

          {/* Search Input */}
          <div className="relative max-w-[480px]">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-light" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setDropdownOpen(true); setSelectedCard(null); }}
                onFocus={() => setDropdownOpen(true)}
                placeholder="Type your card name or bank..."
                className="w-full border border-border rounded-lg py-3.5 pl-11 pr-4 text-base text-ink bg-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all"
              />
            </div>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-lg z-30 max-h-[280px] overflow-y-auto">
                {filteredCards.length > 0 ? (
                  filteredCards.map((card) => {
                    const isDevalued = summaries.some((s) => s.card_id === card.id);
                    return (
                      <button
                        key={card.id}
                        onClick={() => {
                          setSelectedCard(card.id);
                          setSearchQuery(card.name);
                          setDropdownOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-4 py-3 text-left cursor-pointer hover:bg-surface transition-colors border-b border-border last:border-0"
                      >
                        <div>
                          <div className="text-sm font-medium text-ink">{card.name}</div>
                          <div className="text-xs text-ink-muted">{card.bank}</div>
                        </div>
                        {isDevalued && (
                          <span className="text-xs font-semibold py-0.5 px-2 rounded bg-red-100 text-red-600">Devalued</span>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <div className="px-4 py-4 text-sm text-ink-muted">No cards found matching &ldquo;{searchQuery}&rdquo;</div>
                )}
              </div>
            )}
          </div>

          {/* Result */}
          {selectedCard && selectedDevals && (
            <div className="mt-6">
              {selectedDevals === "safe" ? (
                <div className="bg-brand-light border border-brand/20 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">✅</span>
                    <h4 className="text-lg font-bold text-brand">{selectedCardName} — No devaluations found</h4>
                  </div>
                  <p className="text-sm text-ink-muted">
                    This card hasn&apos;t been devalued in 2025 based on our tracking. That&apos;s great news!
                    Use our calculator to check if you&apos;re getting the most from it.
                  </p>
                  <a href="#calculator" className="inline-block mt-3 text-sm font-semibold text-brand hover:underline no-underline">
                    Check your rewards →
                  </a>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">⚠️</span>
                    <div>
                      <h4 className="text-lg font-bold text-red-700">{selectedCardName}</h4>
                      <p className="text-sm text-red-600">Lost approximately <strong className="font-mono">{formatINRFull(selectedDevals.total)}/year</strong> in value</p>
                    </div>
                  </div>
                  <div className="space-y-3 mt-4">
                    {selectedDevals.devals.map((d) => (
                      <div key={d.id} className="bg-white rounded-lg p-4 border border-red-100">
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <span className={`text-[11px] font-semibold py-0.5 px-2 rounded ${SEV_BADGE[d.severity]}`}>{d.severity}</span>
                          <span className="text-ink-muted">{new Date(d.effective_date).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm mb-1.5">
                          <span className="text-ink-muted line-through">{d.before_value}</span>
                          <span className="text-red-500">→</span>
                          <span className="text-red-600 font-semibold">{d.after_value}</span>
                        </div>
                        <p className="text-sm text-ink-muted">{d.description}</p>
                      </div>
                    ))}
                  </div>
                  <a href="#calculator" className="inline-flex items-center gap-2 mt-4 py-2.5 px-5 bg-brand text-white text-sm font-semibold rounded-lg no-underline hover:bg-brand-hover transition-colors">
                    Find a better card →
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Two Columns: Chart + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left: Bar Chart */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-6">Annual value lost per card</div>
            <div className="space-y-3.5">
              {summaries.map((s) => {
                const pct = Math.max(15, (s.total_loss / maxLoss) * 100);
                return (
                  <div key={s.card_id} className="flex items-center gap-3">
                    <div className="w-[130px] text-sm font-medium text-ink text-right flex-shrink-0 truncate">{s.card_name}</div>
                    <div className="flex-1 h-9 bg-gray-100 rounded-md overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${SEV_BAR[s.severity] || SEV_BAR.moderate} rounded-md flex items-center justify-end pr-2.5`}
                        style={{ width: `${pct}%` }}
                      >
                        <span className="text-xs font-bold font-mono text-white whitespace-nowrap">-{formatINRFull(s.total_loss)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Expandable Timeline */}
          <div>
            <div className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-6">What changed</div>
            <div className="space-y-2.5">
              {summaries.map((s) => {
                const isActive = activeId === s.card_id;
                const devals = DEVALUATIONS.filter((d) => d.card_id === s.card_id);
                return (
                  <div key={s.card_id} className={`border rounded-xl overflow-hidden transition-colors ${isActive ? "border-gray-300 bg-white" : "border-border bg-white hover:border-gray-300"}`}>
                    <button
                      onClick={() => setActiveId(isActive ? null : s.card_id)}
                      className="w-full flex items-center justify-between px-4 py-3.5 cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${SEV_DOT[s.severity]}`} />
                        <span className="text-sm font-semibold text-ink truncate">{s.card_name}</span>
                        <span className="text-xs text-ink-light hidden sm:inline">{s.bank_name}</span>
                      </div>
                      <div className="flex items-center gap-2.5 flex-shrink-0">
                        <span className={`text-[11px] font-semibold py-0.5 px-2 rounded ${SEV_BADGE[s.severity]}`}>{s.severity}</span>
                        <span className="text-sm font-bold font-mono text-red-600">-{formatINRFull(s.total_loss)}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                          className={`text-ink-light transition-transform ${isActive ? "rotate-180" : ""}`}>
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </button>

                    {isActive && (
                      <div className="px-4 pb-4 pt-0 ml-[18px] border-t border-border">
                        {devals.map((d) => (
                          <div key={d.id} className="mt-3">
                            <div className="flex items-center gap-2 text-sm mb-1.5">
                              <span className="text-ink-muted line-through">{d.before_value}</span>
                              <span className="text-red-500">→</span>
                              <span className="text-red-600 font-semibold">{d.after_value}</span>
                            </div>
                            <p className="text-sm text-ink-muted leading-relaxed">{d.description}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a href="#calculator" className="inline-flex items-center gap-2 py-3.5 px-8 bg-brand text-white text-base font-semibold rounded-lg no-underline hover:bg-brand-hover transition-colors">
            Check if your card is still worth it
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
        </div>

      </div>
    </section>
  );
}
