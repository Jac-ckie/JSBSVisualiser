import type { Section, Style, Track, V } from "./v";
export type { V, Section, Style, Track } from "./v";

export type Value = string | number | boolean;
export interface Problem { level: "error" | "warning"; message: string; /** 1 is the first, 0 is unknown. */ line: number; column: number }
export interface Option {
  name: string; label: string; help: string; type: "toggle" | "slider" | "number" | "choice" | "colour" | "text"; value: Value; line: number;
  min?: number; max?: number; step?: number; choices?: { value: Value; label: string }[];
  only?: { name: string; not: boolean; values: Value[] | null };
  group: { name: string; foldable: boolean; open: boolean } | null;
}
export function compile(code: string): { ok: boolean; problems: Problem[]; options: Option[]; js: string };
export function fit(option: Option, value: unknown): Value;
export function fitAll(options: Option[], saved?: Record<string, unknown>): Record<string, Value>;
export function visible(options: Option[], values: Record<string, Value>): string[];

export type TrackInfo = Partial<Omit<Track, "cover">> & { id?: string; file?: string };
export interface TrackMap {
  version: 1; duration: number; bpm: number; beats: number[]; bars: number[]; drops: number[]; energy: number[];
  hits: Record<"kick" | "snare" | "hat", [time: number, strength: number][]>; sections: { name: Section; start: number; end: number }[];
}
export function mapTrack(left: Float32Array, right: Float32Array | null, rate: number, how?: { track?: TrackInfo; style?: string; signal?: AbortSignal; pause?: number }): Promise<TrackMap>;
export function ahead(map: TrackMap | null, position: number): V["song"]["ahead"];
export function styleOf(genre: string): string;
export function tuningFor(track?: TrackInfo, feel?: string, how?: { style?: string; known?: number }): Style;
export const STYLES: Record<string, Partial<Style>>;
export const STEPS: number;
export function coverColours(rgba: ArrayLike<number>): [string, string] | null;

export type MusicEvent = { t: number; kind: "kick" | "snare" | "hat" | "drop"; strength: number } | { t: number; kind: "section"; name: Section };
export class Listener {
  constructor(rate: number, how?: { style?: string });
  readonly time: number; readonly bpm: number;
  setTrack(track?: TrackInfo, how?: { known?: number; fresh?: boolean }): void;
  setStyle(style: string): void;
  /** Call after a seek. */ jump(): void;
  push(left: Float32Array, right?: Float32Array): void;
  read(time?: number): Record<string, unknown>;
  take(time?: number): MusicEvent[];
  look(time?: number): { left: Float32Array; right: Float32Array; freq: Float32Array };
}
/** Runs a visualiser right here, without a sandbox: for tests, or code you trust. */
export class Stage {
  constructor(js: string, how?: { canvas?: OffscreenCanvas | HTMLCanvasElement | null; values?: Record<string, Value>; theme?: Record<string, string> });
  readonly v: V;
  setValues(values: Record<string, Value>): void; setTheme(theme: Record<string, string>): void; setTrack(track: TrackInfo | null): void;
  frame(frame: Record<string, unknown>): void;
}
export function explain(error: unknown): Problem;

/** Browser only. */
export class Engine extends EventTarget {
  constructor(container: HTMLElement, how?: { theme?: Record<string, string>; /** ms a frame may take before it's stopped. */ patience?: number; maxFps?: number; workletUrl?: string });
  readonly options: Option[]; readonly values: Record<string, Value>; readonly position: number;
  load(code: string, saved?: Record<string, unknown>): { ok: boolean; problems: Problem[]; options: Option[]; values: Record<string, Value> };
  setOption(name: string, value: Value): Value | undefined;
  visibleOptions(): string[];
  setTheme(theme: Record<string, string>): void;
  listen(node: AudioNode, how?: { style?: string }): Promise<void>;
  stopListening(): void;
  setStyle(style: string): void;
  setPlaying(playing: boolean): void; setPosition(seconds: number): void;
  setTrack(track: TrackInfo | null): void; setCover(source: ImageBitmapSource | null): Promise<void>; setMap(map: TrackMap | null): void;
  dispose(): void;
}
