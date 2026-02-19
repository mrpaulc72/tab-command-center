import { useState, useCallback, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { UserSettings } from "../types/database";

interface UseUserSettingsReturn {
  settings: UserSettings | null;
  isLoading: boolean;
  fetchSettings: () => Promise<void>;
}

export function useUserSettings(userId: string): UseUserSettingsReturn {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("user_settings")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (!error && data) {
      setSettings(data as UserSettings);
    }
    setIsLoading(false);
  }, [userId]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data, error } = await supabase
        .from("user_settings")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (!cancelled) {
        if (!error && data) {
          setSettings(data as UserSettings);
        }
        setIsLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [userId]);

  return { settings, isLoading, fetchSettings };
}
