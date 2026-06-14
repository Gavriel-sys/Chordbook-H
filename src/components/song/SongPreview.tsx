import type { Song } from "@/types/song";
import { renderSongText } from "@/lib/song-renderer";

export function SongPreview({ song, fontSize = 20 }: { song: Song; fontSize?: number }) {
  return (
    <div className="rounded-3xl bg-slate-950 p-5 text-slate-50 shadow-xl dark:bg-black">
      <h1 className="text-3xl font-black tracking-tight">{song.title}</h1>
      {song.key && <p className="mt-1 text-amber-300">Key: {song.key}</p>}
      <pre className="mt-6 whitespace-pre-wrap font-mono leading-relaxed" style={{ fontSize }}>
        {renderSongText(song)}
      </pre>
    </div>
  );
}
