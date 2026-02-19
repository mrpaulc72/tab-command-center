// Supabase Edge Function: Stripe Webhook Handler
// Handles: checkout.session.completed, customer.subscription.updated, customer.subscription.deleted
// Updates user_settings.subscription_status and tab_limit based on Stripe events

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@16?target=deno";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, {
  apiVersion: "2024-12-18.acacia",
});

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET")!;

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return new Response("Missing signature", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      WEBHOOK_SECRET,
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const customerId = session.customer as string;
        const userId = session.metadata?.user_id;

        if (!userId) {
          console.error("No user_id in checkout session metadata");
          break;
        }

        const { error } = await supabase
          .from("user_settings")
          .update({
            stripe_customer_id: customerId,
            subscription_status: "active",
            tab_limit: 999999, // unlimited
          })
          .eq("user_id", userId);

        if (error) console.error("Error updating user_settings:", error);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        const status = subscription.status;

        const subscriptionStatus =
          status === "active" || status === "trialing"
            ? "active"
            : status === "canceled" || status === "unpaid"
              ? "canceled"
              : status === "past_due"
                ? "past_due"
                : "free";

        const tabLimit = subscriptionStatus === "active" ? 999999 : 50;

        const { error } = await supabase
          .from("user_settings")
          .update({
            subscription_status: subscriptionStatus,
            tab_limit: tabLimit,
          })
          .eq("stripe_customer_id", customerId);

        if (error) console.error("Error updating subscription:", error);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        const { error } = await supabase
          .from("user_settings")
          .update({
            subscription_status: "free",
            tab_limit: 50,
          })
          .eq("stripe_customer_id", customerId);

        if (error) console.error("Error reverting subscription:", error);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  } catch (err) {
    console.error("Error processing webhook:", err);
    return new Response("Webhook handler error", { status: 500 });
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
