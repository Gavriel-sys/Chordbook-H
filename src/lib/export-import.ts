import { renderSongText } from "@/lib/song-renderer";
import type { Song } from "@/types/song";

export function songToPlainText(song: Song): string {
  return renderSongText(song);
}

export function songToJson(song: Song): string {
  return JSON.stringify(song, null, 2);
}

export function songsToBackupJson(songs: Song[]): string {
  return JSON.stringify({ exportedAt: new Date().toISOString(), version: 1, songs }, null, 2);
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function readJsonFile(file: File): Promise<unknown> {
  return JSON.parse(await file.text());
}
