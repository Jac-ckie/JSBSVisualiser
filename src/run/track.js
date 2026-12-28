const TEXT = ["title", "artist", "album", "genre", "date", "albumArtist", "composer", "mood", "label", "grouping", "comment", "codec"];
const NUMBERS = ["position", "duration", "year", "originalYear", "trackNumber", "trackTotal", "discNumber", "discTotal", "bpm", "rating", "plays", "lastPlayed", "bitrate", "sampleRate", "bitDepth", "channels", "trackGain", "albumGain", "trackPeak", "albumPeak"];
const FLAGS = ["compilation", "explicit", "favourite", "lossless"];

/** Everything a visualiser may ask about a track, whatever is known. */
export function fullTrack(t) {
  t ||= {};
  const out = { cover: null };
  for (const k of TEXT) out[k] = t[k] == null ? "" : String(t[k]);
  for (const k of NUMBERS) { const n = t[k] instanceof Date ? t[k].getTime() : Number(t[k]); out[k] = Number.isFinite(n) ? n : 0; }
  for (const k of FLAGS) out[k] = !!t[k];
  out.title ||= t.file ? String(t.file).split(/[\\/]/).pop() : "";
  out.albumArtist ||= out.artist;
  return out;
}
/** The same for the same recording, so its shows are the same too. */
export function trackId(t) { return t ? [t.id ?? "", t.title || t.file || "", t.artist || "", t.album || ""].join("\n") : ""; }
