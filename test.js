import assert from 'node:assert/strict';
import { SONGS, allVoted, tally, pick, pickVideo } from './logic.js';

for (const list of Object.values(SONGS)) assert.equal(new Set(list).size, 10);

const players = { a: 'Anna', b: 'Ben' };
assert.equal(allVoted({}, {}), false);
assert.equal(allVoted(players, { a: 0 }), false);
assert.equal(allVoted(players, { a: 0, b: 0 }), true);

const result = tally(['x', 'y'], players, { a: 1, b: 1 });
assert.deepEqual(result[0], { song: 'y', names: ['Anna', 'Ben'] });
assert.deepEqual(result[1], { song: 'x', names: [] });
const hit = (artistName, trackName) => ({ artistName, trackName, previewUrl: 'u' });
assert.equal(pick('Yellow – Coldplay', [hit('Karaoke Band', 'Yellow'), hit('Coldplay', 'Yellow (Live)'), hit('Coldplay', 'Yellow')]).trackName, 'Yellow');
assert.equal(pick('Señorita – Shawn Mendes & Camila Cabello', [hit('Shawn Mendes', 'Senorita')]).artistName, 'Shawn Mendes');
assert.equal(pick('Yellow – Coldplay', [hit('Coldplay', 'Clocks')]), undefined);
const video = (title, channelTitle) => ({ snippet: { title, channelTitle } });
assert.equal(pickVideo("It's My Life – Bon Jovi", [video('It&#39;s My Life', 'Bon Jovi - Topic'), video('Bon Jovi - It&#39;s My Life (Official Music Video)', 'BonJoviVEVO')]).snippet.channelTitle, 'BonJoviVEVO');
assert.equal(pickVideo('Yellow – Coldplay', [video('Coldplay Yellow (Karaoke)', 'Coldplay')]), undefined);
console.log('ok');
