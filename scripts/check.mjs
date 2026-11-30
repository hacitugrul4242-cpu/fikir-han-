import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { atlases } from '../src/content/atlases.js';
import { rooms } from '../src/content/rooms.js';
import { questions } from '../src/content/themes.js';

const root = new URL('../',import.meta.url);
assert.equal(atlases.length,5);
assert.equal(atlases.flatMap(atlas => atlas.pages).length,55);
assert.deepEqual(rooms.map(room => room.id),['ilim','hikmet','miras','maarif','cemiyet','estetik','iktisat','tabiat']);
assert.equal(rooms.flatMap(room => room.shelves).length,48);
assert.equal(rooms.flatMap(room => room.series).length,24);
for (const theme of Object.values(questions)) assert.equal(theme.length,rooms.length);
for (const chapter of ['journey','threshold','courtyard','archive']) {
  for (const width of [640,1600]) await access(new URL(`assets/${chapter}-${width}.webp`,root));
}
for (const map of ['journey-depth.svg','courtyard-wind.svg']) await access(new URL('assets/'+map,root));
for (const room of rooms) {
  for (const suffix of ['', '-small']) await access(new URL(`assets/room-${room.id}${suffix}.webp`,root));
}
const index = await readFile(new URL('index.html',root),'utf8');
assert.match(index,/<html lang="tr">/);
assert.doesNotMatch(index,/(?:src|href)="\/(?!\/)/);
for (const dir of ['scripts/','src/','src/content/','src/motion/']) {
  for (const file of await readdir(new URL(dir,root))) {
    if (!/\.(js|mjs|cjs)$/.test(file)) continue;
    const result = spawnSync(process.execPath,['--check',fileURLToPath(new URL(dir+file,root))],{ stdio:'inherit' });
    assert.equal(result.status,0,file);
  }
}
console.log('İçerik sayıları, görseller, göreli bağlantılar ve JavaScript sözdizimi doğrulandı.');
