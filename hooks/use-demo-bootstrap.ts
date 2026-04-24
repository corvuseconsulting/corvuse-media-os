"use client";

import { useEffect } from "react";
import { useAppStore } from "@/hooks/use-app-store";

export function useDemoBootstrap() {
  const initialize = useAppStore((state) => state.initialize);
  const hydrated = useAppStore((state) => state.hydrated);

  useEffect(() => {
    if (!hydrated) {
      initialize();
    }
  }, [hydrated, initialize]);
}
