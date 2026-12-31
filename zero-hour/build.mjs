// Bundles src/ into dist/zero-hour.js so index.html opens from disk with no server.
// usage: npm install && npm run build
import esbuild from 'esbuild';
import fs from 'node:fs';
const root = new URL('.', import.meta.url).pathname;
await esbuild.build({ entryPoints: [root + 'src/main.js'], bundle: true, minify: process.argv.includes('--min'), charset: 'utf8', legalComments: 'inline', target: 'es2022', outfile: root + 'dist/zero-hour.js', logLevel: 'error', nodePaths: (process.env.NODE_PATH || '').split(':').filter(Boolean) });
// Single-file edition: everything inlined.
const read = f => fs.readFileSync(root + f, 'utf8'), css = read('style.css').replace(/\/\*.*?\*\/\n/, '').replace('@import url("dist/fonts.css");\n', () => read('dist/fonts.css'));
const score = fs.existsSync(root + 'dist/score.js') ? `<script>${read('dist/score.js')}</script>\n` : '';
const js = read('dist/zero-hour.js').replace(/<\/script/g, '<\\/script');
fs.writeFileSync(root + 'dist/zero-hour-standalone.html', read('index.html').replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${css}</style>`).replace('<script src="dist/score.js"></script>\n', () => score).replace('<script src="dist/zero-hour.js"></script>', () => `<script>\n${js}</script>`));
console.log('built', (fs.statSync(root + 'dist/zero-hour.js').size / 1024 | 0) + ' KB');
