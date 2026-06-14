import { nanoid } from "nanoid";
import type { Bar, Beat, Song, SongSection } from "@/types/song";

export function createEmptyBeat(): Beat {
  return {};
}

export function createBar(beatsPerBar = 4): Bar {
  return { id: nanoid(), beats: Array.from({ length: beatsPerBar }, createEmptyBeat) };
}

export function createSection(name = "Intro"): SongSection {
  return { id: nanoid(), name, bars: [] };
}

export function createSong(input: { title: string; key?: string; category?: string }): Song {
  const now = new Date().toISOString();
  return {
    id: nanoid(),
    title: input.title.trim(),
    key: input.key?.trim() ?? "",
    category: input.category?.trim() || undefined,
    sections: [],
    createdAt: now,
    updatedAt: now,
  };
}

export function cloneBar(bar: Bar): Bar {
  return { ...structuredClone(bar), id: nanoid() };
}

export function cloneSection(section: SongSection): SongSection {
  return {
    ...structuredClone(section),
    id: nanoid(),
    name: `${section.name} Copy`,
    bars: section.bars.map(cloneBar),
  };
}
