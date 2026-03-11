import Stripe from "stripe";
import { supabaseAdmin } from "./supabaseAdmin";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ── Create a Stripe checkout session for the Pro plan ─────────────
export async function createCheckoutSession({ userId, githubUsername, email }) {
  // Get or create a Stripe customer
  let customerId;
  const { data: user } = await supabaseAdmin
    .from("users")
    .select("stripe_customer_id")
    .eq("id", userId)
    .single();

  if (user?.stripe_customer_id) {
    customerId = user.stripe_customer_id;
  } else {
    const customer = await stripe.customers.create({
      email,
      metadata: { userId, githubUsername },
    });
    customerId = customer.id;
    await supabaseAdmin
      .from("users")
      .update({ stripe_customer_id: customerId })
      .eq("id", userId);
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: process.env.STRIPE_PRO_PRICE_ID, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?upgraded=true`,
    cancel_url: `${process.env.NEXTAUTH_URL}/upgrade?cancelled=true`,
    metadata: { userId },
    subscription_data: {
      metadata: { userId },
      trial_period_days: 7, // 7-day free trial to reduce friction
    },
  });

  return session;
}

// ── Create a billing portal session (manage/cancel subscription) ──
export async function createBillingPortalSession({ stripeCustomerId }) {
  const session = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${process.env.NEXTAUTH_URL}/dashboard`,
  });
  return session;
}

// ── Handle Stripe webhook events ──────────────────────────────────
export async function handleStripeWebhook(event) {
  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const sub = event.data.object;
      const userId = sub.metadata?.userId;
      if (!userId) break;

      const isActive = ["active", "trialing"].includes(sub.status);
      await supabaseAdmin
        .from("users")
        .update({
          plan: isActive ? "pro" : "free",
          stripe_subscription_id: sub.id,
        })
        .eq("id", userId);
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object;
      const userId = sub.metadata?.userId;
      if (!userId) break;

      await supabaseAdmin
        .from("users")
        .update({ plan: "free", stripe_subscription_id: null })
        .eq("id", userId);
      break;
    }
  }
}
