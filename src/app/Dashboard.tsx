import { useState, useCallback, useMemo } from "react";
import { PanelLeftClose, PanelLeft, Search, X, Settings } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { signOut } from "../lib/auth";
import { useTabs } from "../hooks/useTabs";
import type { SortOption } from "../hooks/useTabs";
import { useSessions } from "../hooks/useSessions";
import { useUserSettings } from "../hooks/useUserSettings";
import { exportAsMarkdown, downloadMarkdown } from "../lib/export-tabs";
import { Sidebar } from "../components/Sidebar";
import { TabCard } from "../components/TabCard";
import { ImportModal } from "../components/ImportModal";
import { SessionPanel } from "../components/SessionPanel";
import { TabCardSkeleton } from "../components/TabCardSkeleton";

interface DashboardProps {
  user: User;
  onOpenSettings: () => void;
}

export function Dashboard({ user, onOpenSettings }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [hideCompleted, setHideCompleted] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [showSessions, setShowSessions] = useState(false);
  const [importBanner, setImportBanner] = useState<string | null>(null);
  const [sessionFilter, setSessionFilter] = useState<string[] | null>(null);

  const {
    tabs,
    meta,
    filteredTabs: baseFilteredTabs,
    categoryCounts,
    stats,
    isLoading,
    error,
    refetchTabs,
    upsertMeta,
  } = useTabs({
    userId: user.id,
    activeCategory,
    searchQuery,
    sortBy,
    hideCompleted,
  });

  const {
    sessions,
    isLoading: sessionsLoading,
    error: sessionsError,
    fetchSessions,
    createSession,
    deleteSession,
  } = useSessions(user.id);

  const { settings } = useUserSettings(user.id);
  const isPaid = settings?.subscription_status === "active";
  const tabLimit = isPaid ? Infinity : (settings?.tab_limit ?? 50);
  const sessionLimit = isPaid ? Infinity : 3;

  // Apply session filter on top of other filters
  const filteredTabs = useMemo(() => {
    if (!sessionFilter) return baseFilteredTabs;
    const idSet = new Set(sessionFilter);
    return baseFilteredTabs.filter((t) => idSet.has(t.id));
  }, [baseFilteredTabs, sessionFilter]);

  const handleUpdateMeta = useCallback(
    (tabId: string, field: "note" | "status" | "completed", value: string | boolean) => {
      upsertMeta(tabId, field, value);
    },
    [upsertMeta],
  );

  const handleImportComplete = useCallback(
    (newCount: number, dupeCount: number) => {
      const msg =
        newCount > 0
          ? `Imported ${newCount} new tab${newCount !== 1 ? "s" : ""}. ${dupeCount > 0 ? `${dupeCount} duplicate${dupeCount !== 1 ? "s" : ""} skipped.` : ""}`
          : `All ${dupeCount} tab${dupeCount !== 1 ? "s" : ""} already exist. No new imports.`;
      setImportBanner(msg);
      refetchTabs();
      setTimeout(() => setImportBanner(null), 5000);
    },
    [refetchTabs],
  );

  function handleExport() {
    const tabsToExport = filteredTabs.length > 0 ? filteredTabs : tabs;
    const md = exportAsMarkdown(tabsToExport, meta);
    const date = new Date().toISOString().slice(0, 10);
    downloadMarkdown(md, `tab-command-center-${date}.md`);
  }

  function handleRestoreSession(tabIds: string[]) {
    setSessionFilter(tabIds);
    setShowSessions(false);
  }

  return (
    <div className="flex min-h-screen bg-ash-white">
      {/* Sidebar — fixed overlay on mobile, static on desktop */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-30 bg-carbon-core/20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-40 md:relative md:z-auto">
            <Sidebar
              stats={stats}
              showingCount={filteredTabs.length}
              categoryCounts={categoryCounts}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onImport={() => setShowImport(true)}
              onExport={handleExport}
              onSessions={() => setShowSessions(true)}
            />
          </div>
        </>
      )}

      {/* Import modal */}
      {showImport && (
        <ImportModal
          userId={user.id}
          currentTabCount={stats.total}
          tabLimit={tabLimit}
          onClose={() => setShowImport(false)}
          onImportComplete={handleImportComplete}
        />
      )}

      {/* Sessions panel */}
      {showSessions && (
        <SessionPanel
          sessions={sessions}
          isLoading={sessionsLoading}
          error={sessionsError}
          sessionLimit={sessionLimit}
          onFetchSessions={fetchSessions}
          onCreateSession={createSession}
          onDeleteSession={deleteSession}
          onRestore={handleRestoreSession}
          visibleTabIds={baseFilteredTabs.map((t) => t.id)}
          onClose={() => setShowSessions(false)}
        />
      )}

      {/* Main content */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex flex-wrap items-center gap-2.5 border-b border-soft-gray bg-pure-white px-3 py-3 sm:px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md border border-soft-gray p-1.5 text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
          >
            {sidebarOpen ? (
              <PanelLeftClose size={16} />
            ) : (
              <PanelLeft size={16} />
            )}
          </button>

          {/* Search */}
          <div className="relative max-w-[440px] flex-1">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-echo"
            />
            <input
              type="text"
              placeholder="Search tabs, domains, or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-soft-gray bg-ash-white py-2 pr-3 pl-9 font-outfit text-[13px] text-carbon-core outline-none placeholder:text-echo focus:border-forge-red"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="cursor-pointer rounded-md border border-soft-gray bg-ash-white px-3 py-2 font-outfit text-[13px] text-echo outline-none"
          >
            <option value="default">Sort: Default</option>
            <option value="domain">Sort: Domain</option>
            <option value="status">Sort: Status</option>
            <option value="noted">Sort: Has Notes</option>
            <option value="completed">Sort: Completed</option>
          </select>

          {/* Hide completed toggle */}
          <button
            onClick={() => setHideCompleted(!hideCompleted)}
            className={`whitespace-nowrap rounded-md border px-3.5 py-2 font-outfit text-[13px] transition-colors ${
              hideCompleted
                ? "border-forge-red/25 bg-forge-red/[0.03] font-semibold text-forge-red"
                : "border-soft-gray bg-transparent font-normal text-echo"
            }`}
          >
            {hideCompleted ? "Showing Active Only" : "Hide Completed"}
          </button>

          {/* Session filter indicator */}
          {sessionFilter && (
            <button
              onClick={() => setSessionFilter(null)}
              className="flex items-center gap-1 rounded-md border border-forge-gold/30 bg-forge-gold/5 px-3 py-2 font-outfit text-[13px] font-semibold text-forge-gold transition-colors hover:bg-forge-gold/10"
            >
              Session Active
              <X size={14} />
            </button>
          )}

          {/* Right side controls */}
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={onOpenSettings}
              className="rounded-md border border-soft-gray p-1.5 text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
              title="Settings"
            >
              <Settings size={15} />
            </button>
            <button
              onClick={() => signOut()}
              className="rounded-md border border-soft-gray px-3 py-1.5 font-outfit text-[11px] font-medium text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Import banner */}
        {importBanner && (
          <div className="border-b border-soft-gray bg-[#2D8A56]/5 px-6 py-2.5 text-[13px] font-medium text-[#2D8A56]">
            {importBanner}
          </div>
        )}

        {/* Error banner */}
        {error && (
          <div className="border-b border-soft-gray bg-forge-red/5 px-6 py-2.5 text-[13px] font-medium text-forge-red">
            {error}
          </div>
        )}

        {/* Tab grid */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(380px,1fr))]">
              {Array.from({ length: 8 }).map((_, i) => (
                <TabCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredTabs.length === 0 ? (
            <div className="py-16 text-center">
              <Search size={28} className="mx-auto mb-2 text-echo" />
              <p className="text-[15px] text-echo">
                {stats.total === 0
                  ? "No tabs yet. Import a tab export to get started."
                  : "No tabs match your filters."}
              </p>
              {stats.total === 0 && (
                <button
                  onClick={() => setShowImport(true)}
                  className="mt-3 rounded-md bg-forge-red px-5 py-2 font-outfit text-sm font-semibold text-pure-white transition-opacity hover:opacity-90"
                >
                  Import Tabs
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(380px,1fr))]">
              {filteredTabs.map((tab) => (
                <TabCard
                  key={tab.id}
                  tab={tab}
                  meta={meta[tab.id]}
                  onUpdateMeta={handleUpdateMeta}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
