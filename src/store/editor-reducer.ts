import { cloneBar, cloneSection, createBar, createSection } from "@/lib/song-factory";
import type { ChordNumber, Song } from "@/types/song";

export type ActiveBeat = { sectionId: string; barId: string; beatIndex: number } | null;
export type EditorState = { song: Song; activeBeat: ActiveBeat; slashMode: boolean };

type Modifier = "minor" | "sus" | "sharp" | "flat";

export type EditorAction =
  | { type: "setActiveBeat"; activeBeat: ActiveBeat }
  | { type: "replaceSong"; song: Song }
  | { type: "addSection"; name: string }
  | { type: "renameSection"; sectionId: string; name: string }
  | { type: "deleteSection"; sectionId: string }
  | { type: "duplicateSection"; sectionId: string }
  | { type: "moveSection"; sectionId: string; direction: -1 | 1 }
  | { type: "addBar"; sectionId: string; beatsPerBar?: number }
  | { type: "deleteBar"; sectionId: string; barId: string }
  | { type: "duplicateBar"; sectionId: string; barId: string }
  | { type: "moveBar"; sectionId: string; barId: string; direction: -1 | 1 }
  | { type: "setBarRepeat"; sectionId: string; barId: string; repeat?: string }
  | { type: "setSongNotes"; notes: string }
  | { type: "setChordNumber"; number: ChordNumber; autoAdvance?: boolean }
  | { type: "toggleModifier"; modifier: Modifier }
  | { type: "enterSlashMode" }
  | { type: "setBass"; bass: ChordNumber }
  | { type: "moveActiveBeat"; direction: -1 | 1 }
  | { type: "advanceBeat" }
  | { type: "clearBeat" };

export function initialEditorState(song: Song): EditorState {
  return { song, activeBeat: null, slashMode: false };
}

function touch(song: Song): Song {
  return { ...song, updatedAt: new Date().toISOString() };
}

function move<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (index < 0 || target < 0 || target >= items.length) return items;
  const copy = [...items];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}

function updateActiveBeat(state: EditorState, updater: (chord: NonNullable<Song["sections"][number]["bars"][number]["beats"][number]["chord"]> | undefined) => NonNullable<Song["sections"][number]["bars"][number]["beats"][number]["chord"]> | undefined, autoAdvance = false): EditorState {
  if (!state.activeBeat) return state;
  const { sectionId, barId, beatIndex } = state.activeBeat;
  let nextActive = state.activeBeat;
  const sections = state.song.sections.map((section) => {
    if (section.id !== sectionId) return section;
    return {
      ...section,
      bars: section.bars.map((bar) => {
        if (bar.id !== barId) return bar;
        const beats = bar.beats.map((beat, index) => (index === beatIndex ? { ...beat, chord: updater(beat.chord) } : beat));
        if (autoAdvance && beatIndex < beats.length - 1) nextActive = { sectionId, barId, beatIndex: beatIndex + 1 };
        return { ...bar, beats };
      }),
    };
  });
  return { ...state, song: touch({ ...state.song, sections }), activeBeat: nextActive, slashMode: false };
}

export function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "replaceSong":
      return initialEditorState(action.song);
    case "setActiveBeat":
      return { ...state, activeBeat: action.activeBeat, slashMode: false };
    case "addSection":
      return { ...state, song: touch({ ...state.song, sections: [...state.song.sections, createSection(action.name)] }) };
    case "renameSection":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => (s.id === action.sectionId ? { ...s, name: action.name } : s)) }) };
    case "deleteSection":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.filter((s) => s.id !== action.sectionId) }), activeBeat: state.activeBeat?.sectionId === action.sectionId ? null : state.activeBeat };
    case "duplicateSection":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.flatMap((s) => (s.id === action.sectionId ? [s, cloneSection(s)] : [s])) }) };
    case "moveSection": {
      const index = state.song.sections.findIndex((s) => s.id === action.sectionId);
      return { ...state, song: touch({ ...state.song, sections: move(state.song.sections, index, action.direction) }) };
    }
    case "addBar":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => (s.id === action.sectionId ? { ...s, bars: [...s.bars, createBar(action.beatsPerBar ?? 4)] } : s)) }) };
    case "deleteBar":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => (s.id === action.sectionId ? { ...s, bars: s.bars.filter((b) => b.id !== action.barId) } : s)) }), activeBeat: state.activeBeat?.barId === action.barId ? null : state.activeBeat };
    case "duplicateBar":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => (s.id === action.sectionId ? { ...s, bars: s.bars.flatMap((b) => (b.id === action.barId ? [b, cloneBar(b)] : [b])) } : s)) }) };
    case "moveBar":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => {
        if (s.id !== action.sectionId) return s;
        const index = s.bars.findIndex((b) => b.id === action.barId);
        return { ...s, bars: move(s.bars, index, action.direction) };
      }) }) };
    case "setBarRepeat":
      return { ...state, song: touch({ ...state.song, sections: state.song.sections.map((s) => (s.id === action.sectionId ? { ...s, bars: s.bars.map((b) => (b.id === action.barId ? { ...b, repeat: action.repeat || undefined } : b)) } : s)) }) };
    case "setSongNotes":
      return { ...state, song: touch({ ...state.song, notes: action.notes }) };
    case "setChordNumber":
      return updateActiveBeat(state, (chord) => ({ ...chord, number: action.number }), action.autoAdvance);
    case "toggleModifier":
      return updateActiveBeat(state, (chord) => {
        if (!chord) return chord;
        const next = { ...chord, [action.modifier]: !chord[action.modifier] };
        if (action.modifier === "sharp" && next.sharp) next.flat = false;
        if (action.modifier === "flat" && next.flat) next.sharp = false;
        return next;
      });
    case "enterSlashMode":
      return { ...state, slashMode: true };
    case "setBass":
      return updateActiveBeat(state, (chord) => (chord ? { ...chord, bass: action.bass } : chord));
    case "moveActiveBeat": {
      if (!state.activeBeat) return state;
      const { sectionId, barId, beatIndex } = state.activeBeat;
      const section = state.song.sections.find((s) => s.id === sectionId);
      const bar = section?.bars.find((b) => b.id === barId);
      if (!bar) return state;
      const nextIndex = beatIndex + action.direction;
      if (nextIndex < 0 || nextIndex >= bar.beats.length) return state;
      return { ...state, activeBeat: { sectionId, barId, beatIndex: nextIndex }, slashMode: false };
    }
    case "advanceBeat": {
      if (!state.activeBeat) return state;
      const { sectionId, barId, beatIndex } = state.activeBeat;
      const section = state.song.sections.find((s) => s.id === sectionId);
      const bar = section?.bars.find((b) => b.id === barId);
      if (!bar || beatIndex >= bar.beats.length - 1) return state;
      return { ...state, activeBeat: { sectionId, barId, beatIndex: beatIndex + 1 }, slashMode: false };
    }
    case "clearBeat":
      return updateActiveBeat(state, () => undefined);
    default:
      return state;
  }
}
