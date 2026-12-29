// CATWALK: a catwalk hovering over a void, with rows of neon lights that spin and close in on the beat.
// A director follows the song: it changes the scene, the floor, the ground, the camera and how far each layer is
// turned from the next.

// --- Show ---
const SCENE = "auto"; // Scene: auto = Change with the music, square = Squares, chevron = Chevrons, bracket = Brackets
const FLOOR = "auto"; // Catwalk: auto = Change with the music, mirror = Mirror, water = Water, glass = Glass, solid = Solid
const GROUND = "auto"; // Below it: auto = Change with the music, haze = Haze, sea = Water, empty = Nothing
const CAMERA = "auto"; // Camera: auto = Change with the music, centre = Centre, low = Low, high = High, left = Tilted left, right = Tilted right, side = Near the edge, inside = Only inside: changing, outside = Only outside: changing, outleft = Outside: left, outright = Outside: right, above = Outside: above, below = Outside: below
const PACE = 50; // How often it changes, 0 to 100 | 0 is rarely, 100 is all the time. A drop always may.
// --- Movement ---
const SPIN = 50; // Spin, 0 to 100 | 0 stands still, 100 is twice as fast. The music varies it from there.
const CLOSE = 65; // Close in on the beat, 0 to 100 | 0 stays open, 100 closes as far as the catwalk allows.
const TRAVEL = 50; // Forward speed, 0 to 100 | 0 stands still, 100 is twice as fast. The music varies it from there.
const VARY = 50; // Speed changes with the music, 0 to 100 | How much the style, the sound and the part of the song change the speeds. 0 is always the same.
const WAY = "auto"; // Spin direction: auto = Change with the music, left = Always anticlockwise, right = Always clockwise
const TWIST = "auto"; // Turn between layers: auto = Follow the music, line = In line, spiral = Spiral, quarter = Quarter turns, opposite = Opposite, own = Choose
const TWISTBY = 30; // How far, 0 to 180, if TWIST is own | In degrees: 0 is in line, 180 is opposite.
const WAVES = 30; // Waviness, 0 to 100 | How much the water ripples, the camera sways and beats run down the row. 0 is still.
// --- Shapes ---
const OPENING = 120; // Chevron angle, 60 to 170 | In degrees: 60 is sharp, 170 is almost flat.
const FLEX = 45; // Bend with the music, 0 to 100 | 0 is stiff, 100 folds a lot on a big beat.
const THICK = 25; // Line thickness, 0 to 100 | 0 is hair-thin, 100 is chunky.
const BLOCKS = "both"; // Solid parts: both = Behind the lights, and a hall, lights = Only behind the lights, hall = Only the hall, none = None
// --- Colours ---
const COLOURS = "cover"; // Colours: cover = Album cover, shuffle = New pair with every song, theme = Player's colour, own = Choose | Without a cover it uses a pair.
const FIRST = "#ff3b6b"; // First colour, if COLOURS is own
const SECOND = "#38c6ff"; // Second colour, if COLOURS is own
const SWAP = true; // Swap colours when the beat drops
// --- Light ---
const BEAMS = "auto"; // Light tracks: auto = Lasers when it's loud and a soft glow when it's calm, lasers = Only lasers, soft = Only a soft glow, off = Off | Two tracks of light along the catwalk, high up on the left and right.
const BEAMPOWER = 50; // Light track strength, 0 to 100 | 0 is invisible, 100 is twice as bright as normal.
const GLOW = 50; // Glow, 0 to 100 | 0 is bare lines, 100 is very hazy.
const MIRROR = 80; // Reflections, 0 to 100 | 0 is none, 100 is a perfect mirror.
const HAZE = 60; // Haze, 0 to 100 | 0 is clear, 100 is thick.
const FLASH = 50; // Flash on a drop, 0 to 100 | 0 is none. Turn it down if flashing lights bother you.
// --- Listening ---
//GENRE
// --- Advanced ---
const QUALITY = "auto"; // Quality: auto = As sharp as runs smoothly, sharp = Sharpest, balanced = Balanced, light = Lightest
const DEBUG = false; // Debug view | Shows what it hears and what the director chose.
const HISTORY = 8; // Seconds of history, 4 to 20, if DEBUG
