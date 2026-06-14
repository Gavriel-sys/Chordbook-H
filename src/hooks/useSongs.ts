"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { deleteSong, getAllSongs } from "@/lib/db";
import type { Song } from "@/types/song";

export function useSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setSongs(await getAllSongs());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat lagu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    getAllSongs()
      .then((loadedSongs) => {
        if (cancelled) return;
        setSongs(loadedSongs);
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Gagal memuat lagu.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const removeSong = useCallback(async (id: string) => {
    await deleteSong(id);
    await refresh();
  }, [refresh]);

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter((song) => song.title.toLowerCase().includes(q));
  }, [songs, query]);

  return { songs, filteredSongs, query, setQuery, loading, error, refresh, removeSong };
}
