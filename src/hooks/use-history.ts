"use client";

import { useState, useEffect, useCallback } from "react";
import type { StoredLookup } from "@/types/enrichment";
import {
  getLookups,
  deleteLookup as deleteFromStorage,
  clearLookups as clearFromStorage,
} from "@/lib/storage";

interface UseHistoryReturn {
  lookups: StoredLookup[];
  refresh: () => void;
  deleteLookup: (id: string) => void;
  clearAll: () => void;
}

export function useHistory(): UseHistoryReturn {
  const [lookups, setLookups] = useState<StoredLookup[]>([]);

  const refresh = useCallback(() => {
    setLookups(getLookups());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function deleteLookup(id: string) {
    deleteFromStorage(id);
    refresh();
  }

  function clearAll() {
    clearFromStorage();
    refresh();
  }

  return { lookups, refresh, deleteLookup, clearAll };
}
