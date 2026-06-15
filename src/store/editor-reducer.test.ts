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

  it('updates editable song metadata while preserving the previous title for blank input', () => {
    let state = initialEditorState(createSong({ title: 'Old Title', key: 'C', category: 'Latihan' }));

    state = editorReducer(state, { type: 'setSongMeta', title: ' New Title ', key: ' E ', category: ' Pelayanan ' });
    expect(state.song.title).toBe('New Title');
    expect(state.song.key).toBe('E');
    expect(state.song.category).toBe('Pelayanan');

    state = editorReducer(state, { type: 'setSongMeta', title: '   ', key: '', category: '' });
    expect(state.song.title).toBe('New Title');
    expect(state.song.key).toBe('');
    expect(state.song.category).toBeUndefined();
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

  it('selects the first beat of a newly added bar', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Intro' });
    const sectionId = state.song.sections[0].id;

    state = editorReducer(state, { type: 'addBar', sectionId });

    expect(state.activeBeat).toEqual({
      sectionId,
      barId: state.song.sections[0].bars[0].id,
      beatIndex: 0,
    });
  });

  it('manual next and previous move across bar boundaries', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Verse' });
    const sectionId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const firstBarId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId });
    const secondBarId = state.song.sections[0].bars[1].id;

    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId, barId: firstBarId, beatIndex: 3 } });
    state = editorReducer(state, { type: 'advanceBeat' });
    expect(state.activeBeat).toEqual({ sectionId, barId: secondBarId, beatIndex: 0 });

    state = editorReducer(state, { type: 'moveActiveBeat', direction: -1 });
    expect(state.activeBeat).toEqual({ sectionId, barId: firstBarId, beatIndex: 3 });
  });

  it('manual next skips to the first beat of the next section with bars', () => {
    let state = initialEditorState(createSong({ title: 'Test' }));
    state = editorReducer(state, { type: 'addSection', name: 'Verse' });
    const verseId = state.song.sections[0].id;
    state = editorReducer(state, { type: 'addBar', sectionId: verseId });
    const verseBarId = state.song.sections[0].bars[0].id;
    state = editorReducer(state, { type: 'addSection', name: 'Bridge' });
    state = editorReducer(state, { type: 'addSection', name: 'Chorus' });
    const chorusId = state.song.sections[2].id;
    state = editorReducer(state, { type: 'addBar', sectionId: chorusId });
    const chorusBarId = state.song.sections[2].bars[0].id;

    state = editorReducer(state, { type: 'setActiveBeat', activeBeat: { sectionId: verseId, barId: verseBarId, beatIndex: 3 } });
    state = editorReducer(state, { type: 'advanceBeat' });

    expect(state.activeBeat).toEqual({ sectionId: chorusId, barId: chorusBarId, beatIndex: 0 });
  });
});
