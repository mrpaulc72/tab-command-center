import { loadStripe } from "@stripe/stripe-js";

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string;

let stripePromise: ReturnType<typeof loadStripe> | null = null;

export function getStripe() {
  if (!stripePromise && publishableKey) {
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
}

const PRICE_ID = import.meta.env.VITE_STRIPE_PRICE_ID as string | undefined;

export async function redirectToCheckout(userId: string, email: string) {
  const stripe = await getStripe();
  if (!stripe) throw new Error("Stripe not loaded");

  // Use the Supabase Edge Function URL for checkout session creation
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

  const res = await fetch(
    `${supabaseUrl}/functions/v1/create-checkout`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${anonKey}`,
      },
      body: JSON.stringify({
        user_id: userId,
        email,
        price_id: PRICE_ID,
        success_url: `${window.location.origin}?upgraded=1`,
        cancel_url: window.location.origin,
      }),
    },
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Checkout failed: ${text}`);
  }

  const { sessionId } = await res.json();
  await stripe.redirectToCheckout({ sessionId });
}
