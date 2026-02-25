"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getApiKey as getFromStorage,
  setApiKey as setInStorage,
  clearApiKey as clearFromStorage,
} from "@/lib/storage";

interface UseApiKeyReturn {
  apiKey: string | null;
  setApiKey: (key: string) => void;
  clearApiKey: () => void;
}

export function useApiKey(): UseApiKeyReturn {
  const [apiKey, setApiKeyState] = useState<string | null>(null);

  useEffect(() => {
    setApiKeyState(getFromStorage());
  }, []);

  const setApiKey = useCallback((key: string) => {
    setInStorage(key);
    setApiKeyState(key);
  }, []);

  const clearApiKey = useCallback(() => {
    clearFromStorage();
    setApiKeyState(null);
  }, []);

  return { apiKey, setApiKey, clearApiKey };
}
