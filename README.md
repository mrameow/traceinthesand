# Trace in the Sand

<img src="logo.png" alt="Trace in the Sand" width="480">

A 3D writing game for children who are just starting to read. A picture sinks into the sand and becomes a letter. The child writes the letter, and it rises up as the picture again. No internet and no AI are needed.

## How to play
Open `index.html` (double-click it) and tap **Letters** or **Words**.

### Letters
1. **Look and listen:** the picture comes with its sound, then its word (a, apple).
2. **Write three times** with a finger or the mouse: first follow the crab, then follow the arrows, then write alone. Blue arrows show where to start and where to turn. Help comes back when a pupil is stuck.
3. A wave cleans the sand after each time.
4. The river gives a shell with the letter and its picture. Collect all 26.

### Words
1. The picture comes and the game says the word.
2. The child writes each letter and hears its sound.
3. The letters stand up. The game says the sounds, then the word (c, a, t, cat), and the picture comes alive.
4. The wave cleans the sand and the river gives a word shell. Collect all 25.

**Letter sounds** on the first screen plays the sound of all 26 letters.

## Ready now
All 26 letters and 25 CVC words:

- a: cat, bag, hat, van, map
- e: hen, bed, pen, net, leg
- i: pig, bin, lip, pin, tin
- o: dog, pot, log, mop, rod
- u: sun, bus, cup, mud, hut

The approved drawings are in `design/letter-pictures.html`.

## Change the sounds
1. Put your recordings in `my-sounds/letters` (`a.mp3`) or `my-sounds/words` (`apple.mp3`).
2. Double-click `Update sounds` (Windows, needs Node.js; run `npm install` once in a fresh copy).
3. Close the game and open it again. `Listen to sounds.html` plays every sound.

## For developers
- `npm run build` builds the game. Add `-- --audio` to pack the sounds again, `-- --audio --music` to make the music again too.
- `src/shapes.js` holds the lines of every letter, in the writing steps of the teacher's chart (MTS Clear Manuscript). `design/letter-steps.png` shows them all. The outline, the crab's walk, the finger check and the pictures all use them.
- `src/letters3d.js` holds the 3D pictures, drawn in the same units as the letter lines. `REACH` says how far each picture goes, so it always fits on the screen. `src/pictures.js` holds the apple and the shells.
- The four lines are at 0, 50, 100 and 150 (`RULES` in `src/shapes.js`). `paper()` in `main.js` sets their place from the screen size only, so they never move from letter to letter.
- `src/things.js` holds the 3D models for the words.
- The arrows are placed by `layArrows` in `main.js`: one at the start of a stroke and after every sharp turn, more on long curves.
- The camera looks straight down, so letters keep their true shape. The child and the crab lean back so that they can be seen (`LEAN` in `main.js`).
- Tests: `_shared/test-tools/trace` in the games folder.
- `bash tools/logo/make.sh <folder>` redraws the logo and icon.
- Uses Three.js (MIT), the teacher's own font Readable (made from Azim) and Kokoro voices made ahead of time (Apache 2.0).
- Letters go from a to z on the board, and the game suggests the next one in that order.
- `tools/voice-in-sentence.mjs` made the voices for home, leaf, orange and umbrella (said inside a sentence, then cut out).
