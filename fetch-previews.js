// Sucht zu jedem Song die 30-Sekunden-Hörprobe und schreibt previews.js.
// Nach Änderungen an der Songliste erneut ausführen: nur fehlende Songs werden gesucht.
import { writeFileSync, existsSync } from 'node:fs';
import { SONGS, pick } from './logic.js';

const previews = existsSync('previews.js') ? (await import('./previews.js')).default : {};
const save = () => writeFileSync('previews.js', 'export default ' + JSON.stringify(previews, null, 1) + ';\n');
const wait = ms => new Promise(r => setTimeout(r, ms));

async function search(term) {
  for (let attempt = 0; attempt < 5; attempt++) {
    await wait(3200); // Apple erlaubt rund 20 Anfragen pro Minute
    const res = await fetch('https://itunes.apple.com/search?entity=song&country=de&limit=25&term=' + encodeURIComponent(term));
    if (res.ok) return (await res.json()).results;
    await wait(30000);
  }
  throw new Error('Apple-Suche antwortet nicht: ' + term);
}

for (const [year, songs] of Object.entries(SONGS)) {
  for (const song of songs) {
    if (previews[song]) continue;
    const [title, artist] = song.split(' – ');
    const hit = pick(song, await search(`${title} ${artist}`));
    if (!hit) { console.log('FEHLT', year, song); continue; }
    previews[song] = hit.previewUrl;
    const released = hit.releaseDate?.slice(0, 4);
    if (released !== year) console.log('JAHR', year, song, '-> Apple:', released, `(${hit.collectionName})`);
    save();
  }
  console.log('fertig', year);
}
save();
