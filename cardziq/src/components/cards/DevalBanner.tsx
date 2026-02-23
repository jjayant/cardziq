"use client";

import { useState } from "react";
import { getDevaluedCardSummaries, DEVALUATIONS } from "@/data/devaluations";
import { formatINRFull } from "@/lib/simulator";

const summaries = getDevaluedCardSummaries().sort((a, b) => b.total_loss - a.total_loss);
const totalLoss = summaries.reduce((s, c) => s + c.total_loss, 0);
const totalChanges = summaries.reduce((s, c) => s + c.change_count, 0);
const uniqueBanks = new Set(summaries.map((s) => s.bank_name)).size;
const maxLoss = summaries[0]?.total_loss || 1;

const SEV_DOT: Record<string, string> = {
  critical: "bg-red-500",
  major: "bg-red-500",
  moderate: "bg-orange-400",
  minor: "bg-yellow-400",
};

const SEV_BADGE: Record<string, string> = {
  critical: "bg-red-100 text-red-700",
  major: "bg-orange-100 text-orange-700",
  moderate: "bg-yellow-100 text-yellow-700",
  minor: "bg-gray-100 text-gray-500",
};

const SEV_BAR: Record<string, string> = {
  critical: "from-red-500 to-red-600",
  major: "from-red-400 to-red-500",
  moderate: "from-orange-400 to-orange-500",
  minor: "from-yellow-400 to-yellow-500",
};

export default function DevalBanner() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-content mx-auto">

        {/* Alert Banner */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-5 mb-10">
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-ink mb-1">Your card may have lost value in 2025</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Banks quietly cut rewards, raised fees, and removed lounge access across {summaries.length} major cards this year. Most cardholders never noticed.
            </p>
          </div>
          <a href="#" className="flex-shrink-0 py-2.5 px-5 bg-red-600 text-white text-sm font-semibold rounded-lg no-underline hover:bg-red-700 transition-colors">
            Check your card
          </a>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden mb-10">
          {[
            { num: `₹${Math.round(totalLoss / 1000)}K+`, label: "Total value lost" },
            { num: String(summaries.length), label: "Cards affected" },
            { num: String(totalChanges), label: "Benefit changes" },
            { num: String(uniqueBanks), label: "Banks involved" },
          ].map((s) => (
            <div key={s.label} className="bg-surface py-5 px-4 text-center">
              <div className="text-2xl font-bold font-mono text-red-600">{s.num}</div>
              <div className="text-xs text-ink-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Two Columns: Chart + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left: Bar Chart */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-5">Annual value lost per card</div>
            <div className="space-y-3">
              {summaries.map((s) => {
                const pct = Math.max(15, (s.total_loss / maxLoss) * 100);
                return (
                  <div key={s.card_id} className="flex items-center gap-3">
                    <div className="w-[130px] text-sm font-medium text-ink text-right flex-shrink-0 truncate">{s.card_name}</div>
                    <div className="flex-1 h-8 bg-gray-100 rounded-md overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${SEV_BAR[s.severity] || SEV_BAR.moderate} rounded-md flex items-center justify-end pr-2.5`}
                        style={{ width: `${pct}%` }}
                      >
                        <span className="text-xs font-bold font-mono text-white whitespace-nowrap">
                          -{formatINRFull(s.total_loss)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Expandable Timeline */}
          <div>
            <div className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-5">What changed</div>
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
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${SEV_DOT[s.severity]}`} />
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
        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center gap-2 py-3 px-6 bg-brand text-white text-sm font-semibold rounded-lg no-underline hover:bg-brand-hover transition-colors">
            Check if your card is still worth it
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
        </div>

      </div>
    </section>
  );
}
