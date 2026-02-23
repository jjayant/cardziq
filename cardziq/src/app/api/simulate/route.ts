import { NextRequest, NextResponse } from "next/server";
import { simulateAllCards } from "@/lib/simulator";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { spend, topN = 5 } = body;

    if (!spend) {
      return NextResponse.json({ error: "Spend profile required" }, { status: 400 });
    }

    const results = simulateAllCards(spend, topN);

    // Log to simulation_runs table for analytics (non-blocking)
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const { createServerClient } = await import("@/lib/supabase");
        const supabase = createServerClient();
        await supabase.from("simulation_runs").insert({
          session_id: request.headers.get("x-session-id") || null,
          spend_online: spend.online || 0,
          spend_food: spend.food || 0,
          spend_grocery: spend.grocery || 0,
          spend_fuel: spend.fuel || 0,
          spend_utilities: spend.utilities || 0,
          spend_upi: spend.upi || 0,
          result_card_1_id: results[0]?.card.id || null,
          result_card_1_net: Math.round(results[0]?.net_annual || 0),
          result_card_2_id: results[1]?.card.id || null,
          result_card_2_net: Math.round(results[1]?.net_annual || 0),
          result_card_3_id: results[2]?.card.id || null,
          result_card_3_net: Math.round(results[2]?.net_annual || 0),
        });
      } catch (logErr) {
        // Don't fail the response if logging fails
        console.error("[Simulate Log Error]", logErr);
      }
    }

    return NextResponse.json({
      results: results.map((r) => ({
        card_id: r.card.id,
        card_name: r.card.name,
        bank_name: r.card.bank_name,
        card_slug: r.card.slug,
        annual_fee: r.card.annual_fee,
        note: r.card.note,
        gross_annual: r.gross_annual,
        net_annual: r.net_annual,
        effective_rate: r.effective_rate,
        breakdown: r.breakdown,
        fee_waiver_eligible: r.fee_waiver_eligible,
        milestone_eligible: r.milestone_eligible,
      })),
    });
  } catch (err) {
    console.error("[Simulate Error]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
