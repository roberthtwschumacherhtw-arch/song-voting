import assert from 'node:assert/strict';
import { SONGS, allVoted, tally } from './logic.js';

for (const list of Object.values(SONGS)) assert.equal(new Set(list).size, 10);

const players = { a: 'Anna', b: 'Ben' };
assert.equal(allVoted({}, {}), false);
assert.equal(allVoted(players, { a: 0 }), false);
assert.equal(allVoted(players, { a: 0, b: 0 }), true);

const result = tally(['x', 'y'], players, { a: 1, b: 1 });
assert.deepEqual(result[0], { song: 'y', names: ['Anna', 'Ben'] });
assert.deepEqual(result[1], { song: 'x', names: [] });
console.log('ok');
