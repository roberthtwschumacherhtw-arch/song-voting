// Sucht YouTube-Videos und schreibt videos.js. Aufruf: node fetch-videos.js 2000 [2001 …]
// Der Schlüssel kommt aus youtube-key.txt (steht in .gitignore). Freies Kontingent: rund 100 Suchen pro Tag.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { SONGS, pickVideo } from './logic.js';

const key = readFileSync('youtube-key.txt', 'utf8').trim();
const videos = existsSync('videos.js') ? (await import('./videos.js')).default : {};

for (const year of process.argv.slice(2)) {
  for (const song of SONGS[year]) {
    if (videos[song]) continue;
    const q = song.replace(' – ', ' ') + ' official video';
    const res = await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=10&q=' + encodeURIComponent(q),
      { headers: { 'X-Goog-Api-Key': key } });
    const data = await res.json();
    if (!res.ok) throw new Error(`${res.status} ${data.error?.message}`);
    const hit = pickVideo(song, data.items);
    if (!hit) { console.log('FEHLT', song); continue; }
    videos[song] = hit.id.videoId;
    writeFileSync('videos.js', 'export default ' + JSON.stringify(videos, null, 1) + ';\n');
    console.log('OK', song, '->', hit.snippet.title, '|', hit.snippet.channelTitle);
  }
}
