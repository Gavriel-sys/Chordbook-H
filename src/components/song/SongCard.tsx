"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Song } from "@/types/song";
import { formatDate } from "@/utils/date";
import { Button } from "@/components/ui/Button";

export function SongCard({ song, onDelete }: { song: Song; onDelete: (id: string) => void }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/songs/${song.id}`} className="block">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-950 dark:text-white">{song.title}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Key: {song.key || "-"}{song.category ? ` • ${song.category}` : ""}</p>
            <p className="mt-1 text-xs text-slate-400">Terakhir diedit: {formatDate(song.updatedAt)}</p>
          </div>
        </div>
      </Link>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Link href={`/songs/${song.id}/preview`} className="col-span-1">
          <Button variant="primary" className="w-full"><Eye className="mr-1 inline size-4" />Preview</Button>
        </Link>
        <Link href={`/songs/${song.id}`} className="col-span-1">
          <Button className="w-full"><Pencil className="mr-1 inline size-4" />Edit</Button>
        </Link>
        <Button variant="ghost" className="w-full text-red-600" onClick={() => onDelete(song.id)} aria-label={`Hapus ${song.title}`}>
          <Trash2 className="mr-1 inline size-4" /> Hapus
        </Button>
      </div>
    </article>
  );
}
