// usage: npm install (three, esbuild) && node build.mjs   -> dist/still-water.js
import esbuild from 'esbuild';
const root = new URL('.', import.meta.url).pathname;
await esbuild.build({ entryPoints: [root + 'src/main.js'], bundle: true, minify: process.argv.includes('--min'), charset: 'utf8', legalComments: 'inline', target: 'es2022', outfile: root + 'dist/still-water.js', logLevel: 'error', nodePaths: (process.env.NODE_PATH || '').split(':').filter(Boolean) });
