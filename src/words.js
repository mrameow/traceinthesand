/* words.js — the plan: 26 letters, each with a picture that has the letter's shape and first sound,
   then 25 CVC words to write. */
export const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
/* letters whose 3D picture is finished and can be played */
export const READY = LETTERS;
/* the picture inside each letter. Pupils only hear these words; they never write them.
   x is the one exception: its sound comes at the end of "box". */
export const PICTURE = {
  a: 'apple', b: 'bird', c: 'cat', d: 'duck', e: 'elephant', f: 'fork', g: 'goat', h: 'home', i: 'insect', j: 'jump', k: 'key', l: 'leaf', m: 'mountain',
  n: 'net', o: 'orange', p: 'pencil', q: 'quiet', r: 'rod', s: 'snake', t: 'tiger', u: 'umbrella', v: 'vase', w: 'worm', x: 'box', y: 'yoyo', z: 'zip',
};
/* words to write: one simple sound for each letter */
export const WORDS = ['cat bag hat van map', 'hen bed pen net leg', 'pig bin lip pin tin', 'dog pot log mop rod', 'sun bus cup mud hut'].map(r => r.split(' '));
export const ALL_WORDS = [...new Set([...Object.values(PICTURE), ...WORDS.flat()])];
if (WORDS.flat().some(w => !/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(w))) throw new Error('not a simple CVC word');

