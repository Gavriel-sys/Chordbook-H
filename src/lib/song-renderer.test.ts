import { describe, expect, it } from 'vitest';
import { renderBar, renderChordToken, renderSongText } from './song-renderer';
import type { Song } from '@/types/song';

describe('song renderer', () => {
  it('renders empty beats as dots with bar lines', () => {
    expect(renderBar({ id: 'b1', beats: [{}, {}, {}, {}] })).toBe('|....|');
  });

  it('renders a single chord followed by dots', () => {
    expect(renderBar({ id: 'b1', beats: [{ chord: { number: '1' } }, {}, {}, {}] })).toBe('|1...|');
  });

  it('renders slash chords', () => {
    expect(renderBar({ id: 'b1', beats: [{ chord: { number: '6', bass: '4' } }, {}, {}, {}] })).toBe('|6/4...|');
  });

  it('renders chords in non-adjacent beats', () => {
    expect(renderBar({ id: 'b1', beats: [{ chord: { number: '1' } }, {}, { chord: { number: '6' } }, {}] })).toBe('|1.6.|');
  });

  it('renders modifiers in the expected order', () => {
    expect(renderChordToken({ number: '5', sus: true })).toBe('5sus');
    expect(renderChordToken({ number: '6', minor: true, bass: '4' })).toBe('6m/4');
    expect(renderChordToken({ number: '4', sharp: true })).toBe('4#');
  });

  it('renders section bars with single separators and wraps every 4 beats', () => {
    const song: Song = {
      id: 's1',
      title: 'Wrap Test',
      key: 'C',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      sections: [
        {
          id: 'sec1',
          name: 'Verse',
          bars: [
            {
              id: 'b1',
              beats: [
                { chord: { number: '1' } }, {}, { chord: { number: '2' } }, {},
                { chord: { number: '3' } }, {}, { chord: { number: '4' } }, {},
              ],
            },
            {
              id: 'b2',
              beats: [
                { chord: { number: '5' } }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {},
                { chord: { number: '1', bass: '6' } },
                { chord: { number: '3', flat: true, bass: '7' } },
                { chord: { number: '6', minor: true, sus: true, sharp: true } },
              ],
            },
            { id: 'b3', beats: [{ chord: { number: '1', minor: true, sus: true, sharp: true, bass: '4' } }, {}, {}, {}] },
          ],
        },
      ],
    };

    expect(renderSongText(song)).toContain('|1.2.|3.4.|5...|....|....|.1/63b/76msus#|1msus#/4...|');
  });

  it('keeps repeat markers attached to their bar while avoiding double separators', () => {
    const song: Song = {
      id: 'repeat-song',
      title: 'Repeat Test',
      key: 'G',
      notes: 'Masuk pelan, ulang chorus kalau perlu.',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      sections: [
        {
          id: 'sec1',
          name: 'Chorus',
          bars: [
            { id: 'b1', repeat: '2x', beats: [{ chord: { number: '1' } }, {}, {}, {}] },
            { id: 'b2', repeat: ':||', beats: [{ chord: { number: '5' } }, {}, { chord: { number: '6' } }, {}] },
          ],
        },
      ],
    };

    const output = renderSongText(song);
    expect(output).toContain('Notes: Masuk pelan, ulang chorus kalau perlu.');
    expect(output).toContain('|1...|2x|5.6.|:||');
    expect(output).not.toContain('||5');
  });

  it('renders full song text with sections', () => {
    const song: Song = {
      id: 's1',
      title: 'Imanuel',
      key: 'E',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      sections: [
        {
          id: 'sec1',
          name: 'Intro',
          bars: [{ id: 'b1', beats: [{ chord: { number: '1' } }, {}, {}, {}] }],
        },
      ],
    };

    const output = renderSongText(song);
    expect(output).toContain('Title: Imanuel');
    expect(output).toContain('Key: E');
    expect(output).toContain('[Intro]');
    expect(output).toContain('|1...|');
  });
});
