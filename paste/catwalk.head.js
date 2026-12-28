// CATWALK: a mirror catwalk hovering over haze, with rows of neon lights that spin and close in on the beat.
// A director follows the song: it changes the scene, the camera and how far each layer is turned from the next.

// --- Show ---
const SCENE = "auto"; // Scene: auto = Change with the music, square = Squares, chevron = Chevrons
const STAY = 32; // Beats before changing scene, 16 to 128, if SCENE is auto | A drop can change it sooner.
const CAMERA = "auto"; // Camera: auto = Change with the music, centre = Centre, low = Low, high = High, left = Tilted left, right = Tilted right, side = From the side
// --- Shapes ---
const OPENING = 120; // Chevron angle, 60 to 170 | How wide the V opens, in degrees. 90 is a square corner.
const FLEX = 20; // Bend with the music, 0 to 45 | How many degrees the V folds on a big beat.
const TWIST = "auto"; // Turn between layers: auto = Follow the music, line = In line, spiral = Spiral, quarter = Quarter turns, opposite = Opposite, own = Choose
const TWISTBY = 30; // Degrees between layers, -180 to 180, if TWIST is own
const SPIN = 1; // Spin, 0 to 3
const CLOSE = 1; // How far they close on the beat, 0 to 1.5
const THICK = 1; // Line thickness, 0.4 to 2.5
const TRAVEL = 1; // Forward speed, 0 to 3
const BLOCKS = "both"; // Solid parts: both = Behind the lights, and a hall, lights = Only behind the lights, hall = Only the hall, none = None
// --- Colours ---
const COLOURS = "cover"; // Colours: cover = Album cover, shuffle = New pair with every song, theme = Player's colour, own = Choose | Without a cover it uses a pair.
const FIRST = "#ff3b6b"; // First colour, if COLOURS is own
const SECOND = "#38c6ff"; // Second colour, if COLOURS is own
const SWAP = true; // Swap colours when the beat drops
// --- Light ---
const GLOW = 1; // Glow, 0 to 2
const MIRROR = 0.8; // Reflections, 0 to 1
const HAZE = 0.6; // Haze below, 0 to 1
const FLASH = 0.5; // Flash strength, 0 to 1 | Turn down if flashing lights bother you.
// --- Listening ---
//GENRE
// --- Advanced ---
const QUALITY = "balanced"; // Quality: sharp = Sharpest, balanced = Balanced, light = Lightest | Pick Lightest if it stutters.
const DEBUG = false; // Debug view | Shows what it hears and what the director chose.
const HISTORY = 8; // Seconds of history, 4 to 20, if DEBUG
