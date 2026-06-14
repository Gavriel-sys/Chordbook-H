"use client";

import Dexie, { type Table } from "dexie";
import type { AppSettings, Song } from "@/types/song";

class ChordBookDb extends Dexie {
  songs!: Table<Song, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super("chordbook_db");
    this.version(1).stores({
      songs: "&id, title, key, category, updatedAt, createdAt",
      settings: "&id",
    });
  }
}

export const db = new ChordBookDb();

export const defaultSettings: AppSettings = {
  id: "default",
  theme: "system",
  fontSize: 20,
  autoAdvanceBeat: false,
  defaultBeatsPerBar: 4,
};

export async function getAllSongs(): Promise<Song[]> {
  return db.songs.orderBy("updatedAt").reverse().toArray();
}

export async function getSong(id: string): Promise<Song | undefined> {
  return db.songs.get(id);
}

export async function saveSong(song: Song): Promise<string> {
  await db.songs.put(song);
  return song.id;
}

export async function deleteSong(id: string): Promise<void> {
  await db.songs.delete(id);
}

export async function getSettings(): Promise<AppSettings> {
  const settings = await db.settings.get("default");
  if (settings) return settings;
  await db.settings.put(defaultSettings);
  return defaultSettings;
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await db.settings.put(settings);
}
