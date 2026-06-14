import { describe, expect, it } from 'vitest';
import { isSong, parseSongsImport } from './validators';

const validSong = {
  id: 's1',
  title: 'Imanuel',
  key: 'E',
  sections: [
    { id: 'sec1', name: 'Intro', bars: [{ id: 'b1', beats: [{ chord: { number: '1' } }, {}, {}, {}] }] },
  ],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('validators', () => {
  it('accepts a valid song', () => {
    expect(isSong(validSong)).toBe(true);
  });

  it('rejects missing title', () => {
    expect(isSong({ ...validSong, title: '' })).toBe(false);
  });

  it('rejects invalid chord numbers', () => {
    const bad = structuredClone(validSong);
    const firstChord = bad.sections[0]?.bars[0]?.beats[0]?.chord;
    if (!firstChord) throw new Error('test fixture missing chord');
    firstChord.number = '8';
    expect(isSong(bad)).toBe(false);
  });

  it('parses a single song import', () => {
    const result = parseSongsImport(validSong);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.songs).toHaveLength(1);
  });

  it('parses a raw array import', () => {
    const result = parseSongsImport([validSong]);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.songs).toHaveLength(1);
  });

  it('parses a backup object import', () => {
    const result = parseSongsImport({ songs: [validSong] });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.songs).toHaveLength(1);
  });

  it('rejects broken JSON shape', () => {
    const result = parseSongsImport({ nope: true });
    expect(result.ok).toBe(false);
  });
});
