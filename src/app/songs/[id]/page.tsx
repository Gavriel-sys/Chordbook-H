"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Download, Eye } from "lucide-react";
import { ChordGridEditor } from "@/components/chord-editor/ChordGridEditor";
import { Button } from "@/components/ui/Button";
import { getSettings, getSong, saveSong } from "@/lib/db";
import { downloadTextFile, songToJson, songToPlainText } from "@/lib/export-import";
import type { AppSettings, Song } from "@/types/song";
import { slugifyFilename } from "@/utils/date";

export default function SongEditorPage() {
  const params = useParams<{ id: string }>();
  const [song, setSong] = useState<Song | null>(null);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Memuat...");

  useEffect(() => {
    async function load() {
      const [loadedSong, loadedSettings] = await Promise.all([getSong(params.id), getSettings()]);
      setSong(loadedSong ?? null);
      setSettings(loadedSettings);
      setLoading(false);
      setStatus(loadedSong ? "Tersimpan lokal" : "Lagu tidak ditemukan");
    }
    void load();
  }, [params.id]);

  const handleChange = useCallback(async (nextSong: Song) => {
    setSong(nextSong);
    setStatus("Menyimpan...");
    await saveSong(nextSong);
    setStatus("Tersimpan lokal");
  }, []);

  if (loading) return <p>Memuat editor...</p>;
  if (!song) return <div className="space-y-3"><p>Lagu tidak ditemukan.</p><Link href="/songs"><Button>Kembali</Button></Link></div>;

  const filename = slugifyFilename(song.title);

  return (
    <div className="space-y-4">
      <header className="rounded-3xl bg-slate-950 p-5 text-white dark:bg-black">
        <Link href="/songs" className="text-sm text-slate-300">← Daftar lagu</Link>
        <h1 className="mt-2 text-3xl font-black">{song.title}</h1>
        <p className="text-amber-300">Key: {song.key || "-"}</p>
        <p className="mt-1 text-xs text-slate-400">{status}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/songs/${song.id}/preview`}><Button variant="primary"><Eye className="mr-1 inline size-4" />Preview</Button></Link>
          <Button onClick={() => downloadTextFile(`${filename}.txt`, songToPlainText(song), "text/plain")}><Download className="mr-1 inline size-4" />TXT</Button>
          <Button onClick={() => downloadTextFile(`${filename}.json`, songToJson(song), "application/json")}>JSON</Button>
        </div>
      </header>
      <ChordGridEditor song={song} onChange={handleChange} defaultBeatsPerBar={settings?.defaultBeatsPerBar ?? 4} />
    </div>
  );
}
