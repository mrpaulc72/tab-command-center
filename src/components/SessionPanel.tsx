import { useState, useEffect } from "react";
import { X, Save, RotateCcw, Trash2 } from "lucide-react";
import type { Session } from "../types/database";

interface SessionPanelProps {
  sessions: Session[];
  isLoading: boolean;
  error: string | null;
  sessionLimit: number;
  onFetchSessions: () => Promise<void>;
  onCreateSession: (name: string, tabIds: string[]) => Promise<void>;
  onDeleteSession: (id: string) => Promise<void>;
  onRestore: (tabIds: string[]) => void;
  visibleTabIds: string[];
  onClose: () => void;
}

export function SessionPanel({
  sessions,
  isLoading,
  error,
  sessionLimit,
  onFetchSessions,
  onCreateSession,
  onDeleteSession,
  onRestore,
  visibleTabIds,
  onClose,
}: SessionPanelProps) {
  const atLimit = sessionLimit !== Infinity && sessions.length >= sessionLimit;
  const [newName, setNewName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    onFetchSessions();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSave() {
    if (!newName.trim() || visibleTabIds.length === 0) return;
    setIsSaving(true);
    await onCreateSession(newName.trim(), visibleTabIds);
    setNewName("");
    setIsSaving(false);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-core/30"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[80vh] w-[90%] max-w-[480px] flex-col rounded-xl border border-soft-gray bg-pure-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-soft-gray px-6 py-4">
          <h2 className="font-outfit text-lg font-bold text-carbon-core">
            Sessions
          </h2>
          <button
            onClick={onClose}
            className="rounded p-1 text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
          >
            <X size={18} />
          </button>
        </div>

        {/* Save new session */}
        <div className="border-b border-soft-gray px-6 py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-echo">
            Save Current View
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Session name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
              }}
              className="flex-1 rounded-md border border-soft-gray bg-ash-white px-3 py-2 font-outfit text-sm text-carbon-core outline-none placeholder:text-echo focus:border-forge-red"
            />
            <button
              onClick={handleSave}
              disabled={!newName.trim() || visibleTabIds.length === 0 || isSaving || atLimit}
              className="flex items-center gap-1.5 rounded-md bg-forge-red px-4 py-2 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              <Save size={14} />
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
          {atLimit ? (
            <p className="mt-1.5 text-[11px] text-forge-red">
              {sessionLimit}-session limit reached. Upgrade to Pro for unlimited sessions.
            </p>
          ) : (
            <p className="mt-1.5 text-[11px] text-echo">
              {visibleTabIds.length} tab{visibleTabIds.length !== 1 ? "s" : ""}{" "}
              in current view
            </p>
          )}
        </div>

        {/* Session list */}
        <div className="flex-1 overflow-y-auto px-6 py-3">
          {error && (
            <p className="mb-2 text-xs text-forge-red">{error}</p>
          )}

          {isLoading ? (
            <p className="py-6 text-center text-sm text-echo">
              Loading sessions...
            </p>
          ) : sessions.length === 0 ? (
            <p className="py-6 text-center text-sm text-echo">
              No saved sessions yet.
            </p>
          ) : (
            <div className="space-y-2">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-lg border border-soft-gray p-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-carbon-core">
                        {session.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-echo">
                        {session.tab_ids.length} tab
                        {session.tab_ids.length !== 1 ? "s" : ""} &middot;{" "}
                        {new Date(session.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => onRestore(session.tab_ids)}
                        className="flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-forge-red transition-colors hover:bg-forge-red/5"
                        title="Restore session"
                      >
                        <RotateCcw size={12} />
                        Restore
                      </button>
                      <button
                        onClick={() => onDeleteSession(session.id)}
                        className="rounded p-1 text-echo transition-colors hover:bg-ash-white hover:text-forge-red"
                        title="Delete session"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
