import { useState, useEffect, useMemo, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { getDomain } from "../lib/normalize-url";
import type { Tab, TabMeta, TabMetaInsert, TabMetaUpdate } from "../types/database";

export type SortOption =
  | "default"
  | "domain"
  | "status"
  | "noted"
  | "completed";

interface UseTabsOptions {
  userId: string;
  activeCategory: string;
  searchQuery: string;
  sortBy: SortOption;
  hideCompleted: boolean;
}

interface UseTabsReturn {
  tabs: Tab[];
  meta: Record<string, TabMeta>;
  filteredTabs: Tab[];
  categoryCounts: Record<string, number>;
  stats: { total: number; noted: number; active: number; completed: number };
  isLoading: boolean;
  error: string | null;
  refetchTabs: () => Promise<void>;
  upsertMeta: (
    tabId: string,
    field: "note" | "status" | "completed",
    value: string | boolean,
  ) => Promise<void>;
}

export function useTabs({
  userId,
  activeCategory,
  searchQuery,
  sortBy,
  hideCompleted,
}: UseTabsOptions): UseTabsReturn {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [meta, setMeta] = useState<Record<string, TabMeta>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTabs = useCallback(async () => {
    setError(null);
    const { data, error: err } = await supabase
      .from("tabs")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });

    if (err) {
      setError(err.message);
      return;
    }
    setTabs((data as Tab[]) ?? []);
  }, [userId]);

  const fetchMeta = useCallback(async () => {
    const { data, error: err } = await supabase
      .from("tab_meta")
      .select("*")
      .eq("user_id", userId);

    if (err) {
      setError(err.message);
      return;
    }

    const rows = (data as TabMeta[]) ?? [];
    const metaMap: Record<string, TabMeta> = {};
    for (const m of rows) {
      metaMap[m.tab_id] = m;
    }
    setMeta(metaMap);
  }, [userId]);

  const refetchTabs = useCallback(async () => {
    setIsLoading(true);
    await Promise.all([fetchTabs(), fetchMeta()]);
    setIsLoading(false);
  }, [fetchTabs, fetchMeta]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);

      const [tabsResult, metaResult] = await Promise.all([
        supabase
          .from("tabs")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: true }),
        supabase.from("tab_meta").select("*").eq("user_id", userId),
      ]);

      if (cancelled) return;

      if (tabsResult.error) {
        setError(tabsResult.error.message);
      } else {
        setTabs((tabsResult.data as Tab[]) ?? []);
      }

      if (metaResult.error) {
        setError(metaResult.error.message);
      } else {
        const rows = (metaResult.data as TabMeta[]) ?? [];
        const metaMap: Record<string, TabMeta> = {};
        for (const m of rows) {
          metaMap[m.tab_id] = m;
        }
        setMeta(metaMap);
      }

      setIsLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const upsertMeta = useCallback(
    async (
      tabId: string,
      field: "note" | "status" | "completed",
      value: string | boolean,
    ) => {
      const existing = meta[tabId];

      if (existing) {
        const updates: TabMetaUpdate = { [field]: value };
        if (field === "completed") {
          updates.completed_at = value ? new Date().toISOString() : null;
        }

        const { error: err } = await supabase
          .from("tab_meta")
          .update(updates)
          .eq("id", existing.id);

        if (err) {
          setError(err.message);
          return;
        }

        setMeta((prev) => ({
          ...prev,
          [tabId]: { ...prev[tabId], ...updates } as TabMeta,
        }));
      } else {
        const insertRow: TabMetaInsert = {
          tab_id: tabId,
          user_id: userId,
          [field]: value,
        };
        if (field === "completed") {
          insertRow.completed_at = value ? new Date().toISOString() : null;
        }

        const { data, error: err } = await supabase
          .from("tab_meta")
          .insert(insertRow)
          .select()
          .single();

        if (err) {
          setError(err.message);
          return;
        }

        setMeta((prev) => ({ ...prev, [tabId]: data as TabMeta }));
      }
    },
    [meta, userId],
  );

  const filteredTabs = useMemo(() => {
    let result = tabs;

    if (activeCategory !== "all") {
      result = result.filter((t) => t.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          getDomain(t.url).toLowerCase().includes(q) ||
          (meta[t.id]?.note ?? "").toLowerCase().includes(q),
      );
    }

    if (hideCompleted) {
      result = result.filter((t) => !meta[t.id]?.completed);
    }

    if (sortBy === "domain") {
      result = [...result].sort((a, b) =>
        getDomain(a.url).localeCompare(getDomain(b.url)),
      );
    } else if (sortBy === "status") {
      const order: Record<string, number> = {
        active: 0,
        blocked: 1,
        review: 2,
        none: 3,
        done: 4,
      };
      result = [...result].sort(
        (a, b) =>
          (order[meta[a.id]?.status ?? "none"] ?? 3) -
          (order[meta[b.id]?.status ?? "none"] ?? 3),
      );
    } else if (sortBy === "noted") {
      result = [...result].sort(
        (a, b) =>
          (meta[b.id]?.note?.trim() ? 1 : 0) -
          (meta[a.id]?.note?.trim() ? 1 : 0),
      );
    } else if (sortBy === "completed") {
      result = [...result].sort(
        (a, b) =>
          (meta[a.id]?.completed ? 1 : 0) - (meta[b.id]?.completed ? 1 : 0),
      );
    }

    return result;
  }, [tabs, activeCategory, searchQuery, hideCompleted, sortBy, meta]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: tabs.length };
    for (const t of tabs) {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    }
    return counts;
  }, [tabs]);

  const stats = useMemo(() => {
    const metaValues = Object.values(meta);
    return {
      total: tabs.length,
      noted: metaValues.filter((m) => m.note?.trim()).length,
      active: metaValues.filter((m) => m.status === "active").length,
      completed: metaValues.filter((m) => m.completed).length,
    };
  }, [tabs, meta]);

  return {
    tabs,
    meta,
    filteredTabs,
    categoryCounts,
    stats,
    isLoading,
    error,
    refetchTabs,
    upsertMeta,
  };
}
