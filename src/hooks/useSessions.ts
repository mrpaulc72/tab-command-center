import { useState, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Session } from "../types/database";

interface UseSessionsReturn {
  sessions: Session[];
  isLoading: boolean;
  error: string | null;
  fetchSessions: () => Promise<void>;
  createSession: (name: string, tabIds: string[]) => Promise<void>;
  deleteSession: (id: string) => Promise<void>;
}

export function useSessions(userId: string): UseSessionsReturn {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const { data, error: err } = await supabase
      .from("sessions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (err) {
      setError(err.message);
    } else {
      setSessions((data as Session[]) ?? []);
    }
    setIsLoading(false);
  }, [userId]);

  const createSession = useCallback(
    async (name: string, tabIds: string[]) => {
      setError(null);
      const { error: err } = await supabase.from("sessions").insert({
        user_id: userId,
        name,
        tab_ids: tabIds,
      });

      if (err) {
        setError(err.message);
        return;
      }

      await fetchSessions();
    },
    [userId, fetchSessions],
  );

  const deleteSession = useCallback(
    async (id: string) => {
      setError(null);
      const { error: err } = await supabase
        .from("sessions")
        .delete()
        .eq("id", id);

      if (err) {
        setError(err.message);
        return;
      }

      setSessions((prev) => prev.filter((s) => s.id !== id));
    },
    [],
  );

  return {
    sessions,
    isLoading,
    error,
    fetchSessions,
    createSession,
    deleteSession,
  };
}
