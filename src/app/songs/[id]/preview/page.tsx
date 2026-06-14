"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Copy, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SongPreview } from "@/components/song/SongPreview";
import { getSettings, getSong } from "@/lib/db";
import { downloadTextFile, songToPlainText } from "@/lib/export-import";
import type { Song } from "@/types/song";
import { slugifyFilename } from "@/utils/date";

export default function PreviewPage() {
  const params = useParams<{ id: string }>();
  const [song, setSong] = useState<Song | null>(null);
  const [fontSize, setFontSize] = useState(20);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      const [loadedSong, settings] = await Promise.all([getSong(params.id), getSettings()]);
      setSong(loadedSong ?? null);
      setFontSize(settings.fontSize);
    }
    void load();
  }, [params.id]);

  if (!song) return <p>Memuat preview...</p>;

  async function copyText() {
    if (!song) return;
    await navigator.clipboard.writeText(songToPlainText(song));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  async function fullscreen() {
    await document.documentElement.requestFullscreen?.();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Link href={`/songs/${song.id}`}><Button>← Editor</Button></Link>
        <Button variant="primary" onClick={copyText}><Copy className="mr-1 inline size-4" />{copied ? "Tersalin" : "Copy"}</Button>
        <Button onClick={() => setFontSize((size) => Math.max(14, size - 2))}>A-</Button>
        <Button onClick={() => setFontSize((size) => Math.min(48, size + 2))}>A+</Button>
        <Button onClick={fullscreen}><Maximize2 className="mr-1 inline size-4" />Fullscreen</Button>
        <Button onClick={() => downloadTextFile(`${slugifyFilename(song.title)}.txt`, songToPlainText(song), "text/plain")}>Download TXT</Button>
      </div>
      <SongPreview song={song} fontSize={fontSize} />
    </div>
  );
}
