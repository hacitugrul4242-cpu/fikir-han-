import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const project = new URL('../',import.meta.url);
const target = new URL('dist/',project);
await rm(target,{ recursive:true, force:true });
await mkdir(target,{ recursive:true });
for (const path of ['index.html','src','assets']) {
  await cp(new URL(path,project),new URL(path,target),{ recursive:true });
}
await writeFile(new URL('.nojekyll',target),'');
console.log('GitHub Pages için hazır:',fileURLToPath(target));
