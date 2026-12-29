// CATWALK: a catwalk hovering over a void, with rows of neon lights that spin and close in on the beat.
// A director follows the song: it changes the scene, the floor, the ground, the camera and how far each layer is
// turned from the next.

// --- Show (open) ---
const SCENE = "auto"; // Shapes: auto = Change with the music, square = Squares, chevron = Chevrons, bracket = Brackets, star = Stars, triangle = Triangles, ring = Broken rings, iris = Aperture, arc = Arcs, bar = Bars
const CAMERA = "auto"; // Camera: auto = Change with the music, inside = Inside: changing, outside = Outside: changing, centre = Inside: centre, low = Inside: low, high = Inside: high, left = Inside: tilted left, right = Inside: tilted right, side = Inside: near the edge, outleft = Outside: left, outright = Outside: right, above = Outside: above, below = Outside: below
const FLOOR = "auto"; // Catwalk floor: auto = Change with the music, mirror = Mirror, water = Water, glass = Glass, solid = Solid
const GROUND = "auto"; // Below the catwalk: auto = Change with the music, haze = Haze, sea = Water, empty = Nothing
const STAGE = "still"; // Stage: still = Stands still while the camera moves, moving = Glides towards you
const MIX = true; // Random mix of light tracks, sticks and monolith | Shows any combination of the three, sometimes none, and changes it along with the shapes. Off shows all of them. What you turn off yourself stays off.
const MONOLITH = true; // Monolith at the end of the catwalk | A small black block. Its lines show the sound, low notes at the bottom.
const STICKS = 5; // Most light sticks at once, 0 to 10 | They dive in under the catwalk and stick in the ground. A drop brings them all, calm parts have about half.
const DROPRATE = 1; // Sticks dropping per bar, 0 to 4.5 | The oldest sinks away to make room. 0.5 is one every two bars, 0 is only on a drop in the music.
const STAY = 32; // Beats until the shapes change, 8 to 128 | 32 beats are 8 bars, about 15 seconds in dance music. A new part of the song or a drop can change them sooner. Whatever you pick above stays.
// --- Colours (open) ---
const COLOURS = "cover"; // Colours: cover = Album cover, shuffle = New pair with every song, theme = Player's colour, own = Choose | Songs without a cover get a pair.
const FIRST = "#ff3b6b"; // First colour, if COLOURS is own
const SECOND = "#38c6ff"; // Second colour, if COLOURS is own
const SWAP = true; // Swap the two colours on a drop
// --- Movement (folded) ---
const TRAVEL = 1; // Movement speed (times normal), 0 to 2.5 | Of the camera, or of the stage if that moves. 0 stands still, 2 is twice as fast. The music varies it from there.
const SPIN = 1; // Spin speed (times normal), 0 to 2.5 | Normal is 11 to 30 degrees per beat, depending on the shape. 0 stands still, 2 is twice as fast. Brackets only turn now and then.
const WAY = "auto"; // Spin direction: auto = Change with the music, left = Always anticlockwise, right = Always clockwise
const VARY = 1; // Speed changes with the music (times normal), 0 to 2.5 | At 1 shapes spin roughly 6 times as fast on a drop as in a calm part, at 0.5 about 2.5 times. 0 keeps the speed steady.
const CLOSE = 100; // Close in on the beat (%), 0 to 150 | How far the shapes close on the strongest beats. 100 is all the way, 150 is all the way on weaker beats too, 0 stays open.
const TWIST = "auto"; // Turn between layers: auto = Follow the music, line = In line, spiral = Spiral, quarter = Quarter turns, opposite = Opposite, own = Choose
const TWISTBY = 30; // Turn between layers (degrees), 0 to 180, if TWIST is own | 0 is in line, 180 is opposite.
const WAVES = 1; // Waviness (times normal), 0 to 2.5 | How much the water ripples, the camera sways and beats run down the row. 0 is still.
// --- Shapes (folded) ---
const ROW = 14; // Shapes in the row, 7 to 22 | The row is always as long, so more shapes are closer together. More than 14 needs a faster computer.
const THICK = 1; // Line thickness (times normal), 0.4 to 2.5
const BLOCKS = "both"; // Dark blocks: both = Behind the lights and around them, lights = Only behind the lights, hall = Only around them, none = None
const OPENING = 120; // Chevron angle (degrees), 60 to 170, if SCENE is auto or chevron | 60 is sharp, 170 is almost flat.
const FLEX = 20; // Chevron bend on the beat (degrees), 0 to 45, if SCENE is auto or chevron | How much smaller the angle gets on a strong beat. 0 is stiff.
const ARC = 120; // Arc angle (degrees), 60 to 300, if SCENE is auto or arc | How much of the circle there is. 120 is a third, 180 is half.
const ARCGROW = 40; // Arc growth on the beat (degrees), 0 to 90, if SCENE is auto or arc | How much more of the circle there is on a strong beat. 0 keeps it the same.
const POINTS = 1.7; // Star point length (times the inside), 1.4 to 2, if SCENE is auto or star | How far the points reach, compared with the notches between them. They push out further on the beat.
// --- Light (folded) ---
const GLOW = 1; // Glow (times normal), 0 to 2.5 | 0 is bare lines, 2 is twice as much.
const BEAMS = "auto"; // Light tracks: auto = Follow the music, lasers = Only lasers, soft = Only a soft glow, off = Off | Along the catwalk, high up on both sides. Following the music means lasers when it's loud and a soft glow when it's calm.
const BEAMPOWER = 1; // Light track brightness (times normal), 0 to 2.5, if BEAMS is auto or lasers or soft
const MIRROR = 80; // Reflections (%), 0 to 100 | How much light the catwalk and the water reflect at a flat angle. 100 is a perfect mirror.
const HAZE = 1; // Haze below (times normal), 0 to 2.5, if GROUND is auto or haze or sea | 0 is clear.
const FLASH = 1; // Flash on a drop (times normal), 0 to 2 | 0 is none. Turn it down if flashing lights bother you.
// --- Listening (folded) ---
//GENRE
// --- Advanced (folded) ---
const QUALITY = "auto"; // Quality: auto = As sharp as runs smoothly, sharp = Sharpest, balanced = Balanced, light = Lightest
const DEBUG = false; // Debug view | Shows what it hears and what the director chose.
const HISTORY = 8; // Seconds of history, 4 to 20, if DEBUG
