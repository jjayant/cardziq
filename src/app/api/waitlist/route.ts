import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, spend } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    // In production with Supabase configured:
    // const { createServerClient } = await import("@/lib/supabase");
    // const supabase = createServerClient();
    // const { error } = await supabase.from("waitlist_signups").insert({
    //   email,
    //   spend_online: spend?.online || null,
    //   spend_food: spend?.food || null,
    //   spend_grocery: spend?.grocery || null,
    //   spend_fuel: spend?.fuel || null,
    //   spend_utilities: spend?.utilities || null,
    //   spend_upi: spend?.upi || null,
    //   source: "homepage",
    // });
    // if (error) {
    //   if (error.code === "23505") {
    //     return NextResponse.json({ error: "Already on the waitlist" }, { status: 409 });
    //   }
    //   throw error;
    // }

    // Stub response for pre-Supabase development
    console.log(`[Waitlist] ${email} signed up with spend:`, spend);

    return NextResponse.json({ success: true, email });
  } catch (err) {
    console.error("[Waitlist Error]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
