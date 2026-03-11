import { NextResponse } from "next/server";
import { stripe, createCheckoutSession, createBillingPortalSession, handleStripeWebhook } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

// ── POST /api/stripe?action=checkout|portal|webhook ───────────────
export async function POST(req) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action");

  // ── Stripe webhook (called by Stripe, not the user) ─────────────
  if (action === "webhook") {
    const rawBody = await req.text();
    const sig = req.headers.get("stripe-signature");

    let event;
    try {
      event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    await handleStripeWebhook(event);
    return NextResponse.json({ received: true });
  }

  // ── Auth-gated actions ───────────────────────────────────────────
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  console.log("token received:", token ? "exists" : "missing");
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
  console.log("user:", user, "error:", error);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: dbUser } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  if (action === "checkout") {
    const session = await createCheckoutSession({
      userId: user.id,
      githubUsername: dbUser.github_username,
      email: dbUser.email,
    });
    return NextResponse.json({ url: session.url });
  }

  if (action === "portal") {
    if (!dbUser.stripe_customer_id) {
      return NextResponse.json({ error: "No subscription found" }, { status: 400 });
    }
    const session = await createBillingPortalSession({
      stripeCustomerId: dbUser.stripe_customer_id,
    });
    return NextResponse.json({ url: session.url });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
