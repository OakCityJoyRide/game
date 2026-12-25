import { build } from 'esbuild'; import fs from 'fs'; import { slim, lazy } from './slim.mjs'; import { ready } from './ready.mjs';
const dev = process.argv.includes('--dev'); const entries = [['src/main.js', 'game/game.js'], ['src/worker.js', 'game/worker.js']]; if (fs.existsSync('src/devview.js') && dev) entries.push(['src/devview.js', 'game/devview.js']);
const define = { __READY__: JSON.stringify(await ready()) }; await Promise.all(entries.filter(([i]) => fs.existsSync(i)).map(([i, o]) => build({ entryPoints: [i], outfile: o, bundle: true, format: o.includes('devview') ? 'esm' : 'iife', target: 'chrome120', minify: !dev, define, legalComments: 'eof', logLevel: 'warning', plugins: i === 'src/main.js' ? [slim] : i === 'src/worker.js' ? [lazy] : [] })));
if (!dev) fs.rmSync('game/devview.js', { force: true });
console.log('built');
