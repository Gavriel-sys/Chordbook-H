"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useSongs } from "@/hooks/useSongs";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SongCard } from "./SongCard";

export function SongList() {
  const { filteredSongs, query, setQuery, loading, error, removeSong } = useSongs();

  async function handleDelete(id: string) {
    if (!window.confirm("Hapus lagu ini dari database lokal?")) return;
    await removeSong(id);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul lagu..." aria-label="Cari lagu" />
        <Link href="/songs/new">
          <Button variant="primary" className="whitespace-nowrap"><Plus className="mr-1 inline size-4" /> Lagu</Button>
        </Link>
      </div>
      {loading && <p className="text-slate-500">Memuat lagu...</p>}
      {error && <p className="rounded-2xl bg-red-50 p-3 text-red-700 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
      {!loading && filteredSongs.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
          <h2 className="text-lg font-bold">Belum ada lagu</h2>
          <p className="mt-2 text-sm text-slate-500">Mulai buat lagu pertama, lalu input chord pakai tombol besar.</p>
          <Link href="/songs/new" className="mt-4 inline-block"><Button variant="primary">Tambah Lagu</Button></Link>
        </div>
      )}
      <div className="space-y-3">{filteredSongs.map((song) => <SongCard key={song.id} song={song} onDelete={handleDelete} />)}</div>
    </div>
  );
}
