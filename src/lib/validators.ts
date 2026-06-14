import type { Bar, Beat, ChordNumber, ChordToken, Song, SongSection } from "@/types/song";

const chordNumbers = new Set(["1", "2", "3", "4", "5", "6", "7"]);

export function isChordNumber(value: unknown): value is ChordNumber {
  return typeof value === "string" && chordNumbers.has(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isChordToken(value: unknown): value is ChordToken {
  if (!isRecord(value) || !isChordNumber(value.number)) return false;
  if (value.bass !== undefined && !isChordNumber(value.bass)) return false;
  return ["minor", "sus", "sharp", "flat"].every((key) => value[key] === undefined || typeof value[key] === "boolean");
}

function isBeat(value: unknown): value is Beat {
  if (!isRecord(value)) return false;
  return value.chord === undefined || isChordToken(value.chord);
}

function isBar(value: unknown): value is Bar {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    Array.isArray(value.beats) &&
    value.beats.every(isBeat) &&
    (value.repeat === undefined || typeof value.repeat === "string")
  );
}

function isSection(value: unknown): value is SongSection {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    Array.isArray(value.bars) &&
    value.bars.every(isBar)
  );
}

export function isSong(value: unknown): value is Song {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    value.title.trim().length > 0 &&
    typeof value.key === "string" &&
    (value.category === undefined || typeof value.category === "string") &&
    (value.notes === undefined || typeof value.notes === "string") &&
    Array.isArray(value.sections) &&
    value.sections.every(isSection) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
}

export function parseSongsImport(value: unknown): { ok: true; songs: Song[] } | { ok: false; error: string } {
  const candidate = Array.isArray(value)
    ? value
    : isRecord(value) && Array.isArray(value.songs)
      ? value.songs
      : isSong(value)
        ? [value]
        : null;

  if (!candidate) return { ok: false, error: "Format JSON tidak dikenali." };
  if (!candidate.every(isSong)) return { ok: false, error: "Ada data lagu yang tidak valid." };
  return { ok: true, songs: candidate };
}
