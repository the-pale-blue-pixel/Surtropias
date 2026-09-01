import {readdir, readFile, writeFile} from 'node:fs/promises';
import {extname, join} from 'node:path';

const root = 'out';
const prefix = '/Surtropias';
const extensions = new Set(['.html', '.js', '.css', '.json', '.xml', '.txt']);
const paths = [
  '/assets/',
  '/archivo/',
  '/quienes-somos',
  '/experiencias/',
  '/alianzas',
  '/contacto',
];

async function visit(directory) {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(file);
      continue;
    }
    if (!extensions.has(extname(entry.name))) continue;
    let contents = await readFile(file, 'utf8');
    const original = contents;
    for (const path of paths) {
      const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      contents = contents.replace(new RegExp(`(?<!${prefix})${escaped}`, 'g'), `${prefix}${path}`);
    }
    if (contents !== original) await writeFile(file, contents);
  }
}

await visit(root);
