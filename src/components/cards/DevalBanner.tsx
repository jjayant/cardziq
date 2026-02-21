"use client";

import { useState } from "react";
import { getDevaluedCardSummaries } from "@/data/devaluations";
import { DEVALUATIONS } from "@/data/devaluations";
import { formatINRFull } from "@/lib/simulator";

const summaries = getDevaluedCardSummaries();

const SEVERITY_COLORS: Record<string, string> = {
  minor: "bg-yellow-50 text-yellow-700 border-yellow-200",
  moderate: "bg-orange-50 text-orange-700 border-orange-200",
  major: "bg-red-50 text-red-700 border-red-200",
  critical: "bg-red-100 text-red-800 border-red-300",
};

export default function DevalBanner() {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const activeDevals = activeCardId
    ? DEVALUATIONS.filter((d) => d.card_id === activeCardId)
    : [];
  const activeSummary = summaries.find((s) => s.card_id === activeCardId);

  return (
    <>
      <section className="bg-surface border-y border-border py-16 px-6">
        <div className="max-w-content mx-auto md:flex md:items-center md:gap-12">
          <div className="md:w-1/3 mb-8 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-ink tracking-tight mb-3">
              10+ major devaluations in 2025 alone.
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Is your card still worth its annual fee? CardzIQ tracks benefit changes across all major cards so your recommendations stay accurate.
            </p>
          </div>
          <div className="md:w-2/3 flex flex-wrap gap-2">
            {summaries.map((s) => (
              <button
                key={s.card_id}
                onClick={() => setActiveCardId(s.card_id)}
                className="text-sm font-medium py-2 px-4 rounded-lg border border-red-200 bg-red-50 text-red-700 cursor-pointer hover:bg-red-100 transition-colors"
              >
                {s.card_name}
                <span className="ml-1.5 text-xs opacity-70">-{formatINRFull(s.total_loss)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeCardId && activeSummary && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveCardId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-xl max-w-[560px] w-full max-h-[80vh] overflow-y-auto shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">{activeSummary.card_name}</h3>
                <p className="text-sm text-ink-muted">{activeSummary.bank_name} · {activeSummary.change_count} changes</p>
              </div>
              <button
                onClick={() => setActiveCardId(null)}
                className="p-2 text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-4 space-y-4">
              {activeDevals.map((d) => (
                <div key={d.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-xs font-semibold py-1 px-2.5 rounded border ${SEVERITY_COLORS[d.severity]}`}>
                      {d.severity}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {new Date(d.effective_date).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <p className="text-sm text-ink-body mb-3">{d.description}</p>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-ink-muted">Before: </span>
                      <span className="font-medium text-ink">{d.before_value}</span>
                    </div>
                    <span className="text-ink-light">→</span>
                    <div>
                      <span className="text-ink-muted">After: </span>
                      <span className="font-medium text-red-600">{d.after_value}</span>
                    </div>
                  </div>
                  <div className="mt-2 text-sm font-medium text-red-600">
                    Estimated loss: {formatINRFull(d.estimated_annual_loss_inr)}/year
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-6 py-4 bg-surface rounded-b-xl">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-muted">Total estimated annual impact</span>
                <span className="text-lg font-bold text-red-600">-{formatINRFull(activeSummary.total_loss)}/yr</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
