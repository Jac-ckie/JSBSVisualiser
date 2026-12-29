/** What draw(v) gets. Everything marked "new" is not in the original reference. */
export interface V {
  // Sound
  bars(count: number, how?: BarOptions): Float32Array;
  peaks(count: number, how?: BarOptions & { hold?: number }): Float32Array;
  readonly bass: number; readonly mid: number; readonly treble: number; readonly level: number;
  readonly wave: Float32Array; readonly left: Float32Array; readonly right: Float32Array;
  readonly raw: { left: Float32Array; right: Float32Array; mono: Float32Array };
  readonly meter: { left: Meter; right: Meter };
  readonly playing: boolean; readonly freq: Float32Array; readonly rate: number;
  place(hz: number): number;

  // New: what the music is doing
  readonly kick: Hit; readonly snare: Hit; readonly hat: Hit;
  readonly beat: {
    /** True in the one frame a beat starts. */ on: boolean; /** 0 at a beat, 1 at the next. */ phase: number;
    count: number; /** 0 until a tempo is found. */ bpm: number; /** Seconds per beat. */ period: number; /** Seconds to the next beat. */ next: number;
    /** 0 while guessing: beats then come at a walking pace, so shows keep moving. */ sure: number; /** 1 on the beat, then falls. */ pulse: number;
  };
  readonly bar: { on: boolean; phase: number; /** 0 is the 1. */ beat: number; /** Beats in a bar, 3 to 7. */ length: number; count: number; sure: number };
  readonly song: {
    /** 0 calm, 1 all out, whatever the volume. */ energy: number; /** Breathes with the loudness, for music without drums. */ swell: number;
    /** Rises towards 1 while a drop is being prepared. */ build: number;
    section: Section; /** Seconds in this section. */ since: number; drop: Hit;
    /** What's coming, in seconds. Only known for tracks listened to beforehand, else Infinity. */
    ahead: { known: boolean; drop: number; section: Section | ""; in: number };
  };
  readonly stereo: { /** 0 is mono. */ width: number; /** -1 left, 1 right. */ balance: number };
  /** How strong each note is, from C to B. */ readonly chroma: Float32Array;
  readonly style: Style;
  /** True in the frame where another so many beats have passed. Never misses one, however slow the drawing. */
  every(beats: number, offset?: number): boolean;
  /** Chance that is the same each time a track plays. With a number, always the same for that number. */
  random(n?: number): number;
  pick<T>(list: T[], n?: number): T;

  readonly track: Track;

  // Drawing
  readonly g: OffscreenCanvasRenderingContext2D; readonly canvas: OffscreenCanvas;
  readonly w: number; readonly h: number; readonly dpr: number; readonly t: number; readonly dt: number;
  clear(): void; fade(much?: number): void; scroll(x: number, y?: number): void;
  from(edge: "bottom" | "top" | "left" | "right" | "middle" | "centre", paint: (w: number, h: number) => void): void;
  curve(points: [number, number][], carryOn?: boolean): void;
  mix(at: number, ...colours: string[]): string;
  readonly color: string; readonly color2: string; readonly ink: string; readonly accent: string;
  readonly muted: string; readonly paper: string; readonly danger: string; readonly rule: string;
}
export interface BarOptions { rise?: "instant" | "fast" | "medium" | "slow"; fall?: "fast" | "medium" | "slow"; quiet?: number; loud?: number }
export interface Meter { peak: number; average: number }
export interface Hit { /** How hard, in the one frame it happens, else 0. */ hit: number; /** Jumps, then falls. */ pulse: number; count: number; /** Seconds since the last. */ since: number }
export type Section = "silent" | "calm" | "groove" | "breakdown" | "build" | "drop";
export interface Style {
  /** e.g. "house", "jazz", "gentle", or "" */ name: string; source: "" | "genre" | "ear" | "chosen";
  hit: number; flow: number; fade: number; turn: number; stay: number; sweep: number; bold: number; drops: number;
  kick: number; snare: number; gap: number; bpm: number; wide: number;
}
export interface Track {
  title: string; artist: string; album: string; position: number; duration: number; cover: ImageBitmap | null;
  genre: string; year: number; date: string; originalYear: number; albumArtist: string; composer: string;
  trackNumber: number; trackTotal: number; discNumber: number; discTotal: number; bpm: number; mood: string; label: string;
  grouping: string; comment: string; compilation: boolean; explicit: boolean; rating: number; favourite: boolean; plays: number; lastPlayed: number;
  codec: string; lossless: boolean; bitrate: number; sampleRate: number; bitDepth: number; channels: number;
  trackGain: number; albumGain: number; trackPeak: number; albumPeak: number;
}
