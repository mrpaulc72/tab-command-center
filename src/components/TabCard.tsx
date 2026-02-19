import { useState, useRef, useCallback } from "react";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { CATEGORIES } from "../lib/categories";
import { STATUS_OPTIONS, getStatusDef } from "../lib/status";
import { getDomain } from "../lib/normalize-url";
import { useDebouncedCallback } from "../hooks/useDebounce";
import type { Tab, TabMeta } from "../types/database";

interface TabCardProps {
  tab: Tab;
  meta: TabMeta | undefined;
  onUpdateMeta: (
    tabId: string,
    field: "note" | "status" | "completed",
    value: string | boolean,
  ) => void;
}

export function TabCard({ tab, meta, onUpdateMeta }: TabCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localNote, setLocalNote] = useState(meta?.note ?? "");
  const noteRef = useRef<HTMLTextAreaElement>(null);

  const isCompleted = meta?.completed ?? false;
  const status = meta?.status ?? "none";
  const statusDef = getStatusDef(status);
  const hasNote = !!meta?.note?.trim();
  const domain = getDomain(tab.url);
  const catInfo = CATEGORIES[tab.category] ?? CATEGORIES.dev;

  function handleToggleExpand() {
    if (!isExpanded) {
      setLocalNote(meta?.note ?? "");
    }
    setIsExpanded(!isExpanded);
    // Focus on next tick after render
    if (!isExpanded) {
      requestAnimationFrame(() => noteRef.current?.focus());
    }
  }

  const debouncedSaveNote = useDebouncedCallback(
    useCallback(
      (value: string) => {
        onUpdateMeta(tab.id, "note", value);
      },
      [tab.id, onUpdateMeta],
    ),
    400,
  );

  function handleNoteChange(value: string) {
    setLocalNote(value);
    debouncedSaveNote(value);
  }

  return (
    <div
      className={`overflow-hidden rounded-lg border bg-pure-white transition-all ${
        isExpanded
          ? "border-forge-red/25 shadow-sm"
          : "border-soft-gray hover:border-transparent hover:shadow-md"
      } ${isCompleted ? "opacity-60" : ""}`}
    >
      {/* Card header */}
      <div className="flex items-start gap-2.5 px-3.5 pt-3.5 pb-2">
        {/* Checkbox */}
        <button
          onClick={() => onUpdateMeta(tab.id, "completed", !isCompleted)}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs ${
            isCompleted
              ? "border-none bg-forge-red text-pure-white"
              : "border-2 border-soft-gray bg-transparent"
          }`}
        >
          {isCompleted && "✓"}
        </button>

        {/* Favicon */}
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
          alt=""
          className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-sm"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />

        {/* Title + meta */}
        <div className="min-w-0 flex-1">
          <a
            href={tab.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`line-clamp-2 text-[13px] font-medium leading-snug transition-colors hover:text-forge-red ${
              isCompleted
                ? "text-echo line-through"
                : "text-carbon-core no-underline"
            }`}
          >
            {tab.title}
          </a>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="text-[11px] text-echo">{domain}</span>
            <span
              className="rounded-sm px-1.5 py-px text-[10px] font-semibold tracking-[0.04em]"
              style={{
                color: catInfo.color,
                backgroundColor: catInfo.color + "10",
              }}
            >
              {catInfo.label}
            </span>
          </div>
        </div>

        {/* Status badge */}
        {status !== "none" && (
          <span
            className="mt-0.5 shrink-0 rounded-sm px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.06em]"
            style={{ color: statusDef.color, backgroundColor: statusDef.bg }}
          >
            {statusDef.label.toUpperCase()}
          </span>
        )}
      </div>

      {/* Note preview (collapsed) */}
      {hasNote && !isExpanded && (
        <div className="truncate px-3.5 pb-1.5 pl-[62px] text-xs italic text-echo">
          {meta?.note}
        </div>
      )}

      {/* Expanded note editor */}
      {isExpanded && (
        <div className="px-3.5 pb-3">
          <textarea
            ref={noteRef}
            value={localNote}
            onChange={(e) => handleNoteChange(e.target.value)}
            placeholder="What were you working on? What's the next step?"
            className="w-full resize-y rounded-md border border-soft-gray bg-ash-white px-3 py-2.5 font-outfit text-xs leading-relaxed text-carbon-core outline-none placeholder:text-echo focus:border-forge-red"
            style={{ minHeight: "68px" }}
          />
          <div className="mt-2 flex flex-wrap gap-1">
            {STATUS_OPTIONS.map((s) => {
              const isSelected = status === s.value;
              return (
                <button
                  key={s.value}
                  onClick={() => onUpdateMeta(tab.id, "status", s.value)}
                  className={`rounded px-2 py-1 font-outfit text-[11px] transition-colors ${
                    isSelected ? "font-semibold" : "font-normal"
                  }`}
                  style={{
                    border: `1px solid ${isSelected && s.color !== "transparent" ? s.color + "50" : "#E5E3E0"}`,
                    backgroundColor: isSelected ? s.bg : "transparent",
                    color:
                      isSelected && s.color !== "transparent"
                        ? s.color
                        : "#878E88",
                  }}
                >
                  {s.value !== "none" && (
                    <span
                      className="mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle"
                      style={{ backgroundColor: s.color }}
                    />
                  )}
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Action bar */}
      <div className="flex border-t border-soft-gray">
        <button
          onClick={handleToggleExpand}
          className={`flex flex-1 items-center justify-center gap-1 border-r border-soft-gray py-1.5 font-outfit text-[11px] transition-colors hover:bg-ash-white ${
            isExpanded
              ? "font-semibold text-forge-red"
              : hasNote
                ? "font-semibold text-forge-gold"
                : "font-normal text-echo"
          }`}
        >
          {isExpanded ? (
            <>
              Close <ChevronUp size={12} />
            </>
          ) : hasNote ? (
            <>
              Edit Note <ChevronDown size={12} />
            </>
          ) : (
            <>
              + Note <ChevronDown size={12} />
            </>
          )}
        </button>
        <a
          href={tab.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1 py-1.5 text-[11px] font-medium text-echo no-underline transition-colors hover:bg-ash-white hover:text-forge-red"
        >
          Open <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
}
