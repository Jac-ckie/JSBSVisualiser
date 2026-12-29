// CATWALK: a catwalk hovering over a void, with rows of neon lights that spin and close in on the beat.
// A director follows the song: it changes the scene, the floor, the ground, the camera and how far each layer is
// turned from the next.

// --- Show (open) ---
const SCENE = "auto"; // Shapes: auto = Change with the music, square = Squares, chevron = Chevrons, bracket = Brackets, star = Stars, triangle = Triangles, ring = Broken rings, iris = Aperture
const CAMERA = "auto"; // Camera: auto = Change with the music, inside = Inside: changing, outside = Outside: changing, centre = Inside: centre, low = Inside: low, high = Inside: high, left = Inside: tilted left, right = Inside: tilted right, side = Inside: near the edge, outleft = Outside: left, outright = Outside: right, above = Outside: above, below = Outside: below
const FLOOR = "auto"; // Catwalk floor: auto = Change with the music, mirror = Mirror, water = Water, glass = Glass, solid = Solid
const GROUND = "auto"; // Below the catwalk: auto = Change with the music, haze = Haze, sea = Water, empty = Nothing
const STAGE = "still"; // Stage: still = Stands still while the camera moves, moving = Glides towards you
const MIX = true; // Random mix of light tracks, sticks and monolith | Shows any combination of the three, sometimes none, and changes it along with the shapes. Off shows all of them. What you turn off yourself stays off.
const MONOLITH = true; // Monolith at the end of the catwalk | A small black block. Its lines show the sound, low notes at the bottom.
const STICKS = 50; // Light sticks, 0 to 100 | How many dive in under the catwalk and stick in the ground. 0 is none.
const DROPRATE = 50; // How often sticks drop, 0 to 100 | 0 is only on a drop in the music, 100 is all the time.
const PACE = 50; // How often it all changes, 0 to 100 | 0 is rarely, 100 is all the time. Whatever you pick above stays.
// --- Colours (open) ---
const COLOURS = "cover"; // Colours: cover = Album cover, shuffle = New pair with every song, theme = Player's colour, own = Choose | Songs without a cover get a pair.
const FIRST = "#ff3b6b"; // First colour, if COLOURS is own
const SECOND = "#38c6ff"; // Second colour, if COLOURS is own
const SWAP = true; // Swap the two colours on a drop
// --- Movement (folded) ---
const TRAVEL = 50; // Movement speed, 0 to 100 | Of the camera, or of the stage if that moves. 0 stands still, 100 is twice as fast. The music varies it from there.
const SPIN = 50; // Spin speed, 0 to 100 | 0 stands still, 100 is twice as fast. Brackets only turn now and then.
const WAY = "auto"; // Spin direction: auto = Change with the music, left = Always anticlockwise, right = Always clockwise
const VARY = 50; // Speed changes with the music, 0 to 100 | 0 keeps both speeds steady, 100 makes big differences between styles and parts of a song.
const CLOSE = 65; // Close in on the beat, 0 to 100 | 0 stays open, 100 closes as far as the catwalk allows.
const TWIST = "auto"; // Turn between layers: auto = Follow the music, line = In line, spiral = Spiral, quarter = Quarter turns, opposite = Opposite, own = Choose
const TWISTBY = 30; // Degrees between layers, 0 to 180, if TWIST is own | 0 is in line, 180 is opposite.
const WAVES = 30; // Waviness, 0 to 100 | How much the water ripples, the camera sways and beats run down the row. 0 is still.
// --- Shapes (folded) ---
const DENSITY = 50; // Shape density, 0 to 100 | How close together the spinning shapes are. 0 is half as many, 100 is one and a half times as many and needs a faster computer.
const THICK = 25; // Line thickness, 0 to 100 | 0 is hair-thin, 100 is chunky.
const BLOCKS = "both"; // Dark blocks: both = Behind the lights and around them, lights = Only behind the lights, hall = Only around them, none = None
const OPENING = 120; // Chevron angle, 60 to 170, if SCENE is auto or chevron | In degrees: 60 is sharp, 170 is almost flat.
const FLEX = 45; // Chevrons bend on the beat, 0 to 100, if SCENE is auto or chevron | 0 is stiff, 100 folds a lot on a big beat.
const POINTS = 50; // Star points, 0 to 100, if SCENE is auto or star | 0 is blunt, 100 is sharp. They push out further on the beat.
// --- Light (folded) ---
const GLOW = 50; // Glow, 0 to 100 | 0 is bare lines, 100 is very hazy.
const BEAMS = "auto"; // Light tracks: auto = Follow the music, lasers = Only lasers, soft = Only a soft glow, off = Off | Along the catwalk, high up on both sides. Following the music means lasers when it's loud and a soft glow when it's calm.
const BEAMPOWER = 50; // Light track strength, 0 to 100, if BEAMS is auto or lasers or soft | 0 is invisible, 100 is twice as bright as normal.
const MIRROR = 80; // Reflections, 0 to 100 | 0 is none, 100 is a perfect mirror.
const HAZE = 60; // Haze below, 0 to 100, if GROUND is auto or haze or sea | 0 is clear, 100 is thick.
const FLASH = 50; // Flash on a drop, 0 to 100 | 0 is none. Turn it down if flashing lights bother you.
// --- Listening (folded) ---
//GENRE
// --- Advanced (folded) ---
const QUALITY = "auto"; // Quality: auto = As sharp as runs smoothly, sharp = Sharpest, balanced = Balanced, light = Lightest
const DEBUG = false; // Debug view | Shows what it hears and what the director chose.
const HISTORY = 8; // Seconds of history, 4 to 20, if DEBUG
