import { CATEGORIES, CATEGORY_KEYS } from "../lib/categories";

interface SidebarProps {
  stats: { total: number; noted: number; active: number; completed: number };
  showingCount: number;
  categoryCounts: Record<string, number>;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onImport: () => void;
  onExport: () => void;
  onSessions: () => void;
}

const STAT_TILES = [
  { key: "noted", label: "NOTED", color: "text-forge-gold" },
  { key: "active", label: "ACTIVE", color: "text-[#2D8A56]" },
  { key: "completed", label: "DONE", color: "text-echo" },
  { key: "showing", label: "SHOWING", color: "text-forge-red" },
] as const;

export function Sidebar({
  stats,
  showingCount,
  categoryCounts,
  activeCategory,
  onCategoryChange,
  onImport,
  onExport,
  onSessions,
}: SidebarProps) {
  const statValues: Record<string, number> = {
    noted: stats.noted,
    active: stats.active,
    completed: stats.completed,
    showing: showingCount,
  };

  return (
    <aside className="flex w-[264px] shrink-0 flex-col border-r border-soft-gray bg-pure-white">
      {/* Brand header */}
      <div className="px-5 pt-6 pb-2">
        <div className="mb-0.5 font-outfit text-[22px] tracking-[-0.5px]">
          <span className="font-normal text-carbon-core">full</span>
          <span className="font-normal text-forge-red">/</span>
          <span className="font-bold tracking-[0.1em] text-carbon-core">
            REFIT
          </span>
        </div>
        <div className="mt-1 font-outfit text-[15px] font-semibold tracking-[-0.3px] text-carbon-core">
          Tab Command Center
        </div>
        <div className="mt-0.5 text-xs text-echo">
          {stats.total} tabs tracked
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-2 px-5 pt-3 pb-4">
        {STAT_TILES.map((s) => (
          <div
            key={s.key}
            className="rounded-md border border-soft-gray bg-ash-white px-3 py-2.5"
          >
            <div className={`font-mono text-xl font-bold ${s.color}`}>
              {statValues[s.key]}
            </div>
            <div className="mt-px text-[10px] font-semibold tracking-[0.1em] text-echo">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Category nav */}
      <nav className="flex-1 overflow-y-auto px-3">
        {CATEGORY_KEYS.map((key) => {
          const cat = CATEGORIES[key];
          const isActive = activeCategory === key;
          return (
            <button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`mb-px flex w-full items-center rounded-md px-3 py-2 text-left font-outfit text-[13px] transition-colors ${
                isActive
                  ? "bg-ash-white font-semibold text-carbon-core"
                  : "bg-transparent font-normal text-echo hover:bg-ash-white/50"
              }`}
            >
              <span
                className="mr-2.5 h-2 w-2 shrink-0 rounded-sm"
                style={{ backgroundColor: cat.color }}
              />
              <span className="flex-1">{cat.label}</span>
              <span
                className={`rounded px-1.5 py-px text-[11px] font-semibold text-echo ${
                  isActive ? "bg-pure-white" : "bg-ash-white"
                }`}
              >
                {categoryCounts[key] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="flex flex-col gap-1.5 border-t border-soft-gray p-5">
        <button
          onClick={onImport}
          className="w-full rounded-md border border-forge-red/20 bg-forge-red/[0.03] px-4 py-2 font-outfit text-[13px] font-semibold text-forge-red transition-colors hover:bg-forge-red/[0.08]"
        >
          Import Tabs
        </button>
        <button
          onClick={onSessions}
          className="w-full rounded-md border border-soft-gray bg-transparent px-4 py-2 font-outfit text-[13px] font-medium text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
        >
          Sessions
        </button>
        <button
          onClick={onExport}
          className="w-full rounded-md border border-soft-gray bg-transparent px-4 py-2 font-outfit text-[13px] font-medium text-echo transition-colors hover:bg-ash-white hover:text-carbon-core"
        >
          Export Notes
        </button>
      </div>
    </aside>
  );
}
