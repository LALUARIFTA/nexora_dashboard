import { copyFileSync, cpSync, mkdirSync, rmSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);

rmSync(dist, { recursive: true, force: true });
mkdirSync(new URL('assets/css/', dist), { recursive: true });
copyFileSync(new URL('index.html', root), new URL('index.html', dist));
cpSync(new URL('assets/js/', root), new URL('assets/js/', dist), { recursive: true });
