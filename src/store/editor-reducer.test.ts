import { describe, expect, it } from 'vitest';
import { createSong } from '@/lib/song-factory';
import { editorReducer, initialEditorState } from './editor-reducer';

describe('editor reducer', () => {
  it('adds section and bar, then inputs slash chord without manual symbols', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Intro' });
    const sectionId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const barId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId, barId, beatIndex: 0 } });
    state = editorReducer(state, { type: 'setChordNumber', number: '6', autoAdvance: false });
    state = editorReducer(state, { type: 'enterSlashMode' });
    state = editorReducer(state, { type: 'setBass', bass: '4' });
    expect(state.song.sections[0].bars[0].beats[0].chord).toEqual({ number: '6', bass: '4' });
  });

  it('toggles modifiers and clears beat', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Verse' });
    const sectionId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const barId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId, barId, beatIndex: 1 } });
    state = editorReducer(state, { type: 'setChordNumber', number: '5', autoAdvance: false });
    state = editorReducer(state, { type: 'toggleModifier', modifier: 'sus' });
    expect(state.song.sections[0].bars[0].beats[1].chord).toEqual({ number: '5', sus: true });
    state = editorReducer(state, { type: 'clearBeat' });
    expect(state.song.sections[0].bars[0].beats[1].chord).toBeUndefined();
  });

  it('manual next moves to the next beat after modifiers can be applied', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Chorus' });
    const sectionId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const barId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId, barId, beatIndex: 0 } });
    state = editorReducer(state, { type: 'setChordNumber', number: '1', autoAdvance: false });
    state = editorReducer(state, { type: 'toggleModifier', modifier: 'minor' });
    expect(state.activeBeat).toEqual({ sectionId, barId, beatIndex: 0 });
    state = editorReducer(state, { type: 'advanceBeat' });
    expect(state.activeBeat).toEqual({ sectionId, barId, beatIndex: 1 });
  });

  it('auto advances after chord number input', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Chorus' });
    const sectionId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const barId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId, barId, beatIndex: 0 } });
    state = editorReducer(state, { type: 'setChordNumber', number: '1', autoAdvance: true });
    expect(state.activeBeat).toEqual({ sectionId, barId, beatIndex: 1 });
  });
});
