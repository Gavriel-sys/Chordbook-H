"use client";

import { Copy, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import type { ActiveBeat } from "@/store/editor-reducer";
import type { Bar } from "@/types/song";
import { Button } from "@/components/ui/Button";
import { BeatCell } from "./BeatCell";

const repeatOptions = ["2x", "3x", ":||"];

export function BarEditor({ sectionId, bar, activeBeat, onSelectBeat, onDuplicate, onDelete, onMove, onRepeat }: {
  sectionId: string;
  bar: Bar;
  activeBeat: ActiveBeat;
  onSelectBeat: (beatIndex: number) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMove: (direction: -1 | 1) => void;
  onRepeat: (repeat?: string) => void;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">
      <div className="flex items-center gap-1 font-mono text-xl">
        <span className="font-black text-slate-400">|</span>
        {bar.beats.map((beat, index) => (
          <BeatCell key={index} beat={beat} active={activeBeat?.sectionId === sectionId && activeBeat.barId === bar.id && activeBeat.beatIndex === index} onClick={() => onSelectBeat(index)} />
        ))}
        <span className="font-black text-slate-400">|{bar.repeat ?? ""}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {repeatOptions.map((repeat) => (
          <Button key={repeat} variant={bar.repeat === repeat ? "primary" : "secondary"} onClick={() => onRepeat(bar.repeat === repeat ? undefined : repeat)}>
            {repeat}
          </Button>
        ))}
        {bar.repeat && <Button variant="ghost" onClick={() => onRepeat(undefined)}>Clear repeat</Button>}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button variant="ghost" onClick={() => onMove(-1)}><ArrowUp className="inline size-4" /></Button>
        <Button variant="ghost" onClick={() => onMove(1)}><ArrowDown className="inline size-4" /></Button>
        <Button variant="ghost" onClick={onDuplicate}><Copy className="mr-1 inline size-4" />Duplikat</Button>
        <Button variant="ghost" className="text-red-600" onClick={onDelete}><Trash2 className="mr-1 inline size-4" />Hapus</Button>
      </div>
    </div>
  );
}
