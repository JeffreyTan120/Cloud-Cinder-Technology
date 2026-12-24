import { fill } from '../shared/menu.mjs'; import { createHash } from 'crypto'; import { build } from 'esbuild'; import { readFileSync, writeFileSync, mkdirSync, statSync } from 'fs';
const dev = process.argv.includes('--dev'), out = dev ? process.env.OUT : '../../showcase';
const glsl = { name: 'glsl', setup(b) { b.onLoad({ filter: /src[\\/].*\.js$/ }, a => { let s = readFileSync(a.path, 'utf8'); if (!dev) s = s.replace(/^\s*\/\/.*$/gm, ''); return { contents: s, loader: 'js' }; }); } };
mkdirSync(out, { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: 'es2022', minify: !dev, legalComments: 'none', define: { __DEV__: String(dev) }, outfile: out + '/app.js', plugins: [glsl], banner: dev ? {} : { js: '/* three.js, MIT, (c) 2010-2026 three.js authors: licences.txt */' } });
writeFileSync(out + '/index.html', fill(readFileSync('index.html', 'utf8'), ''));
const v = createHash('md5').update(readFileSync(out + '/app.js')).digest('hex').slice(0, 8); writeFileSync(out + '/index.html', readFileSync(out + '/index.html', 'utf8').replace('{{V}}', v)); console.log(out, Math.round(statSync(out + '/app.js').size / 1024) + ' KB');
