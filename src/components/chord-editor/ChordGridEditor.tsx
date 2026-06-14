"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { Song } from "@/types/song";
import { editorReducer, initialEditorState } from "@/store/editor-reducer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ChordKeypad } from "./ChordKeypad";
import { SectionEditor } from "./SectionEditor";

const defaultSections = ["Intro", "Verse", "Pre-Chorus", "Chorus", "Bridge", "Interlude", "Outro", "Custom"];

export function ChordGridEditor({ song, onChange, defaultBeatsPerBar = 4 }: {
  song: Song;
  onChange: (song: Song) => void;
  defaultBeatsPerBar?: number;
}) {
  const [state, dispatch] = useReducer(editorReducer, song, initialEditorState);
  const [customSection, setCustomSection] = useState("");
  const didMount = useRef(false);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    void onChange(state.song);
  }, [state.song, onChange]);

  function addSection(name: string) {
    if (name === "Custom") {
      const custom = customSection.trim() || window.prompt("Nama section custom?") || "Custom";
      setCustomSection("");
      dispatch({ type: "addSection", name: custom });
      return;
    }
    dispatch({ type: "addSection", name });
  }

  return (
    <div className="space-y-4 pb-72">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold">Catatan Manual</h2>
        <Textarea
          rows={3}
          placeholder="Catatan bebas: intro pelan, ulang chorus, cue worship leader, dll."
          value={state.song.notes ?? ""}
          onChange={(event) => dispatch({ type: "setSongNotes", notes: event.target.value })}
        />
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold">Tambah Section</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {defaultSections.map((name) => <Button key={name} onClick={() => addSection(name)}><Plus className="mr-1 inline size-4" />{name}</Button>)}
        </div>
        <Input className="mt-3" placeholder="Nama custom section opsional" value={customSection} onChange={(e) => setCustomSection(e.target.value)} />
      </div>
      {state.song.sections.map((section) => <SectionEditor key={section.id} section={section} activeBeat={state.activeBeat} dispatch={dispatch} defaultBeatsPerBar={defaultBeatsPerBar} />)}
      {state.song.sections.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">Tambah section dulu, lalu tambah birama.</div>}
      <ChordKeypad
        activeBeat={state.activeBeat}
        slashMode={state.slashMode}
        onNumber={(number) => dispatch({ type: "setChordNumber", number, autoAdvance: false })}
        onModifier={(modifier) => dispatch({ type: "toggleModifier", modifier })}
        onSlash={() => dispatch({ type: "enterSlashMode" })}
        onBass={(bass) => dispatch({ type: "setBass", bass })}
        onClear={() => dispatch({ type: "clearBeat" })}
        onPrevious={() => dispatch({ type: "moveActiveBeat", direction: -1 })}
        onNext={() => dispatch({ type: "advanceBeat" })}
      />
    </div>
  );
}
