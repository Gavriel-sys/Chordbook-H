"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { createSong } from "@/lib/song-factory";
import { saveSong } from "@/lib/db";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function NewSongPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [key, setKey] = useState("");
  const [category, setCategory] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    const song = createSong({ title, key, category });
    await saveSong(song);
    router.push(`/songs/${song.id}`);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <header>
        <Link href="/songs" className="text-sm text-slate-500">← Kembali</Link>
        <h1 className="mt-2 text-3xl font-black">Tambah Lagu</h1>
      </header>
      <label className="block space-y-2"><span className="font-semibold">Judul lagu *</span><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Imanuel" autoFocus /></label>
      <label className="block space-y-2"><span className="font-semibold">Nada dasar / key</span><Input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Contoh: E" /></label>
      <label className="block space-y-2"><span className="font-semibold">Kategori opsional</span><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Pelayanan, latihan, dll" /></label>
      <Button variant="primary" className="w-full" disabled={!title.trim() || saving}>{saving ? "Menyimpan..." : "Simpan & Buka Editor"}</Button>
    </form>
  );
}
