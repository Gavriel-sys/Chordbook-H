"use client";

import Link from "next/link";
import { ChangeEvent, useEffect, useState } from "react";
import { nanoid } from "nanoid";
import { notifyThemeChanged } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { defaultSettings, getAllSongs, getSettings, saveSettings, saveSong } from "@/lib/db";
import { downloadTextFile, readJsonFile, songsToBackupJson } from "@/lib/export-import";
import { createSampleSong } from "@/lib/sample-song";
import { parseSongsImport } from "@/lib/validators";
import type { AppSettings, Song } from "@/types/song";

function copyWithNewIds(song: Song): Song {
  const now = new Date().toISOString();
  return {
    ...song,
    id: nanoid(),
    title: song.title,
    createdAt: now,
    updatedAt: now,
    sections: song.sections.map((section) => ({
      ...section,
      id: nanoid(),
      bars: section.bars.map((bar) => ({ ...bar, id: nanoid() })),
    })),
  };
}

export default function SettingsPage() {
  const [settings, setSettingsState] = useState<AppSettings>(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getSettings().then(setSettingsState).catch(() => setMessage("Gagal memuat settings."));
  }, []);

  async function update(next: AppSettings) {
    setSettingsState(next);
    await saveSettings(next);
    notifyThemeChanged();
    setMessage("Settings tersimpan.");
  }

  async function exportAll() {
    const songs = await getAllSongs();
    downloadTextFile("chordbook-backup.json", songsToBackupJson(songs), "application/json");
  }

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data = await readJsonFile(file);
      const parsed = parseSongsImport(data);
      if (!parsed.ok) {
        setMessage(parsed.error);
        return;
      }
      await Promise.all(parsed.songs.map((song) => saveSong(copyWithNewIds(song))));
      setMessage(`${parsed.songs.length} lagu berhasil diimport sebagai salinan.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Import gagal.");
    } finally {
      event.target.value = "";
    }
  }

  async function addSample() {
    await saveSong(createSampleSong());
    setMessage("Sample Imanuel ditambahkan.");
  }

  return (
    <div className="space-y-5">
      <header>
        <Link href="/songs" className="text-sm text-slate-500">← Daftar lagu</Link>
        <h1 className="mt-2 text-3xl font-black">Settings</h1>
      </header>

      {message && <p className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">{message}</p>}

      <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold">Backup</h2>
        <Button variant="primary" className="w-full" onClick={exportAll}>Export Semua Lagu JSON</Button>
        <label className="block">
          <span className="mb-2 block font-semibold">Import Backup JSON</span>
          <Input type="file" accept="application/json,.json" onChange={importFile} />
        </label>
        <Button className="w-full" onClick={addSample}>Tambah Sample Lagu Imanuel</Button>
      </section>

      <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold">Preferensi Editor</h2>
        <p className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-950 dark:text-slate-300">
          Input chord sekarang tidak auto pindah beat supaya kamu bisa tambah modifier seperti m, sus, #, b, atau slash bass dulu. Pakai tombol “Lanjut Beat →” kalau sudah selesai.
        </p>
        <label className="block space-y-2">
          <span>Font size preview</span>
          <Input type="number" min={14} max={42} value={settings.fontSize} onChange={(e) => update({ ...settings, fontSize: Number(e.target.value) })} />
        </label>
        <label className="block space-y-2">
          <span>Default beat per birama</span>
          <Input type="number" min={1} max={8} value={settings.defaultBeatsPerBar} onChange={(e) => update({ ...settings, defaultBeatsPerBar: Number(e.target.value) })} />
        </label>
        <label className="block space-y-2">
          <span>Theme</span>
          <select className="min-h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 dark:border-slate-700 dark:bg-slate-900" value={settings.theme} onChange={(e) => update({ ...settings, theme: e.target.value as AppSettings["theme"] })}>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </section>
    </div>
  );
}
