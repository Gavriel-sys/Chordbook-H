# ChordBook

ChordBook adalah PWA local-first untuk mencatat chord angka lagu pribadi. Aplikasi ini dibuat sesuai PRD: input chord tap-first melalui beat grid dan keypad, auto-format `|` dan `.`, preview besar untuk latihan/pelayanan, serta penyimpanan lokal di IndexedDB.

## Fitur MVP

- Daftar lagu dengan search real-time.
- Buat/hapus lagu.
- Editor section + birama 4 beat.
- Chord keypad: `1-7`, `m`, `sus`, `#`, `b`, slash bass `/1` sampai `/7`, dan clear.
- Auto-format preview plain text.
- Export satu lagu TXT/JSON.
- Export/import semua lagu JSON dari Settings.
- Sample lagu `Imanuel` untuk QA.
- PWA manifest, icons, dan service worker sederhana.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000/songs`.

## Validasi

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

## Catatan

Data lagu tersimpan lokal di IndexedDB browser/device. Tidak ada login, backend, analytics, atau cloud sync di MVP.
