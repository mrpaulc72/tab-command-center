import { useEffect, useState } from "react";
import { ArrowLeft, Crown, Check } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { useUserSettings } from "../hooks/useUserSettings";
import { redirectToCheckout } from "../lib/stripe";

interface SettingsProps {
  user: User;
  onBack: () => void;
}

export function Settings({ user, onBack }: SettingsProps) {
  const { settings, isLoading } = useUserSettings(user.id);
  const [tabCount, setTabCount] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    async function loadCounts() {
      const [tabsRes, sessionsRes] = await Promise.all([
        supabase
          .from("tabs")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id),
        supabase
          .from("sessions")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id),
      ]);
      setTabCount(tabsRes.count ?? 0);
      setSessionCount(sessionsRes.count ?? 0);
    }
    loadCounts();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const isPaid = settings?.subscription_status === "active";
  const tabLimit = settings?.tab_limit ?? 50;

  async function handleUpgrade() {
    try {
      await redirectToCheckout(user.id, user.email ?? "");
    } catch (err) {
      console.error("Checkout error:", err);
    }
  }

  return (
    <div className="min-h-screen bg-ash-white p-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-1.5 font-outfit text-sm text-echo transition-colors hover:text-carbon-core"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        <h1 className="mb-1 font-outfit text-2xl font-bold text-carbon-core">
          Settings
        </h1>
        <p className="mb-8 text-sm text-echo">{user.email}</p>

        {isLoading ? (
          <p className="text-sm text-echo">Loading...</p>
        ) : (
          <>
            {/* Current plan */}
            <div className="mb-6 rounded-lg border border-soft-gray bg-pure-white p-6">
              <div className="mb-4 flex items-center gap-2">
                {isPaid && <Crown size={18} className="text-forge-gold" />}
                <h2 className="font-outfit text-lg font-semibold text-carbon-core">
                  {isPaid ? "Pro Plan" : "Free Plan"}
                </h2>
                {isPaid && (
                  <span className="rounded-full bg-forge-gold/10 px-2.5 py-0.5 text-[11px] font-semibold text-forge-gold">
                    ACTIVE
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-md border border-soft-gray bg-ash-white p-3">
                  <div className="font-mono text-lg font-bold text-carbon-core">
                    {tabCount}
                    <span className="text-sm font-normal text-echo">
                      {" "}
                      / {isPaid ? "unlimited" : tabLimit}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-echo">
                    Tabs
                  </div>
                </div>
                <div className="rounded-md border border-soft-gray bg-ash-white p-3">
                  <div className="font-mono text-lg font-bold text-carbon-core">
                    {sessionCount}
                    <span className="text-sm font-normal text-echo">
                      {" "}
                      / {isPaid ? "unlimited" : "3"}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-echo">
                    Sessions
                  </div>
                </div>
              </div>
            </div>

            {/* Upgrade prompt (free users only) */}
            {!isPaid && (
              <div className="rounded-lg border border-forge-red/20 bg-pure-white p-6">
                <h3 className="mb-1 font-outfit text-lg font-bold text-carbon-core">
                  Upgrade to Pro
                </h3>
                <p className="mb-4 text-sm text-echo">
                  $5/month &middot; Cancel anytime
                </p>

                <ul className="mb-5 space-y-2">
                  {[
                    "Unlimited tabs (free plan: 50)",
                    "Unlimited sessions (free plan: 3)",
                    "Priority support",
                  ].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-carbon-core"
                    >
                      <Check
                        size={14}
                        className="shrink-0 text-forge-red"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleUpgrade}
                  className="rounded-md bg-forge-red px-6 py-2.5 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90"
                >
                  Upgrade Now
                </button>
              </div>
            )}

            {/* Subscription status for paid users */}
            {isPaid && (
              <div className="rounded-lg border border-soft-gray bg-pure-white p-6">
                <p className="text-sm text-echo">
                  Your subscription is active. Manage billing through the Stripe
                  customer portal.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
