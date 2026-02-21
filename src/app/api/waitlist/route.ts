import { NextRequest, NextResponse } from "next/server";

/* export async function GET() {
  // Debug endpoint — remove after confirming it works
  return NextResponse.json({
    supabase_url_set: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabase_url_preview: process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 30) + "...",
    anon_key_set: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    service_key_set: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
  });
} */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, spend } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const hasSupabase = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (hasSupabase) {
      const { createServerClient } = await import("@/lib/supabase");
      const supabase = createServerClient();
      const { error } = await supabase.from("waitlist_signups").insert({
        email,
        spend_online: spend?.online || null,
        spend_food: spend?.food || null,
        spend_grocery: spend?.grocery || null,
        spend_fuel: spend?.fuel || null,
        spend_utilities: spend?.utilities || null,
        spend_upi: spend?.upi || null,
        source: "homepage",
      });
      if (error) {
        if (error.code === "23505") {
          return NextResponse.json({ error: "Already on the waitlist" }, { status: 409 });
        }
        console.error("[Waitlist Supabase Error]", JSON.stringify(error));
        return NextResponse.json({ error: "Database error", details: error.message }, { status: 500 });
      }
      return NextResponse.json({ success: true, email, db: "supabase" });
    } else {
      console.log(`[Waitlist STUB] ${email} — Supabase not configured`);
      return NextResponse.json({ success: true, email, db: "stub" });
    }
  } catch (err) {
    console.error("[Waitlist Error]", err);
    return NextResponse.json({ error: "Internal server error", details: String(err) }, { status: 500 });
  }
}