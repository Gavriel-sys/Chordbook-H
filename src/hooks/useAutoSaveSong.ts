"use client";

import { useEffect, useRef, useState } from "react";
import { saveSong } from "@/lib/db";
import type { Song } from "@/types/song";

export function useAutoSaveSong(song: Song | null, enabled = true) {
  const first = useRef(true);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    if (!song || !enabled) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = window.setTimeout(async () => {
      try {
        setStatus("saving");
        await saveSong({ ...song, updatedAt: new Date().toISOString() });
        setStatus("saved");
      } catch {
        setStatus("error");
      }
    }, 500);
    return () => window.clearTimeout(timer);
  }, [song, enabled]);

  return status;
}
