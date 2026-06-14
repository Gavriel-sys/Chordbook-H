import Link from "next/link";
import { Settings } from "lucide-react";
import { SongList } from "@/components/song/SongList";
import { Button } from "@/components/ui/Button";

export default function SongsPage() {
  return (
    <div className="space-y-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">Chord angka pribadi</p>
          <h1 className="text-3xl font-black tracking-tight">ChordBook</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Catat chord lagu pakai tap, bukan simbol manual.</p>
        </div>
        <Link href="/settings"><Button variant="ghost" aria-label="Settings"><Settings className="size-5" /></Button></Link>
      </header>
      <SongList />
    </div>
  );
}
