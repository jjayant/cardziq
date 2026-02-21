"use client";

import { useState } from "react";
import { DEVALUATIONS, getDevaluedCardSummaries } from "@/data/devaluations";
import { CardDevaluation } from "@/types";
import { formatINRFull } from "@/lib/simulator";

const summaries = getDevaluedCardSummaries();

const SEVERITY_COLORS: Record<string, string> = {
  critical: "bg-red-100 text-red-700",
  major: "bg-red-50 text-red-600",
  moderate: "bg-yellow-50 text-yellow-700",
  minor: "bg-green-bg text-green",
};

export default function DevalBanner() {
  const [modalCardId, setModalCardId] = useState<string | null>(null);

  const modalDevals: CardDevaluation[] = modalCardId
    ? DEVALUATIONS.filter(d => d.card_id === modalCardId)
    : [];

  return (
    <>
      <div className="max-w-[1100px] mx-auto mb-20 md:mb-24 px-5 md:px-12">
        <div className="bg-amber-pale border border-amber/20 rounded-2xl p-7 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6 md:gap-10">
          <div>
            <h3 className="font-serif text-xl md:text-[22px] font-bold text-ink mb-2">
              10+ major devaluations in 2025 alone.
            </h3>
            <p className="text-sm font-light text-ink-2 leading-relaxed">
              Is your card still worth its annual fee? CardzIQ tracks benefit changes across all major cards so your recommendations stay accurate — not based on last year&apos;s terms.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap md:justify-end" role="list" aria-label="Cards with recent devaluations">
            {summaries.map(s => (
              <button
                key={s.card_id}
                role="listitem"
                onClick={() => setModalCardId(s.card_id)}
                className="text-[11px] font-medium py-1.5 px-3 rounded-full bg-amber/10 text-amber border border-amber/25 whitespace-nowrap cursor-pointer hover:bg-amber hover:text-white hover:-translate-y-px transition-all"
              >
                {s.card_name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalCardId && modalDevals.length > 0 && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-fade-up"
          onClick={() => setModalCardId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-[480px] w-full shadow-lg max-h-[80vh] overflow-y-auto animate-slide-up"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="float-right bg-transparent border-none text-xl text-ink-3 cursor-pointer p-1 hover:text-ink"
              onClick={() => setModalCardId(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <h3 className="font-serif text-xl font-bold text-ink mb-1">
              {modalDevals[0].card_name}
            </h3>
            <p className="text-[13px] text-ink-3 mb-5">
              {modalDevals[0].bank_name} · {modalDevals.length} change{modalDevals.length > 1 ? "s" : ""} in 2025
            </p>

            {modalDevals.map(d => (
              <div key={d.id} className="py-3.5 border-b border-rule last:border-b-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[11px] font-semibold tracking-wide uppercase py-0.5 px-2 rounded ${SEVERITY_COLORS[d.severity] || "bg-gray-100 text-gray-600"}`}>
                    {d.severity}
                  </span>
                  <span className="text-[11px] text-ink-3">{d.effective_date}</span>
                </div>
                <p className="text-[13px] text-ink-2 leading-relaxed mb-2">{d.description}</p>
                <div className="flex items-center gap-3 flex-wrap mb-2">
                  <span className="text-xs text-ink-3 line-through">{d.before_value}</span>
                  <span className="text-ink-3">→</span>
                  <span className="text-xs text-red-600 font-semibold">{d.after_value}</span>
                </div>
                <div className="font-mono text-[13px] font-medium text-red-600">
                  Est. annual impact: {formatINRFull(d.estimated_annual_loss_inr)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
