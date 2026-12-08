import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

const output = new URL('../_site/', import.meta.url);
const root = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const item of ['index.html', 'assets', 'data']) {
  await cp(new URL(item, root), new URL(item, output), { recursive: true });
}

await writeFile(new URL('.nojekyll', output), '');
console.log('Built Relay Point into _site/');
