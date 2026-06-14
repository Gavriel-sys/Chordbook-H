"use client";

import type { Beat } from "@/types/song";
import { renderBeat } from "@/lib/song-renderer";

export function BeatCell({ beat, active, onClick }: { beat: Beat; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`min-h-12 flex-1 rounded-xl border px-2 py-2 font-mono text-lg font-bold transition ${
        active
          ? "border-amber-400 bg-amber-100 text-slate-950 ring-2 ring-amber-300 dark:bg-amber-300"
          : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      }`}
    >
      {renderBeat(beat)}
    </button>
  );
}
