"use client";

import { Copy, Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import type { ActiveBeat, EditorAction } from "@/store/editor-reducer";
import type { SongSection } from "@/types/song";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BarEditor } from "./BarEditor";

export function SectionEditor({ section, activeBeat, dispatch, defaultBeatsPerBar }: {
  section: SongSection;
  activeBeat: ActiveBeat;
  dispatch: React.Dispatch<EditorAction>;
  defaultBeatsPerBar: number;
}) {
  const addBar = () => dispatch({ type: "addBar", sectionId: section.id, beatsPerBar: defaultBeatsPerBar });

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <Input value={section.name} onChange={(e) => dispatch({ type: "renameSection", sectionId: section.id, name: e.target.value })} aria-label="Nama section" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="primary" onClick={addBar}><Plus className="mr-1 inline size-4" />Tambah Birama</Button>
        <Button variant="ghost" onClick={() => dispatch({ type: "moveSection", sectionId: section.id, direction: -1 })}><ArrowUp className="inline size-4" /></Button>
        <Button variant="ghost" onClick={() => dispatch({ type: "moveSection", sectionId: section.id, direction: 1 })}><ArrowDown className="inline size-4" /></Button>
        <Button variant="ghost" onClick={() => dispatch({ type: "duplicateSection", sectionId: section.id })}><Copy className="mr-1 inline size-4" />Duplikat</Button>
        <Button variant="ghost" className="text-red-600" onClick={() => dispatch({ type: "deleteSection", sectionId: section.id })}><Trash2 className="mr-1 inline size-4" />Hapus</Button>
      </div>
      <div className="mt-4 space-y-3">
        {section.bars.map((bar) => (
          <BarEditor
            key={bar.id}
            sectionId={section.id}
            bar={bar}
            activeBeat={activeBeat}
            onSelectBeat={(beatIndex) => dispatch({ type: "setActiveBeat", activeBeat: { sectionId: section.id, barId: bar.id, beatIndex } })}
            onDuplicate={() => dispatch({ type: "duplicateBar", sectionId: section.id, barId: bar.id })}
            onDelete={() => dispatch({ type: "deleteBar", sectionId: section.id, barId: bar.id })}
            onMove={(direction) => dispatch({ type: "moveBar", sectionId: section.id, barId: bar.id, direction })}
            onRepeat={(repeat) => dispatch({ type: "setBarRepeat", sectionId: section.id, barId: bar.id, repeat })}
          />
        ))}
        {section.bars.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500 dark:border-slate-700">Belum ada birama. Tap “Tambah Birama”.</p>}
        {section.bars.length > 0 && (
          <Button variant="primary" className="w-full border-2 border-dashed border-amber-300 bg-amber-400 text-slate-950 hover:bg-amber-300" onClick={addBar}>
            <Plus className="mr-1 inline size-4" />Tambah Birama di Bawah
          </Button>
        )}
      </div>
    </section>
  );
}
