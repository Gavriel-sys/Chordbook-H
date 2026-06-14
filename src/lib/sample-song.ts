import type { Song } from "@/types/song";
import { createBar } from "./song-factory";

const c = (number: "1" | "2" | "3" | "4" | "5" | "6" | "7", extras = {}) => ({ chord: { number, ...extras } });
const e = () => ({});

function bar(beats: ReturnType<typeof e | typeof c>[]) {
  const b = createBar(4);
  b.beats = beats;
  return b;
}

export function createSampleSong(): Song {
  const now = new Date().toISOString();
  return {
    id: "sample-immanuel-" + Date.now(),
    title: "Imanuel",
    key: "E",
    category: "Sample",
    createdAt: now,
    updatedAt: now,
    sections: [
      { id: "intro", name: "Intro", bars: [bar([c("1"), e(), e(), e()]), bar([c("6", { bass: "4" }), e(), e(), e()]), bar([c("5", { bass: "3" }), e(), e(), e()]), bar([c("2"), e(), e(), e()])] },
      { id: "verse", name: "Verse", bars: [bar([c("1"), e(), e(), e()]), bar([c("6", { bass: "4" }), e(), e(), e()]), bar([c("1", { bass: "3" }), e(), c("6"), e()]), bar([c("2"), e(), c("5", { sus: true }), e()])] },
      { id: "chorus", name: "Chorus", bars: [bar([c("6", { bass: "4" }), e(), e(), e()]), bar([c("5", { bass: "4" }), e(), e(), e()]), bar([c("5", { bass: "3" }), e(), e(), e()]), bar([c("6"), e(), e(), e()])] },
    ],
  };
}
