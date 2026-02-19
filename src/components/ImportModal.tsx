import { useState, useRef, useCallback } from "react";
import { Upload, X } from "lucide-react";
import { supabase } from "../lib/supabase";
import { parseTabs } from "../lib/parse-tabs";
import { normalizeUrl } from "../lib/normalize-url";
import type { TabInsert } from "../types/database";

interface ImportModalProps {
  userId: string;
  currentTabCount: number;
  tabLimit: number;
  onClose: () => void;
  onImportComplete: (newCount: number, dupeCount: number) => void;
}

type ImportStatus =
  | { state: "idle" }
  | { state: "importing" }
  | { state: "success"; newCount: number; dupeCount: number }
  | { state: "error"; message: string };

export function ImportModal({
  userId,
  currentTabCount,
  tabLimit,
  onClose,
  onImportComplete,
}: ImportModalProps) {
  const [status, setStatus] = useState<ImportStatus>({ state: "idle" });
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setStatus({ state: "importing" });

      const text = await file.text();
      let parsed = parseTabs(text);

      if (parsed.length === 0) {
        setStatus({ state: "error", message: "No valid tabs found in file." });
        e.target.value = "";
        return;
      }

      // Check tab limit for free users
      if (tabLimit !== Infinity) {
        const remaining = tabLimit - currentTabCount;
        if (remaining <= 0) {
          setStatus({
            state: "error",
            message: `You've reached the ${tabLimit}-tab limit. Upgrade to Pro for unlimited tabs.`,
          });
          e.target.value = "";
          return;
        }
        if (parsed.length > remaining) {
          parsed = parsed.slice(0, remaining);
        }
      }

      // Build rows with normalized URLs
      const rows: TabInsert[] = parsed.map((t) => ({
        user_id: userId,
        title: t.title,
        url: t.url,
        category: t.category,
        normalized_url: normalizeUrl(t.url),
      }));

      // Insert with onConflict to skip duplicates (unique index on normalized_url + user_id)
      const { data, error: err } = await supabase
        .from("tabs")
        .upsert(rows, { onConflict: "normalized_url,user_id", ignoreDuplicates: true })
        .select("id");

      if (err) {
        setStatus({ state: "error", message: err.message });
        e.target.value = "";
        return;
      }

      const newCount = data?.length ?? 0;
      const dupeCount = parsed.length - newCount;

      setStatus({ state: "success", newCount, dupeCount });
      onImportComplete(newCount, dupeCount);
      e.target.value = "";
    },
    [userId, currentTabCount, tabLimit, onImportComplete],
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-core/30"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-[90%] max-w-[520px] rounded-xl border border-soft-gray bg-pure-white p-8 shadow-xl">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="font-outfit text-xl font-bold text-carbon-core">
            Import Browser Tabs
          </h2>
          <button
            onClick={onClose}
            className="rounded p-1 text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mb-5 text-[13px] leading-relaxed text-echo">
          Upload a .txt file exported from your browser. Expected format is one
          tab per line:
          <br />
          <code className="rounded bg-ash-white px-1.5 py-0.5 text-xs text-forge-dark">
            Tab Title | https://url.com
          </code>
          <br />
          Duplicates are automatically skipped.
        </p>

        <input
          ref={fileRef}
          type="file"
          accept=".txt,.csv,.md,.text"
          onChange={handleFile}
          className="hidden"
        />

        {status.state === "success" ? (
          <div className="rounded-md border border-soft-gray bg-ash-white p-4 text-center">
            <p className="text-sm font-medium text-[#2D8A56]">
              Imported {status.newCount} new tab
              {status.newCount !== 1 ? "s" : ""}.{" "}
              {status.dupeCount > 0 &&
                `${status.dupeCount} duplicate${status.dupeCount !== 1 ? "s" : ""} skipped.`}
            </p>
            <button
              onClick={onClose}
              className="mt-3 rounded-md bg-forge-red px-5 py-2 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : status.state === "error" ? (
          <div className="rounded-md border border-forge-red/20 bg-forge-red/5 p-4 text-center">
            <p className="mb-2 text-sm font-medium text-forge-red">
              {status.message}
            </p>
            <button
              onClick={() => {
                setStatus({ state: "idle" });
                fileRef.current?.click();
              }}
              className="rounded-md border border-soft-gray px-4 py-2 font-outfit text-sm text-echo transition-colors hover:bg-ash-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="flex gap-2.5">
            <button
              onClick={() => fileRef.current?.click()}
              disabled={status.state === "importing"}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-forge-red px-4 py-3 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <Upload size={16} />
              {status.state === "importing" ? "Importing..." : "Choose File"}
            </button>
            <button
              onClick={onClose}
              className="rounded-md border border-soft-gray px-5 py-3 font-outfit text-sm text-echo transition-colors hover:bg-ash-white"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
