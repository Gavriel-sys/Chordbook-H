import type { Bar, Beat, ChordToken, Song, SongSection } from "@/types/song";

const BEATS_PER_RENDERED_BAR = 4;

export function renderChordToken(chord: ChordToken): string {
  let output = chord.number;
  if (chord.minor) output += "m";
  if (chord.sus) output += "sus";
  if (chord.sharp) output += "#";
  if (chord.flat) output += "b";
  if (chord.bass) output += `/${chord.bass}`;
  return output;
}

export function renderBeat(beat: Beat): string {
  return beat.chord ? renderChordToken(beat.chord) : ".";
}

function chunkBeats(beats: Beat[], size = BEATS_PER_RENDERED_BAR): Beat[][] {
  const chunks: Beat[][] = [];
  for (let index = 0; index < beats.length; index += size) {
    const chunk = beats.slice(index, index + size);
    while (chunk.length < size) chunk.push({});
    chunks.push(chunk);
  }
  return chunks.length > 0 ? chunks : [[{}, {}, {}, {}]];
}

function renderBarChunkParts(bar: Bar): Array<{ body: string; repeat: string }> {
  return chunkBeats(bar.beats).map((chunk, index, chunks) => ({
    body: chunk.map(renderBeat).join(""),
    repeat: index === chunks.length - 1 ? (bar.repeat ?? "") : "",
  }));
}

function joinRenderedChunks(chunks: Array<{ body: string; repeat: string }>): string {
  if (chunks.length === 0) return "";
  let output = "|";

  chunks.forEach((chunk, index) => {
    const isLast = index === chunks.length - 1;
    output += `${chunk.body}|${chunk.repeat}`;
    if (chunk.repeat && !isLast) output += "|";
  });

  return output;
}

export function renderBar(bar: Bar): string {
  return joinRenderedChunks(renderBarChunkParts(bar));
}

export function renderSection(section: SongSection): string {
  const bars = joinRenderedChunks(section.bars.flatMap(renderBarChunkParts));
  return `[${section.name}]\n${bars}`.trimEnd();
}

export function renderSongText(song: Song): string {
  const header = [
    `Title: ${song.title}`,
    song.key ? `Key: ${song.key}` : undefined,
    song.notes?.trim() ? `Notes: ${song.notes.trim()}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");
  const sections = song.sections.map(renderSection).join("\n\n");
  return [header, sections].filter(Boolean).join("\n\n").trim();
}
