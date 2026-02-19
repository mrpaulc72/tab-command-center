import { useState } from "react";
import { signInWithOtp } from "../lib/auth";

export function Auth() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      await signInWithOtp(email.trim());
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send link");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ash-white p-4">
      <div className="w-full max-w-sm rounded-lg border border-soft-gray bg-pure-white p-8 shadow-sm">
        {/* Wordmark */}
        <div className="mb-1 font-outfit text-2xl tracking-tight">
          <span className="font-normal text-carbon-core">full</span>
          <span className="font-normal text-forge-red">/</span>
          <span className="font-bold tracking-[0.1em] text-carbon-core">
            REFIT
          </span>
        </div>
        <h1 className="mb-6 font-outfit text-lg font-semibold text-carbon-core">
          Tab Command Center
        </h1>

        {status === "sent" ? (
          <div className="rounded-md border border-soft-gray bg-ash-white p-4 text-center">
            <p className="mb-1 text-sm font-medium text-carbon-core">
              Check your email
            </p>
            <p className="text-xs text-echo">
              We sent a magic link to{" "}
              <span className="font-medium text-carbon-core">{email}</span>.
              Click it to sign in.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setEmail("");
              }}
              className="mt-4 text-xs font-medium text-forge-red hover:underline"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold uppercase tracking-[0.1em] text-echo"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="mb-4 w-full rounded-md border border-soft-gray bg-ash-white px-3 py-2.5 font-outfit text-sm text-carbon-core outline-none placeholder:text-echo focus:border-forge-red"
            />

            {status === "error" && (
              <p className="mb-3 text-xs text-forge-red">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-forge-red px-4 py-2.5 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Magic Link"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
