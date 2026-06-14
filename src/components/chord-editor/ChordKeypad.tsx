"use client";

import type { ChordNumber } from "@/types/song";
import { Button } from "@/components/ui/Button";
import type { ActiveBeat } from "@/store/editor-reducer";

const numbers: ChordNumber[] = ["1", "2", "3", "4", "5", "6", "7"];

export function ChordKeypad({ activeBeat, slashMode, onNumber, onModifier, onSlash, onBass, onClear, onPrevious, onNext }: {
  activeBeat: ActiveBeat;
  slashMode: boolean;
  onNumber: (number: ChordNumber) => void;
  onModifier: (modifier: "minor" | "sus" | "sharp" | "flat") => void;
  onSlash: () => void;
  onBass: (bass: ChordNumber) => void;
  onClear: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="sticky bottom-0 z-30 -mx-4 border-t border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 sm:mx-0 sm:rounded-t-3xl">
      <p className="mb-2 text-center text-sm text-slate-500">{activeBeat ? "Input chord ke beat aktif" : "Pilih beat dulu"}</p>
      <div className="grid grid-cols-4 gap-2">
        {numbers.slice(0, 4).map((n) => <Button key={n} disabled={!activeBeat} variant="primary" className="text-xl" onClick={() => onNumber(n)}>{n}</Button>)}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {numbers.slice(4).map((n) => <Button key={n} disabled={!activeBeat} variant="primary" className="text-xl" onClick={() => onNumber(n)}>{n}</Button>)}
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Button disabled={!activeBeat} onClick={() => onModifier("minor")}>m</Button>
        <Button disabled={!activeBeat} onClick={() => onModifier("sus")}>sus</Button>
        <Button disabled={!activeBeat} onClick={() => onModifier("sharp")}>#</Button>
        <Button disabled={!activeBeat} onClick={() => onModifier("flat")}>b</Button>
        <Button disabled={!activeBeat} variant={slashMode ? "primary" : "secondary"} onClick={onSlash}>/</Button>
      </div>
      {slashMode && <div className="mt-2 grid grid-cols-7 gap-1">{numbers.map((n) => <Button key={n} className="px-2" onClick={() => onBass(n)}>/{n}</Button>)}</div>}
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Button disabled={!activeBeat} onClick={onPrevious}>← Beat</Button>
        <Button disabled={!activeBeat} variant="danger" onClick={onClear}>Clear</Button>
        <Button disabled={!activeBeat} variant="primary" onClick={onNext}>Beat →</Button>
      </div>
    </div>
  );
}
