export type ChordNumber = "1" | "2" | "3" | "4" | "5" | "6" | "7";

export type ChordToken = {
  number: ChordNumber;
  minor?: boolean;
  sus?: boolean;
  sharp?: boolean;
  flat?: boolean;
  bass?: ChordNumber;
};

export type Beat = {
  chord?: ChordToken;
};

export type Bar = {
  id: string;
  beats: Beat[];
  repeat?: string;
};

export type SongSection = {
  id: string;
  name: string;
  bars: Bar[];
};

export type Song = {
  id: string;
  title: string;
  key: string;
  category?: string;
  notes?: string;
  sections: SongSection[];
  createdAt: string;
  updatedAt: string;
};

export type AppSettings = {
  id: "default";
  theme: "light" | "dark" | "system";
  fontSize: number;
  autoAdvanceBeat: boolean;
  defaultBeatsPerBar: number;
};
